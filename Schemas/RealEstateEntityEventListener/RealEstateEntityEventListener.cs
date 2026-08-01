namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "RealEstate")]
    public class RealEstateEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserted(object sender, EntityAfterEventArgs e)
        {
            base.OnInserted(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            CreateFamilyRealEstate(entity, userConnection);
        }

        private void CreateFamilyRealEstate(Entity entity, UserConnection userConnection)
        {
            var contactId = entity.GetTypedColumnValue<Guid>("ContactId");
            var contactEntity = userConnection.EntitySchemaManager.GetInstanceByName("Contact").CreateEntity(userConnection);

            if (contactEntity.FetchFromDB(contactId))
            {
                var partner = contactEntity.GetTypedColumnValue<Guid>("PartnerId");
                var mother = contactEntity.GetTypedColumnValue<Guid>("MotherId");
                var father = contactEntity.GetTypedColumnValue<Guid>("FatherId");

                CreateFamilyMemberRealEstate(partner, userConnection);
                CreateFamilyMemberRealEstate(mother, userConnection);
                CreateFamilyMemberRealEstate(father, userConnection);
            }
        }

        private void CreateFamilyMemberRealEstate(Guid contactId, UserConnection userConnection)
        {
            if (contactId != Guid.Empty){

                var realEstateEntity = userConnection.EntitySchemaManager.GetInstanceByName("RealEstate").CreateEntity(userConnection);

                realEstateEntity.SetDefColumnValues();
                realEstateEntity.SetColumnValue("ContactId", contactId);

                realEstateEntity.Save();
            }
        }
    }
}