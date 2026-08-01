namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Meetings")]
    public class MeetingEntitiyEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedColumnValue<Guid>("StatusId") == FDLCConstantsCs.MeetingStatusIds.OnGo)
                new MeetingManageAutoActionsService().ManageAutoActions(entity.PrimaryColumnValue);
        }
    }
}
