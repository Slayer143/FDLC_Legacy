namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Collections.Generic;
    using System.Linq;
    using Terrasoft.Common;
    using Terrasoft.Configuration.FDLC.Core;
    using Terrasoft.Configuration.FDLC.Core.Interfaces;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "CallList")]
    public class CallListEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            if (entity.GetTypedColumnValue<Guid>("StatusId") == FDLCConstantsCs.StatusCallListIds.Closed &&
                entity.GetTypedColumnValue<Guid>("ResponsibleId") != Guid.Empty)
            {
                CreateEntitiesWhenClosed(entity, userConnection);
            }
        }

        private void CreateEntitiesWhenClosed(Entity entity, UserConnection uc)
        {
            var entityConnector = new FDLCEntityConnector(uc);
            var callListId = CreateCallList(entity, entityConnector);
            CreateContactsInCallList(callListId, entity.PrimaryColumnValue, entityConnector);
        }

        private Guid CreateCallList(Entity entity, IFDLCEntityConnector entityConnector)
        {
            return entityConnector.CreateAndSaveEntityGuidResult(
                FDLCConstantsCs.EntitySchemaNames.CallList,
                new Dictionary<string, object>()
                {
                    { "Name", DateTime.Now.Date },
                    { "Responsible", entity.GetTypedColumnValue<Guid>("ResponsibleId") }
                });
        }

        private void CreateContactsInCallList(Guid newCallListId, Guid oldCallListId, IFDLCEntityConnector entityConnector)
        {
            var contactsInCallList = entityConnector.GetSpecifiedEntityCollection(
                FDLCConstantsCs.EntitySchemaNames.ContactInCallList,
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    {
                        FilterComparisonType.Equal,
                        new Dictionary<string, object>()
                        {
                            { "CallList", oldCallListId }
                        }
                    },
                    {
                        FilterComparisonType.Greater,
                        new Dictionary<string, object>()
                        {
                            { "DelayedCall", DateTime.MinValue }
                        }
                    }
                });

            contactsInCallList
                ?.Where(contactInCallList => 
                contactInCallList.GetTypedColumnValue<Guid>("Result") == FDLCConstantsCs.ResultCallListIds.CallFailed ||
                contactInCallList.GetTypedColumnValue<Guid>("Result") == FDLCConstantsCs.ResultCallListIds.CallWaiting)
                ?.ForEach(contactInCallList =>
                {
                    entityConnector.UpdateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.ContactInCallList,
                        "Id",
                        contactInCallList.PrimaryColumnValue,
                        new Dictionary<string, object>()
                        {
                            { "CallList", newCallListId }
                        });
                });
        }
    }
}
