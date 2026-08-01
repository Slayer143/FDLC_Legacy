namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Linq;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "Family")]
    public class FamilyEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedColumnValue<Guid>("MailContactId") != Guid.Empty)
            {
                var familyMember = new FamilyMember(userConnection);

                familyMember.SetDefColumnValues();
                familyMember.SetColumnValue("ContactId", entity.GetTypedColumnValue<Guid>("MailContactId"));
                familyMember.SetColumnValue("FamilyId", entity.GetTypedColumnValue<Guid>("Id"));

                familyMember.Save();
            }

            var currentContactRelationshipEntity = new RelationshipEntity(userConnection);

            if (entity.GetTypedColumnValue<Guid>("MailContactId") != Guid.Empty &&
                !currentContactRelationshipEntity.FetchFromDB("RecordId", entity.GetTypedColumnValue<Guid>("MailContactId")))
            {
                var relationshipEntity = new RelationshipEntity(userConnection);
                relationshipEntity.SetDefColumnValues();

                relationshipEntity.SetColumnValue("RecordId", entity.GetTypedColumnValue<Guid>("MailContactId"));
                relationshipEntity.SetColumnValue("SchemaUId", FDLCConstantsCs.SysSchemaUIds.Contact);

                relationshipEntity.Save();

                var relationshipDiagram = new RelationshipDiagram(userConnection);
                relationshipDiagram.SetDefColumnValues();

                relationshipDiagram.SetColumnValue("FamilyId", entity.PrimaryColumnValue);

                relationshipDiagram.Save();

                var relationEntInDiagram = new RelationEntInDiagram(userConnection);
                relationEntInDiagram.SetDefColumnValues();

                relationEntInDiagram.SetColumnValue("RelationshipDiagramId", relationshipDiagram.PrimaryColumnValue);
                relationEntInDiagram.SetColumnValue("RelationshipEntityId", relationshipEntity.PrimaryColumnValue);

                relationEntInDiagram.Save();

            }
        }
    }
}