namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "ContactAnniversary")]
    public class ContactAnniversaryEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserting(object sender, EntityBeforeEventArgs e)
        {
            base.OnInserting(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedColumnValue<Guid>("AnniversaryTypeId") == FDLCConstantsCs.AnniversaryTypeIds.Birthday)
                CreateFamilyMembersBirthdayAnniversary(
                    entity.GetTypedColumnValue<Guid>("ContactId"),
                    entity.GetTypedColumnValue<DateTime>("Date"),
                    userConnection);
        }

        private void CreateFamilyMembersBirthdayAnniversary(Guid contactId, DateTime date, UserConnection userConnection)
        {
            var contactEntity = userConnection.EntitySchemaManager.GetInstanceByName("Contact").CreateEntity(userConnection);

            if (contactEntity.FetchFromDB(contactId) && !contactEntity.GetTypedColumnValue<Guid>("PartnerId").Equals(Guid.Empty))
            {
                var contactAnniversaryEntity = userConnection.EntitySchemaManager.GetInstanceByName("ContactAnniversary").CreateEntity(userConnection);

                contactAnniversaryEntity.SetDefColumnValues();

                contactAnniversaryEntity.SetColumnValue("AnniversaryTypeId", FDLCConstantsCs.AnniversaryTypeIds.FamilyMembersBirthday);
                contactAnniversaryEntity.SetColumnValue("RelativeId", contactId);
                contactAnniversaryEntity.SetColumnValue("ContactId", contactEntity.GetTypedColumnValue<Guid>("PartnerId")); 
                contactAnniversaryEntity.SetColumnValue("Date", date);

                contactAnniversaryEntity.Save();
            }
        }
    }
}
