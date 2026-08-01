namespace Terrasoft.Configuration.FDLC
{
    using ServiceStack.Common.Extensions;
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "FamilyMember")]
    public class FamilyMemberEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var contact = GetEntity("Contact", entity.GetTypedColumnValue<Guid>("ContactId"), userConnection);
            var family = GetEntity("Family", entity.GetTypedColumnValue<Guid>("FamilyId"), userConnection);

            if (CheckType(entity.GetTypedColumnValue<Guid>("FamilyMemberTypeId"))) 
                SetFamilyField(family, "ChildrenPresence", true);

            if (CheckAge(contact))
                SetFamilyField(family, "ElderlyPresence", true);
        }

        public override void OnDeleted(object sender, EntityAfterEventArgs e)
        {
            base.OnDeleted(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var family = GetEntity("Family", entity.GetTypedColumnValue<Guid>("FamilyId"), userConnection);

            var relationshipEntity = new RelationshipEntity(userConnection);

            var relationshipConnectionESQ = new EntitySchemaQuery(userConnection.EntitySchemaManager, "RelationshipConnection");
            relationshipConnectionESQ.AddAllSchemaColumns();

            if (relationshipEntity.FetchFromDB("RecordId", entity.GetTypedColumnValue<Guid>("ContactId")) &&
                family.GetTypedColumnValue<Guid>("MailContactId") != entity.GetTypedColumnValue<Guid>("ContactId"))
            {
                relationshipConnectionESQ.Filters.Add(relationshipConnectionESQ.CreateFilterWithParameters(
                    FilterComparisonType.Equal,
                    "RelationshipEntityBId",
                    relationshipEntity.PrimaryColumnValue));
            }
            else if (relationshipEntity.FetchFromDB("RecordId", entity.GetTypedColumnValue<Guid>("ContactId")) &&
                family.GetTypedColumnValue<Guid>("MailContactId") == entity.GetTypedColumnValue<Guid>("ContactId"))
            {
                relationshipConnectionESQ.Filters.Add(relationshipConnectionESQ.CreateFilterWithParameters(
                    FilterComparisonType.Equal,
                    "RelationshipEntityAId",
                    relationshipEntity.PrimaryColumnValue));
            }

            relationshipConnectionESQ.GetEntityCollection(userConnection).ForEach(relationshipConnection =>
            {
                relationshipConnection.Delete();
            });
        }

        public override void OnInserted(object sender, EntityAfterEventArgs e)
        {
            base.OnInserted(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var family = GetEntity("Family", entity.GetTypedColumnValue<Guid>("FamilyId"), userConnection);

            var currentContactRelationshipEntity = new RelationshipEntity(userConnection);

            if (family.GetTypedColumnValue<Guid>("MailContactId") != entity.GetTypedColumnValue<Guid>("ContactId") &&
                !currentContactRelationshipEntity.FetchFromDB("RecordId", entity.GetTypedColumnValue<Guid>("ContactId")))
            {
                var relationshipEntity = new RelationshipEntity(userConnection);
                relationshipEntity.SetDefColumnValues();

                relationshipEntity.SetColumnValue("RecordId", entity.GetTypedColumnValue<Guid>("ContactId"));
                relationshipEntity.SetColumnValue("SchemaUId", FDLCConstantsCs.SysSchemaUIds.Contact);

                relationshipEntity.Save();
            }

            var mainContactRelationshipEntity = new RelationshipEntity(userConnection);

            if (family.GetTypedColumnValue<Guid>("MailContactId") != entity.GetTypedColumnValue<Guid>("ContactId") &&
                mainContactRelationshipEntity.FetchFromDB("RecordId", family.GetTypedColumnValue<Guid>("MailContactId")) &&
                currentContactRelationshipEntity.FetchFromDB("RecordId", entity.GetTypedColumnValue<Guid>("ContactId")))
            {
                var relationshipConnection = new RelationshipConnection(userConnection);
                relationshipConnection.SetDefColumnValues();

                relationshipConnection.SetColumnValue("RelationshipEntityAId", mainContactRelationshipEntity.PrimaryColumnValue);
                relationshipConnection.SetColumnValue("RelationshipEntityBId", currentContactRelationshipEntity.PrimaryColumnValue);
                relationshipConnection.SetColumnValue("RelationTypeId", FDLCConstantsCs.RelationTypeIds.FamilyMainContactFamilyMember);

                relationshipConnection.Save();

                var relationshipDiagram = new RelationshipDiagram(userConnection);
                if (relationshipDiagram.FetchFromDB("Family", entity.GetTypedColumnValue<Guid>("FamilyId")))
                {
                    var relationEntInDiagram = new RelationEntInDiagram(userConnection);
                    relationEntInDiagram.SetDefColumnValues();

                    relationEntInDiagram.SetColumnValue("RelationshipDiagramId", relationshipDiagram.PrimaryColumnValue);
                    relationEntInDiagram.SetColumnValue("RelationshipEntityId", currentContactRelationshipEntity.PrimaryColumnValue);

                    relationEntInDiagram.Save();
                }
            }
        }

        private Entity GetEntity(string entitySchemaName, Guid entityId, UserConnection uc)
        {
            var entity = uc.EntitySchemaManager.GetInstanceByName(entitySchemaName).CreateEntity(uc);

            if (entity.FetchFromDB(entityId))
                return entity;

            return null;
        }

        private bool CheckAge(Entity contact)
        {
            return contact != null && contact.GetTypedColumnValue<int>("Age") >= 65;
        }

        private bool CheckType(Guid typeId)
        {
            return typeId == FDLCConstantsCs.FamilyMemberTypeIds.Son || 
                typeId == FDLCConstantsCs.FamilyMemberTypeIds.Daughter;
        }

        private void SetFamilyField(Entity family, string fieldName, bool fieldBooleanValue)
        {
            family.SetColumnValue(fieldName, fieldBooleanValue);
            family.Save();
        }
    }
}
