using System;
using System.Collections.Generic;
using System.Globalization;
using System.ServiceModel;
using System.ServiceModel.Activation;
using System.ServiceModel.Web;
using Terrasoft.Common;
using Terrasoft.Configuration.FDLC.Core;
using Terrasoft.Configuration.FDLC.Core.Interfaces;
using Terrasoft.Core;
using Terrasoft.Core.DB;
using Terrasoft.Core.Entities;
using Terrasoft.Core.Process;
using Terrasoft.Web.Common;

namespace Terrasoft.Configuration.FDLC
{
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class CompaniesBasketService : BaseService
    {
        private UserConnection _systemUserConnection;
        private ProcessExecutingContext _processExecutingContext;
        private IFDLCEntityConnector _entityConnector;

        public CompaniesBasketService(UserConnection userConnection, ProcessExecutingContext context)
        {
            _systemUserConnection = userConnection;
            _processExecutingContext = context;
            _entityConnector = new FDLCEntityConnector(_systemUserConnection);
        }
        public CompaniesBasketService()
        {
            _systemUserConnection = UserConnection;
            _entityConnector = new FDLCEntityConnector(_systemUserConnection);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public void ProcessAccountFilters(Guid companiesBasketId)
        {
            var companyCategories = _entityConnector.GetSpecifiedEntityCollection(
                "CompanyCategories",
                new Dictionary<FilterComparisonType, Dictionary<string, object>>
                {
                    {
                        FilterComparisonType.Equal, new Dictionary<string, object>
                        {
                            { "CompaniesBasket", companiesBasketId }
                        }
                    }
                });

            companyCategories?.ForEach(companyCategory =>
            {
                if (companyCategory.GetTypedColumnValue<string>("Name")?.Length > 0)
                {
                    var accounts = _entityConnector.GetSpecifiedEntityCollection(
                    "Account",
                    new Dictionary<FilterComparisonType, Dictionary<string, object>>
                    {
                        {
                            FilterComparisonType.Contain, new Dictionary<string, object>
                            {
                                { "Purpose", companyCategory.GetTypedColumnValue<string>("Name") }
                            }
                        }
                    });

                    accounts?.ForEach(account =>
                    {
                        _entityConnector.CreateAndSaveEntity(
                                "AccountInCompanyBasket",
                                new Dictionary<string, object>()
                                {
                                    { "CompaniesBasket", companiesBasketId },
                                    { "Account", account.PrimaryColumnValue }
                                });
                    });
                }
            });
        }
    }
}