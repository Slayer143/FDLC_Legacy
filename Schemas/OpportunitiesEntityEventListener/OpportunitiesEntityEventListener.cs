namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Configuration.FDLC.Core;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Opportunities")]
    public class OpportunitiesEntityEventListener : BaseEntityEventListener
    {
        private const string ActivityExistsExceptionMessage = "Created tasks at internal help stages must be completed for changing opportunity`s internal helps and stage for another internal help stage";

        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            SetSpecifiedStage(entity, userConnection);
            CreateRelatedEntityByCurrent(entity, userConnection);
        }

        private void CreateRelatedEntityByCurrent(Entity entity, UserConnection userConnection)
        {
            var entityConnector = new FDLCEntityConnector(userConnection);

            switch (true)
            {
                case true when 
                entity.GetTypedColumnValue<Guid>("StageId") == FDLCConstantsCs.OpportunityStageIds.OrderIssue:
                    entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.Order,
                        new System.Collections.Generic.Dictionary<string, object>()
                        {
                            { 
                                "Name", 
                                string.Format(
                                LocalizableStringHelper.GetValue(
                                userConnection,
                                "OpportunitiesEntityEventListener",
                                "OrdersTitleMask"),
                                entity.GetTypedColumnValue<string>("Name")) 
                            },
                            {
                                "ContractStatus",
                                FDLCConstantsCs.ContractStatusIds.New
                            },
                            {
                                "Opportunity",
                                entity.PrimaryColumnValue
                            }
                        },
                        true);
                    break;
                case true when
                entity.GetTypedColumnValue<Guid>("StageId") == FDLCConstantsCs.OpportunityStageIds.InvoiceIssue:
                    entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.Invoice,
                        new System.Collections.Generic.Dictionary<string, object>()
                        {
                            {
                                "Name",
                                string.Format(
                                LocalizableStringHelper.GetValue(
                                userConnection,
                                "OpportunitiesEntityEventListener",
                                "InvoicesTitleMask"),
                                entity.GetTypedColumnValue<string>("Name"))
                            },
                            {
                                "ContractStatus",
                                FDLCConstantsCs.ContractStatusIds.New
                            },
                            {
                                "Opportunity",
                                entity.PrimaryColumnValue
                            }
                        },
                        true);
                    break;
                case true when
                entity.GetTypedColumnValue<Guid>("StageId") == FDLCConstantsCs.OpportunityStageIds.ProposalDraft:
                    entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.Proposal,
                        new System.Collections.Generic.Dictionary<string, object>()
                        {
                            {
                                "Nubmer",
                                string.Format(
                                LocalizableStringHelper.GetValue(
                                userConnection,
                                "OpportunitiesEntityEventListener",
                                "ProposalTitleMask"),
                                entity.GetTypedColumnValue<string>("Name"))
                            },
                            {
                                "SellerMemo",
                                entity.GetTypedColumnValue<string>("SellerMemo")
                            },
                            {
                                "ProposalType",
                                entity.GetTypedColumnValue<Guid>("ProposalTypeId")
                            },
                            {
                                "StatusPA",
                                FDLCConstantsCs.StatusProposalsAIds.ProposalDraft
                            },
                            {
                                "Opportunity",
                                entity.PrimaryColumnValue
                            }
                        },
                        true);
                    break;
            }
        }

        private void SetSpecifiedStage(Entity entity, UserConnection userConnection)
        {
            var existingIndividualPrice = CheckActivityForExisting(
                    userConnection,
                    FDLCConstantsCs.OpportunityStageTitles.IndividualPrice,
                    entity.PrimaryColumnValue,
                    entity.GetTypedColumnValue<Guid>("OwnerId"));

            var existingSpecialMaterials = CheckActivityForExisting(
                                userConnection,
                                FDLCConstantsCs.OpportunityStageTitles.SpecialMaterials,
                                entity.PrimaryColumnValue,
                                entity.GetTypedColumnValue<Guid>("OwnerId"));

            var existingFormingSalesTeam = CheckActivityForExisting(
                                userConnection,
                                FDLCConstantsCs.OpportunityStageTitles.FormingSalesTeam,
                                entity.PrimaryColumnValue,
                                entity.GetTypedColumnValue<Guid>("OwnerId"));

            switch (0)
            {
                case 0 when
                entity.GetTypedColumnValue<Guid>("InternalHelpId") == FDLCConstantsCs.OpportunityInternalHelpIds.IndividualPrice &&
                entity.GetTypedColumnValue<Guid>("StageId") != FDLCConstantsCs.OpportunityStageIds.ProposalIndividualPrice:
                    {
                        if (!existingIndividualPrice &&
                            !existingSpecialMaterials &&
                            !existingFormingSalesTeam)
                        {
                            entity.SetColumnValue("StageId", FDLCConstantsCs.OpportunityStageIds.ProposalIndividualPrice);
                            CreateActivityTask(
                                userConnection,
                                FDLCConstantsCs.OpportunityStageTitles.IndividualPrice,
                                entity.GetTypedColumnValue<Guid>("OwnerId"),
                                entity.PrimaryColumnValue);

                            entity.Save();
                        }
                        else
                            throw new Exception(ActivityExistsExceptionMessage);
                    }
                    break;

                case 0 when
                entity.GetTypedColumnValue<Guid>("InternalHelpId") == FDLCConstantsCs.OpportunityInternalHelpIds.SpecialMaterials &&
                    entity.GetTypedColumnValue<Guid>("StageId") != FDLCConstantsCs.OpportunityStageIds.ProposalSpecialMaterials:
                    {
                        if (!existingIndividualPrice &&
                            !existingSpecialMaterials &&
                            !existingFormingSalesTeam)
                        {
                            entity.SetColumnValue("StageId", FDLCConstantsCs.OpportunityStageIds.ProposalSpecialMaterials);
                            CreateActivityTask(
                                userConnection,
                                FDLCConstantsCs.OpportunityStageTitles.SpecialMaterials,
                                entity.GetTypedColumnValue<Guid>("OwnerId"),
                                entity.PrimaryColumnValue);

                            entity.Save();
                        }
                        else
                            throw new Exception(ActivityExistsExceptionMessage);
                    }
                    break;

                case 0 when
                entity.GetTypedColumnValue<Guid>("InternalHelpId") == FDLCConstantsCs.OpportunityInternalHelpIds.FormingSalesTeam &&
                    entity.GetTypedColumnValue<Guid>("StageId") != FDLCConstantsCs.OpportunityStageIds.ProposalFormingSalesTeam:
                    {
                        if (!existingIndividualPrice &&
                            !existingSpecialMaterials &&
                            !existingFormingSalesTeam)
                        {
                            entity.SetColumnValue("StageId", FDLCConstantsCs.OpportunityStageIds.ProposalFormingSalesTeam);
                            CreateActivityTask(
                                userConnection,
                                FDLCConstantsCs.OpportunityStageTitles.FormingSalesTeam,
                                entity.GetTypedColumnValue<Guid>("OwnerId"),
                                entity.PrimaryColumnValue);

                            entity.Save();
                        }
                        else
                            throw new Exception(ActivityExistsExceptionMessage);
                    }
                    break;
            }
        }

        private bool CheckActivityForExisting(
            UserConnection uc,
            string searchTitle,
            Guid searchOpportunityId,
            Guid searchOwnerId)
        {
            var activityESQ = new EntitySchemaQuery(uc.EntitySchemaManager, "Activity");

            activityESQ.AddAllSchemaColumns();

            activityESQ.Filters.Add(activityESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Title",
                searchTitle));

            activityESQ.Filters.Add(activityESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Opportunities",
                searchOpportunityId));

            activityESQ.Filters.Add(activityESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Owner",
                searchOwnerId));

            activityESQ.Filters.Add(activityESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Status",
                new Guid("384d4b84-58e6-df11-971b-001d60e938c6".ToUpper())));

            activityESQ.Filters.Add(activityESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Type",
                new Guid("fbe0acdc-cfc0-df11-b00f-001d60e938c6".ToUpper())));

            activityESQ.Filters.Add(activityESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "ActivityCategory",
                new Guid("f51c4643-58e6-df11-971b-001d60e938c6".ToUpper())));

            return activityESQ.GetEntityCollection(uc).Count > 0;
        }

        private void CreateActivityTask(
            UserConnection uc,
            string title,
            Guid ownerId,
            Guid opportunityId)
        {
            var activity = new Activity(uc);

            activity.SetDefColumnValues();
            activity.SetColumnValue("Title", title);
            activity.SetColumnValue("OpportunitiesId", opportunityId);
            if (ownerId != Guid.Empty)
                activity.SetColumnValue("OwnerId", ownerId);

            activity.SetColumnValue("DurationInMinutes", 20);
            activity.SetColumnValue("DurationInMnutesAndHours", "0 h 20 min");

            activity.SetColumnValue("PriorityId", new Guid("ab96fa02-7fe6-df11-971b-001d60e938c6".ToUpper()));
            activity.SetColumnValue("TypeId", new Guid("fbe0acdc-cfc0-df11-b00f-001d60e938c6".ToUpper()));
            activity.SetColumnValue("ActivityCategoryId", new Guid("f51c4643-58e6-df11-971b-001d60e938c6".ToUpper()));
            activity.SetColumnValue("StatusId", new Guid("384d4b84-58e6-df11-971b-001d60e938c6".ToUpper()));
            activity.SetColumnValue("CallDirectionId", new Guid("1d96a65f-2131-4916-8825-2d142b1000b2".ToUpper()));

            activity.Save();
        }
    }
}
