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
    public class MeetingManageAutoActionsService : BaseService
    {
        private UserConnection _userConnection;
        public MeetingManageAutoActionsService()
        {
            _userConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public string ManageAutoActions(Guid meetingId)
        {
            var result = "Question successfully updated";

            var meeting = new Meetings(_userConnection);

            if (meeting.FetchFromDB(meetingId))
            {
                try
                {
                    var meetingQuestionMultiLookupESQ = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "MeetingQuestionMultiLookup");
                    meetingQuestionMultiLookupESQ.AddAllSchemaColumns();

                    meetingQuestionMultiLookupESQ.Filters.Add(meetingQuestionMultiLookupESQ.CreateFilterWithParameters(
                        FilterComparisonType.Equal,
                        "Meeting",
                        meetingId));

                    meetingQuestionMultiLookupESQ.Filters.Add(meetingQuestionMultiLookupESQ.CreateFilterWithParameters(
                        FilterComparisonType.Equal,
                        "Status",
                        FDLCConstantsCs.MeetingQestionStatusIds.NotProcessed));

                    var meetingQuestionMultiLookupCollection = meetingQuestionMultiLookupESQ.GetEntityCollection(_userConnection);

                    if (meetingQuestionMultiLookupCollection.Count == 0)
                        return result = "Questions for that meeting were not found";

                    var meetingQuestionMultiLookup = meetingQuestionMultiLookupCollection.FirstOrDefault();

                    var question = string.Empty;

                    switch (0)
                    {
                        case 0 when meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestAboutId") != Guid.Empty:
                            question = GetLookupDisplayValue("MeetingQuestAbout", meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestAboutId"));
                            break;
                        case 0 when meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestOffersId") != Guid.Empty:
                            question = GetLookupDisplayValue("MeetingQuestOffers", meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestOffersId"));
                            break;
                        case 0 when meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestOtherId") != Guid.Empty:
                            question = GetLookupDisplayValue("MeetingQuestOther", meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestOtherId"));
                            break;
                        case 0 when meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestProblemsId") != Guid.Empty:
                            question = GetLookupDisplayValue("MeetingQuestProblems", meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestProblemsId"));
                            break;
                        case 0 when meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestProductsId") != Guid.Empty:
                            question = GetLookupDisplayValue("MeetingQuestProducts", meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestProductsId"));
                            break;
                        case 0 when meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestServicesId") != Guid.Empty:
                            question = GetLookupDisplayValue("MeetingQuestServices", meetingQuestionMultiLookup.GetTypedColumnValue<Guid>("MeetingQuestServicesId"));
                            break;
                    }

                    meetingQuestionMultiLookup.SetColumnValue("StatusId", FDLCConstantsCs.MeetingQestionStatusIds.Processed);
                    meetingQuestionMultiLookup.SetColumnValue("Result", meeting.GetTypedColumnValue<string>("Result"));
                    meetingQuestionMultiLookup.SetColumnValue("Yes", meeting.GetTypedColumnValue<string>("Yes"));
                    meetingQuestionMultiLookup.Save();

                    meeting.SetColumnValue("Question", question);
                    meeting.SetColumnValue("Result", string.Empty);
                    meeting.SetColumnValue("Yes", false);
                    meeting.Save();
                }
                catch (Exception ex)
                {
                    result = ex.Message;
                }
            }
            else
                result = "Wrong meeting id";

            return result;
        }

        private string GetLookupDisplayValue(string lookupName, Guid recordId)
        {
            var result = string.Empty;

            var lookupEntity = _userConnection.EntitySchemaManager.GetInstanceByName(lookupName).CreateEntity(_userConnection);
            if (lookupEntity.FetchFromDB(recordId))
                result = lookupEntity.PrimaryDisplayColumnValue;

            return result;
        }
    }
}