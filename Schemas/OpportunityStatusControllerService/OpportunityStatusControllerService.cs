  namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Linq;
    using System.ServiceModel;
    using System.ServiceModel.Activation;
    using System.ServiceModel.Web;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Web.Common;

    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class OpportunityStatusControllerService : BaseService
    {
        private readonly string _delayedStatusChangedMessageMask = "Opportunity {0} is back in the qualification status";

        private UserConnection _userConnection;
        public OpportunityStatusControllerService()
        {
            _userConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        public OpportunityStatusControllerService(UserConnection uc)
        {
            _userConnection = uc;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public void CheckOpportunitiesForDelayedStatusChange()
        {
            var opportunitiesESQ = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "Opportunitites");

            opportunitiesESQ.AddAllSchemaColumns();

            opportunitiesESQ.Filters.Add(opportunitiesESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "TheDateUntilWhichItIsDelayed",
                DateTime.Now));

            opportunitiesESQ.GetEntityCollection(_userConnection).ForEach(opportunity =>
            {
                opportunity.SetColumnValue("OpportunityDelayedStatusId", FDLCConstantsCs.OpportunityDelayedStatusIds.Qualification);

                if (opportunity.Save())
                    SendNotificationToOwner(
                        opportunity.GetTypedColumnValue<Guid>("OwnerId"),
                        opportunity.PrimaryColumnValue,
                        FDLCConstantsCs.SysSchemaUIds.Opportunitites,
                        string.Format(_delayedStatusChangedMessageMask, opportunity.GetTypedColumnValue<Guid>("Name")));
            });
        }

        private void SendNotificationToOwner(Guid ownerId, Guid opportunityId, Guid sysEntitySchemaId, string message)
        {
            Entity remindingEntity = _userConnection.EntitySchemaManager.GetInstanceByName("Reminding")
                        .CreateEntity(_userConnection);

            remindingEntity.SetDefColumnValues();
            remindingEntity.SetColumnValue("AuthorId", _userConnection.CurrentUser.ContactId);
            remindingEntity.SetColumnValue("ContactId", ownerId);
            remindingEntity.SetColumnValue("SourceId", RemindingConsts.RemindingSourceAuthorId);
            remindingEntity.SetColumnValue("NotificationTypeId", RemindingConsts.NotificationTypeNotificationId);
            remindingEntity.SetColumnValue("RemindTime", _userConnection.CurrentUser.GetCurrentDateTime());
            remindingEntity.SetColumnValue("SysEntitySchemaId", sysEntitySchemaId);
            remindingEntity.SetColumnValue("SubjectId", opportunityId);
            remindingEntity.SetColumnValue("SubjectCaption", message);

            remindingEntity.Save();
        }
    }
}