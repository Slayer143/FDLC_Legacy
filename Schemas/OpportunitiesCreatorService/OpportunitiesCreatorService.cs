namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Collections.Generic;
    using System.Linq;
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

    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class OpportunitiesCreatorService : BaseService
    {
        private UserConnection _userConnection;
        private IFDLCEntityConnector _entityConnector;

        public OpportunitiesCreatorService()
        {
            _userConnection = UserConnection.AppConnection.SystemUserConnection;
            _entityConnector = new FDLCEntityConnector(_userConnection);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateOpportunityForContactsInCallList(List<Guid> contactInCallListIds)
        {
            var result = new BooleanTextResponse();

            if (contactInCallListIds.Count == 0)
            {
                return new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "OpportunitiesCreatorService",
                        "NoContactInCallListIdsProvidedErrorMessage"));
            }

            try
            {
                contactInCallListIds.ForEach(contactInCallListId =>
                {
                    result = CreateOpportunityForContactInCallList(contactInCallListId);

                    if (!result.IsSuccess)
                        return;
                });
            }
            catch (Exception ex)
            {
                result = new BooleanTextResponse(false, ex.Message);
            }

            return result.IsSuccess
                ? new BooleanTextResponse(
                    true,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "OpportunitiesCreatorService",
                        "OpportunitiesCreationSuccessMessage"))
                : result;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateOpportunityForContactInCallList(Guid contactInCallListId)
        {
            if (contactInCallListId == Guid.Empty)
                return new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "OpportunitiesCreatorService",
                        "NoContactInCallListIdProvidedErrorMessage"));

            try
            {
                var contactInCallList = _entityConnector.FetchSpecifiedEntity(
                    FDLCConstantsCs.EntitySchemaNames.ContactInCallList,
                    "Id",
                    contactInCallListId);

                if (contactInCallList != null)
                {
                    var contact = _entityConnector.FetchSpecifiedEntity(
                        FDLCConstantsCs.EntitySchemaNames.Contact,
                        "Id",
                        contactInCallList.GetTypedColumnValue<Guid>("ContactId"));

                    if (contact != null)
                    {
                        var newOpportunity = _entityConnector.CreateAndSaveEntityGuidResult(
                            FDLCConstantsCs.EntitySchemaNames.Opportunity,
                            new Dictionary<string, object>()
                            {
                                { "Name", string.Format(LocalizableStringHelper.GetValue(
                                    _userConnection,
                                    "OpportunitiesCreatorService",
                                    "OpportunityForContactInCallListNameMask"),
                                    contact.PrimaryDisplayColumnValue)
                                },
                                { "Stage", FDLCConstantsCs.OpportunityStageIds.NeedsAnalysis },
                                { "ClientType", FDLCConstantsCs.OpportunityClientTypeIds.Existing },
                                { "Source", FDLCConstantsCs.OpportunitySourceIds.CallQuerry },
                                { "Desc", contactInCallList.GetTypedColumnValue<string>("ResultDetails") }
                            });

                        if (newOpportunity == Guid.Empty)
                        {
                            return new BooleanTextResponse(
                                false,
                                LocalizableStringHelper.GetValue(
                                    _userConnection,
                                    "OpportunitiesCreatorService",
                                    "NewOpportunityCreationErrorMessage"));
                        }
                    }
                    else
                    {
                        return new BooleanTextResponse(
                            false,
                            LocalizableStringHelper.GetValue(
                                _userConnection,
                                "OpportunitiesCreatorService",
                                "ContactNotFoundErrorMessage"));
                    }
                }
                else
                {
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            _userConnection,
                            "OpportunitiesCreatorService",
                            "ContactInCallListNotFoundErrorMessage"));
                }
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return new BooleanTextResponse(
                true,
                LocalizableStringHelper.GetValue(
                    _userConnection,
                    "OpportunitiesCreatorService",
                    "OpportunityCreationSuccessMessage"));
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateOpportunityForClient(Guid clientId, string clientName)
        {
            if (clientName?.Length <= 0)
                return new BooleanTextResponse(
                    false,
                    LocalizableStringHelper.GetValue(
                        _userConnection,
                        "OpportunitiesCreatorService",
                        "NoNameProvidedErrorMessage"));

            try
            {
                if (_entityConnector.FetchSpecifiedEntity(
                    FDLCConstantsCs.EntitySchemaNames.Client,
                    "Id",
                    clientId) != null)
                {
                    var newOpportunity = _entityConnector.CreateAndSaveEntityGuidResult(
                        FDLCConstantsCs.EntitySchemaNames.Opportunity,
                        new Dictionary<string, object>()
                        {
                            { "Name", string.Format(LocalizableStringHelper.GetValue(
                                _userConnection,
                                "OpportunitiesCreatorService",
                                "OpportunityForClientNameMask"),
                                clientName) },
                            { "Client", clientId },
                            { "Stage", FDLCConstantsCs.OpportunityStageIds.NeedsAnalysis },
                            { "ClientType", FDLCConstantsCs.OpportunityClientTypeIds.Existing },
                            { "Source", FDLCConstantsCs.OpportunitySourceIds.New }
                        });

                    if (newOpportunity == Guid.Empty)
                    {
                        return new BooleanTextResponse(
                            false,
                            LocalizableStringHelper.GetValue(
                                _userConnection,
                                "OpportunitiesCreatorService",
                                "NewOpportunityCreationErrorMessage"));
                    }
                }
                else
                {
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            _userConnection,
                            "OpportunitiesCreatorService",
                            "ClientNotFoundErrorMessage"));
                }
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return new BooleanTextResponse(
                true,
                LocalizableStringHelper.GetValue(
                    _userConnection,
                    "OpportunitiesCreatorService",
                    "OpportunityCreationSuccessMessage"));
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public bool CreateOpportunityForFamilyMembers(Guid familyId)
        {
            try
            {
                var familyMembersESQ = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "FamilyMember");

                familyMembersESQ.AddAllSchemaColumns();

                familyMembersESQ.Filters.Add(familyMembersESQ.CreateFilterWithParameters(
                    FilterComparisonType.Equal,
                    "Family",
                    familyId));

                familyMembersESQ.GetEntityCollection(_userConnection).ForEach(familyMember =>
                {
                    if (familyMember.GetTypedColumnValue<Guid>("ClientId") == Guid.Empty)
                    {
                        var contact = new Contact(_userConnection);
                        if (contact.FetchFromDB(familyMember.GetTypedColumnValue<Guid>("ContactId")))
                        {
                            var opportunity = new Opportunities(_userConnection);

                            opportunity.SetDefColumnValues();

                            opportunity.SetColumnValue("Name", $"Families: {contact.GetTypedColumnValue<string>("Name")}");
                            opportunity.SetColumnValue("NewCustomerId", contact.PrimaryColumnValue);
                            opportunity.SetColumnValue("StageId", FDLCConstantsCs.OpportunityStageIds.NeedsAnalysis);
                            opportunity.SetColumnValue("ClientTypeId", FDLCConstantsCs.OpportunityClientTypeIds.New);
                            opportunity.SetColumnValue("SalesChannelId", FDLCConstantsCs.SalesChannelIds.Family);

                            opportunity.Save();
                        }
                    }
                });

                return true;
            }
            catch (Exception)
            {
                return false;
            }
        }
    }
}