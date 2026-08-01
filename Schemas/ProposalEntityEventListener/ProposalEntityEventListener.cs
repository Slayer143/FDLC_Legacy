 namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Collections.Generic;
    using Terrasoft.Common;
    using Terrasoft.Configuration.FDLC.Core;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Proposal")]
    public class ProposalEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;
            CreateRelatedEntities(entity, userConnection);
            ChangeProposalReadyToProposalLost(entity, userConnection);
        }

        private void ChangeProposalReadyToProposalLost(Entity entity, UserConnection userConnection)
        {
            if (entity.GetTypedColumnValue<Guid>("OpportunityId") != Guid.Empty &&
                entity.GetTypedColumnValue<Guid>("StatusId") != FDLCConstantsCs.ProposalStatusIds.Win)
            {
                var entityConnector = new FDLCEntityConnector(userConnection);

                var proposalReadyList = entityConnector.GetSpecifiedEntityCollection(
                    FDLCConstantsCs.EntitySchemaNames.Proposal,
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                    {
                        { 
                            FilterComparisonType.Equal,
                            new Dictionary<string, object>()
                            {
                                { 
                                    "Opportunity",
                                     entity.GetTypedColumnValue<Guid>("OpportunityId") 
                                },
                                {
                                    "Status",
                                     FDLCConstantsCs.ProposalStatusIds.Ready
                                }
                            }
                        }
                    });

                proposalReadyList?.ForEach(proposalReady =>
                {
                    proposalReady.SetColumnValue("StatusId", FDLCConstantsCs.ProposalStatusIds.Lost);
                    proposalReady.Save();
                });
            }
        }

        private void CreateRelatedEntities(Entity entity, UserConnection userConnection)
        {
            var entityConnector = new FDLCEntityConnector(userConnection);

            switch (true)
            {
                case true when 
                entity.GetTypedColumnValue<Guid>("StatusId") == FDLCConstantsCs.ProposalStatusIds.ContractIssue:
                    entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.Contract,
                        new Dictionary<string, object>()
                        {
                            {
                                "Sector",
                                entity.GetTypedColumnValue<Guid>("SectorId")
                            },
                            {
                                "Name",
                                new Random().Next(0, 10000000).ToString("0000000")
                            },
                            {
                                "Proposal",
                                entity.PrimaryColumnValue
                            }
                        },
                        true);

                    var clientId = entityConnector.CreateAndSaveEntityGuidResult(
                        FDLCConstantsCs.EntitySchemaNames.Client,
                        new System.Collections.Generic.Dictionary<string, object>()
                        {
                            {
                                "Name",
                                (entity as Proposal).ContactName
                            },
                            {
                                "Contact",
                                entity.GetTypedColumnValue<Guid>("ContactId")
                            }
                        },
                        true);

                    if (clientId != Guid.Empty)
                    {
                        var opportunity = entityConnector.FetchSpecifiedEntity(
                            FDLCConstantsCs.EntitySchemaNames.Opportunity,
                            "Id",
                            entity.GetTypedColumnValue<Guid>("OpportunityId"));

                        if (opportunity != null)
                        {
                            opportunity.SetColumnValue("ClientId", clientId);
                            opportunity.Save();
                        }

                        if (entity.GetTypedColumnValue<Guid>("ClientId") != clientId)
                        {
                            entity.SetColumnValue("ClientId", clientId);
                        }
                    }
                    break;
            }
        }
    }
}
