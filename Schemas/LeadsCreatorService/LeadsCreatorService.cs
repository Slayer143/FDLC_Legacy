using System.ServiceModel;
using System.ServiceModel.Activation;
using Terrasoft.Web.Common;
using Terrasoft.Core;
using System.ServiceModel.Web;
using Terrasoft.Configuration.FDLC.Core.Interfaces;
using Terrasoft.Configuration.FDLC.Core;
using Terrasoft.Configuration.FDLC.Models.Answers;
using System;
using System.Collections.Generic;
using Terrasoft.Core.Entities;
using Terrasoft.Common;

namespace Terrasoft.Configuration.FDLC
{
    #region Service
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class LeadsCreatorService : BaseService
    {
		private UserConnection _userConnection;

        private IFDLCEntityConnector _entityConnector;


        public LeadsCreatorService()
        {
            _userConnection = UserConnection;
            _entityConnector = new FDLCEntityConnector(_userConnection);
        }

        public LeadsCreatorService(UserConnection uc)
        {
            _userConnection = uc;
            _entityConnector = new FDLCEntityConnector(_userConnection);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateLeadFromMeetingAudience(List<Guid> audienceIds)
        {
            var result = new BooleanTextResponse();

            if (audienceIds.Count == 0)
            {
                return new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "NoIdsProvidedResponse"));
            }

            try
            {
                var meetingAudience = new EntityCollection(_userConnection, FDLCConstantsCs.EntitySchemaNames.MeetingAudience);

                audienceIds.ForEach(audienceId =>
                {
                    var audienceParticipant = new MeetingAudience(_userConnection);

                    if (audienceParticipant.FetchFromDB(audienceId))
                        meetingAudience.Add(audienceParticipant);
                });

                result = CreateLeadsForMeetingAudience(meetingAudience);
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return result;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateLeadFromEventAudienceByEvent(Guid eventId)
        {
            var result = new BooleanTextResponse();

            if (eventId == Guid.Empty)
            {
                return new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "NoIdProvidedResponse"));
            }

            try
            {
                var eventAudience = _entityConnector.GetSpecifiedEntityCollection(
                    FDLCConstantsCs.EntitySchemaNames.EventAudience,
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                    {
                        { FilterComparisonType.Equal, new Dictionary<string, object>()
                            {
                                { "Events", eventId }
                            }
                        }
                    });

                result = CreateLeadsForEventAudience(eventAudience);
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return result;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateLeadFromEventAudience(List<Guid> audienceIds)
        {
            var result = new BooleanTextResponse();

            if (audienceIds.Count == 0)
            {
                return new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "NoIdsProvidedResponse"));
            }

            try
            {
                var eventAudience = new EntityCollection(_userConnection, FDLCConstantsCs.EntitySchemaNames.Lead);

                audienceIds.ForEach(audienceId =>
                {
                    var audienceParticipant = new EventAudienceContact(_userConnection);

                    if (audienceParticipant.FetchFromDB(audienceId))
                        eventAudience.Add(audienceParticipant);
                });

                result = CreateLeadsForEventAudience(eventAudience);
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return result;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateLeadFromAyrshareCommentary(string connectedUser)
        {
            bool result;
            try
            {
                result = _entityConnector.CreateAndSaveEntity(
                    "Leads", 
                    new Dictionary<string, object>()
                    {
                        { "Name", string.Format(
                            LocalizableStringHelper.GetValue(
                                _userConnection,
                                "LeadsCreatorService",
                                "LeadCommentariesMask"),
                            connectedUser) },
                        { "Status", FDLCConstantsCs.LeadStatusIds.Qualification },
                        { "RegistrationMethod", FDLCConstantsCs.RegistrationMethodIds.Commentaries }
                    });
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
                throw;
            }
            return result
                ? new BooleanTextResponse(
                    true,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "SuccessResponse"))
                : new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "ErrorResponse"));
        }

        private BooleanTextResponse CreateLeadsForMeetingAudience(EntityCollection meetingAudience)
        {
            var result = new BooleanTextResponse(
                true,
                LocalizableStringHelper.GetValue(
                    _userConnection,
                    "LeadsCreatorService",
                    "SuccessResponse")); ;

            if (meetingAudience?.Count > 0)
            {
                meetingAudience.ForEach(eventParticipant =>
                {
                    var contact = _entityConnector.FetchSpecifiedEntity(
                        FDLCConstantsCs.EntitySchemaNames.Contact,
                        "Id",
                        eventParticipant.GetTypedColumnValue<Guid>("ContactId"));

                    if (contact != null)
                    {
                        var isSaved = _entityConnector.CreateAndSaveEntity(
                            FDLCConstantsCs.EntitySchemaNames.Lead,
                            new Dictionary<string, object>()
                            {
                                    { "Name", string.Format(
                                        LocalizableStringHelper.GetValue(
                                            _userConnection,
                                            "LeadsCreatorService",
                                            "LeadMeetingParticipantMask"),
                                        contact.PrimaryDisplayColumnValue) },
                                    { "Status", FDLCConstantsCs.LeadStatusIds.NeedQualification },
                                    { "RegistrationMethod", FDLCConstantsCs.RegistrationMethodIds.Meetings },
                                    { "Contact", contact.PrimaryColumnValue }
                            });

                        if (isSaved)
                        {
                            result = new BooleanTextResponse(
                                true,
                                LocalizableStringHelper.GetValue(
                                    _userConnection,
                                    "LeadsCreatorService",
                                    "SuccessResponse"));
                        }
                        else
                        {
                            result = new BooleanTextResponse(
                                false,
                                LocalizableStringHelper.GetValue(
                                    _userConnection,
                                    "LeadsCreatorService",
                                    "ErrorResponse"));

                            return;
                        }
                    }
                    else
                    {
                        result = new BooleanTextResponse(
                            false,
                            LocalizableStringHelper.GetValue(
                                _userConnection,
                                "LeadsCreatorService",
                                "ContactNotFoundErrorResponse"));

                        return;
                    }
                });
            }
            else
            {
                result = new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "MeetingAudienceNotFoundErrorResponse"));
            }

            return result;
        }

        private BooleanTextResponse CreateLeadsForEventAudience(EntityCollection eventAudience)
        {
            var result = new BooleanTextResponse(
                true,
                LocalizableStringHelper.GetValue(
                    _userConnection,
                    "LeadsCreatorService",
                    "SuccessResponse")); ;

            if (eventAudience?.Count > 0)
            {
                eventAudience.ForEach(eventParticipant =>
                {
                    var contact = _entityConnector.FetchSpecifiedEntity(
                        FDLCConstantsCs.EntitySchemaNames.Contact,
                        "Id",
                        eventParticipant.GetTypedColumnValue<Guid>("ContactId"));

                    if (contact != null)
                    {
                        var isSaved = _entityConnector.CreateAndSaveEntity(
                            FDLCConstantsCs.EntitySchemaNames.Lead,
                            new Dictionary<string, object>()
                            {
                                    { "Name", string.Format(
                                        LocalizableStringHelper.GetValue(
                                            _userConnection,
                                            "LeadsCreatorService",
                                            "LeadEventParticipantMask"),
                                        contact.PrimaryDisplayColumnValue) },
                                    { "Status", FDLCConstantsCs.LeadStatusIds.NeedQualification },
                                    { "RegistrationMethod", FDLCConstantsCs.RegistrationMethodIds.Events },
                                    { "Contact", contact.PrimaryColumnValue }
                            });

                        if (isSaved)
                        {
                            result = new BooleanTextResponse(
                                true,
                                LocalizableStringHelper.GetValue(
                                    _userConnection,
                                    "LeadsCreatorService",
                                    "SuccessResponse"));
                        }
                        else
                        {
                            result = new BooleanTextResponse(
                                false,
                                LocalizableStringHelper.GetValue(
                                    _userConnection,
                                    "LeadsCreatorService",
                                    "ErrorResponse"));

                            return;
                        }
                    }
                    else
                    {
                        result = new BooleanTextResponse(
                            false,
                            LocalizableStringHelper.GetValue(
                                _userConnection,
                                "LeadsCreatorService",
                                "ContactNotFoundErrorResponse"));

                        return;
                    }
                });
            }
            else
            {
                result = new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "LeadsCreatorService",
                        "EventAudienceNotFoundErrorResponse"));
            }

            return result;
        }
    }

    #endregion  
}
