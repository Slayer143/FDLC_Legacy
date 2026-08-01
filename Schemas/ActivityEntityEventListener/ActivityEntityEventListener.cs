 namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Activity")]
    public class ActivityEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserted(object sender, EntityAfterEventArgs e)
        {
            base.OnInserted(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;
			
            if (entity.GetTypedColumnValue<Guid>("TypeId") == FDLCConstantsCs.ActivityTypeIds.Email ||
                entity.GetTypedColumnValue<Guid>("ActivityCategoryId") == FDLCConstantsCs.ActivityCategoryIds.Email)
			    FillMailObjectRecord(entity.PrimaryColumnValue, entity.GetTypedColumnValue<string>("Title"), userConnection);
        }
		
		private void FillMailObjectRecord(Guid activityId, string activityTitle, UserConnection uc)
		{
            var mailEntity = uc.EntitySchemaManager.GetInstanceByName("Mail").CreateEntity(uc);

            if (!mailEntity.FetchFromDB("EmailLink", activityId))
            {
                mailEntity.SetDefColumnValues();
                mailEntity.SetColumnValue("EmailLinkId", activityId);
                mailEntity.SetColumnValue("EmailTitle", activityTitle);

                mailEntity.Save();
            }
        }
    }
}
