namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "MailboxSyncSettings")]
    public class MailboxSyncSettingsEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserting(object sender, EntityBeforeEventArgs e)
        {
            base.OnInserting(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedColumnValue<string>("SenderDisplayValue").Length == 0)
            {
                entity.SetColumnValue("SenderDisplayValue",
                    $"{entity.GetTypedColumnValue<string>("MailboxName")}" +
                    $"<{entity.GetTypedColumnValue<string>("SenderEmailAddress")}>");
            }
        }
    }
}
