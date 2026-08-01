namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Children")]
    public class ChildrenEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserting(object sender, EntityBeforeEventArgs e)
        {
            base.OnInserting(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;
			
			//CreateContact(entity, userConnection);
        }

   //     private void CreateContact(Entity entity, UserConnection userConnection)
   //     {
   //         var contactEntity = userConnection.EntitySchemaManager.GetInstanceByName("Contact").CreateEntity(userConnection);
			//contactEntity.SetDefColumnValues();
			//contactEntity.SetColumnValue("Name", entity.GetTypedColumnValue<string>("Name"));
   //         contactEntity.SetColumnValue("BirthDate", entity.GetTypedColumnValue<DateTime>("DateBirth"));
   //         contactEntity.Save();
   //     }
    }
}
