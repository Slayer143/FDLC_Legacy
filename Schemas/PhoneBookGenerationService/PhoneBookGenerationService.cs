 using System;
using System.Collections.Generic;
using System.ServiceModel;
using System.ServiceModel.Activation;
using System.ServiceModel.Web;
using Terrasoft.Common;
using Terrasoft.Configuration.FDLC.Core;
using Terrasoft.Configuration.FDLC.Core.Interfaces;
using Terrasoft.Configuration.FDLC.Models.Answers;
using Terrasoft.Core;
using Terrasoft.Core.Entities;
using Terrasoft.Web.Common;

namespace Terrasoft.Configuration.FDLC
{
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class PhoneBookGenerationService : BaseService
    {
        private UserConnection _systemUserConnection;
        private IFDLCEntityConnector _entityConnector;

        public PhoneBookGenerationService(UserConnection userConnection)
        {
            _systemUserConnection = userConnection;
            _entityConnector = new FDLCEntityConnector(_systemUserConnection);
        }
        public PhoneBookGenerationService()
        {
            _systemUserConnection = UserConnection;
            _entityConnector = new FDLCEntityConnector(_systemUserConnection);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreatePhoneBookFromEvents(Guid eventId)
        {
            try
            {
                var systemEvent = _entityConnector.FetchSpecifiedEntity(
                FDLCConstantsCs.EntitySchemaNames.Event,
                "Id",
                eventId);

                if (systemEvent != null)
                {
                    var eventAudience = _entityConnector.GetSpecifiedEntityCollection(
                        FDLCConstantsCs.EntitySchemaNames.EventAudience,
                        new Dictionary<FilterComparisonType, Dictionary<string, object>>
                        {
                            {
                                FilterComparisonType.Equal, new Dictionary<string, object>
                                {
                                    { "Events", eventId }
                                }
                            }
                        });

                    if (eventAudience?.Count > 0)
                    {
                        var newRecipientListId = _entityConnector.CreateAndSaveEntityGuidResult(
                        FDLCConstantsCs.EntitySchemaNames.RecipientList,
                        new Dictionary<string, object>()
                        {
                            { "RecipientListName", $"Event Audience {systemEvent.GetTypedColumnValue<string>("Name")}" }
                        });

                        if (newRecipientListId != Guid.Empty)
                        {
                            eventAudience.ForEach(eventAudienceItem =>
                            {
                                var contact = _entityConnector.FetchSpecifiedEntity(
                                    FDLCConstantsCs.EntitySchemaNames.Contact,
                                    "Id",
                                    eventAudienceItem.GetTypedColumnValue<Guid>("ContactId"));

                                if (contact != null &&
                                    contact?.GetTypedColumnValue<string>("Phone")?.Length > 0)
                                {
                                    _entityConnector.CreateAndSaveEntity(
                                        FDLCConstantsCs.EntitySchemaNames.Recipient,
                                        new Dictionary<string, object>()
                                        {
                                            { "RecipientList", newRecipientListId },
                                            { "Contact", contact.PrimaryColumnValue }
                                        });
                                }
                            });
                        }
                        else
                        {
                            return new BooleanTextResponse(
                            false,
                            LocalizableStringHelper.GetValue(
                                _systemUserConnection,
                                "PhoneBookGenerationService",
                                "NewPhoneBookCreationErrorMessage"));
                        }
                    }
                    else
                    {
                        return new BooleanTextResponse(
                            false,
                            LocalizableStringHelper.GetValue(
                                _systemUserConnection,
                                "PhoneBookGenerationService",
                                "EventAudienceNotFoundErrorMessage"));
                    }
                }
                else
                {
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            _systemUserConnection,
                            "PhoneBookGenerationService",
                            "EventNotFoundErrorMessage"));
                }
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return new BooleanTextResponse(
                true,
                LocalizableStringHelper.GetValue(
                    _systemUserConnection,
                    "PhoneBookGenerationService",
                    "PhoneBookCreationSuccessMessage"));
        }
    }
}