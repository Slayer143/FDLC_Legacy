  namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "SOGCPublication")]
    public class SOGCPublicationEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserted(object sender, EntityAfterEventArgs e)
        {
            base.OnInserted(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedColumnValue<string>("Mutations").IndexOf("change of status (all), new inscription") != -1 &&
                entity.GetTypedColumnValue<DateTime>("ShabDate") >= DateTime.Now.AddDays(-5))
            {
                var account = new Account(userConnection);
                if (account.FetchFromDB(entity.GetTypedColumnValue<Guid>("AccountId")))
                {
                    var opportunity = new Opportunities(userConnection);

                    opportunity.SetDefColumnValues();

                    opportunity.SetColumnValue("Name", $"New Account: {account.GetTypedColumnValue<string>("Name")}");
                    opportunity.SetColumnValue("AccountId", account.PrimaryColumnValue);
                    opportunity.SetColumnValue("StageId", FDLCConstantsCs.OpportunityStageIds.NeedsAnalysis);
                    opportunity.SetColumnValue("ClientTypeId", FDLCConstantsCs.OpportunityClientTypeIds.New);
                    opportunity.SetColumnValue("SalesChannelId", FDLCConstantsCs.SalesChannelIds.SogcAccount);

                    opportunity.Save();
                }
            }
        }
    }
}
