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
using Terrasoft.Core.Process;
using Terrasoft.Web.Common;

namespace Terrasoft.Configuration.FDLC
{
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class RegionsCountersControlService : BaseService
    {
        protected UserConnection _systemUserConnection;
        protected ProcessExecutingContext _processExecutingContext;
        protected IFDLCEntityConnector _entityConnector;

        public RegionsCountersControlService()
        {
            _systemUserConnection = UserConnection;
            _entityConnector = new FDLCEntityConnector(_systemUserConnection);
        }

        public RegionsCountersControlService(UserConnection userConnection, ProcessExecutingContext context)
        {
            _systemUserConnection = userConnection;
            _processExecutingContext = context;
            _entityConnector = new FDLCEntityConnector(_systemUserConnection);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public void ProcessRegionsCounterFields()
        {
            _entityConnector.GetSpecifiedEntityCollection(
                "Region",
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    {
                        FilterComparisonType.IsNotNull,
                        new Dictionary<string, object>()
                        {
                            { "ComuneName", null }
                        }
                    }
                })
                ?.ForEach(region => ProcessRegionCounterFields(
                    region.PrimaryColumnValue,
                    region.GetTypedColumnValue<string>("ComuneName")));
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse ProcessRegionCounterFields(Guid regionId, string comuneName)
        {
            try
            {
                var clients = _entityConnector.GetSpecifiedEntityCollection(
                FDLCConstantsCs.EntitySchemaNames.Client,
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    {
                        FilterComparisonType.Equal,
                        new Dictionary<string, object>()
                        {
                            { "Account.Seat", comuneName },
                            { "Contact.City.Name", comuneName }
                        }
                    }
                })?.Count;

                var accounts = _entityConnector.GetSpecifiedEntityCollection(
                    FDLCConstantsCs.EntitySchemaNames.Account,
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                    {
                    {
                        FilterComparisonType.Equal,
                        new Dictionary<string, object>()
                        {
                            { "Seat", comuneName }
                        }
                    }
                    })?.Count;

                var contacts = _entityConnector.GetSpecifiedEntityCollection(
                    FDLCConstantsCs.EntitySchemaNames.Contact,
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                    {
                    {
                        FilterComparisonType.Equal,
                        new Dictionary<string, object>()
                        {
                            { "City.Name", comuneName }
                        }
                    }
                    })?.Count;

                var opportunities = _entityConnector.GetSpecifiedEntityCollection(
                    FDLCConstantsCs.EntitySchemaNames.Opportunity,
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                    {
                    {
                        FilterComparisonType.Equal,
                        new Dictionary<string, object>()
                        {
                            { "Region", regionId }
                        }
                    }
                    })?.Count;

                var insuredEstate = _entityConnector.GetSpecifiedEntityCollection(
                    FDLCConstantsCs.EntitySchemaNames.InsuredEstate,
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                    {
                    {
                        FilterComparisonType.Equal,
                        new Dictionary<string, object>()
                        {
                            { "Seat", comuneName }
                        }
                    }
                    })?.Count;

                var isUpdated = _entityConnector.UpdateAndSaveEntity(
                    FDLCConstantsCs.EntitySchemaNames.Region,
                    "Id",
                    regionId,
                    new Dictionary<string, object>()
                    {
                        { "NumberOfClients", clients ?? 0 },
                        { "NumberOfAccounts", accounts ?? 0 },
                        { "NumberOfContacts", contacts ?? 0 },
                        { "NumberOfOpportunities", opportunities ?? 0 },
                        { "NumberOfInsuredEstate", insuredEstate ?? 0 }
                    });

                return new BooleanTextResponse(
                    true,
                    string.Format(
                        LocalizableStringHelper.GetValue(
                        _systemUserConnection,
                        "RegionsCountersControlService",
                        "RegionCounterSuccessResultMessage"),
                        new string[]
                        {
                            clients.ToString(),
                            accounts.ToString(),
                            contacts.ToString(), 
                            opportunities.ToString(), 
                            insuredEstate.ToString()
                        }));
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }
        }
    }
}