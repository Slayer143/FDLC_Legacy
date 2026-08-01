  namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "PaymentInvoices")]
    public class PaymentInvoicesEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaving(object sender, EntityBeforeEventArgs e)
        {
            base.OnSaving(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            entity.SetColumnValue(
                "Total",
                entity.GetTypedColumnValue<int>("Hours") *
                entity.GetTypedColumnValue<int>("PriceHour"));
        }
    }
}
