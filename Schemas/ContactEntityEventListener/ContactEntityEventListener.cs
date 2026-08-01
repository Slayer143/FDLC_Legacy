namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Contact")]
    public class ContactEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var accountEmployee = userConnection.EntitySchemaManager.GetInstanceByName("AccountEmployees").CreateEntity(userConnection);
            if (entity.GetTypedColumnValue<Guid>("AccountId") != Guid.Empty)
            {
                if (accountEmployee.FetchFromDB("Contact", entity.GetTypedColumnValue<Guid>("Id")))
                {
                    accountEmployee.SetColumnValue("AccountId", entity.GetTypedColumnValue<Guid>("AccountId"));
                    accountEmployee.Save();
                }
                else
                {
                    accountEmployee.SetDefColumnValues();
                    accountEmployee.SetColumnValue("ContactId", entity.GetTypedColumnValue<Guid>("Id"));
                    accountEmployee.SetColumnValue("AccountId", entity.GetTypedColumnValue<Guid>("AccountId"));
                    accountEmployee.Save();
                }
            }
        }
    }
}
