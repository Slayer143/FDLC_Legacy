using System;
using System.ServiceModel;
using System.ServiceModel.Activation;
using System.ServiceModel.Web;
using Terrasoft.Common;
using Terrasoft.Configuration.FDLC.Core;
using Terrasoft.Configuration.FDLC.Core.Interfaces;
using Terrasoft.Core;
using Terrasoft.Core.Entities;
using Terrasoft.Web.Common;

namespace Terrasoft.Configuration.FDLC
{
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class LeadDailyService : BaseService
    {
        private UserConnection _userConnection;
        private IFDLCEntityConnector _entityConnector;

        public LeadDailyService()
        {
            _userConnection = UserConnection.AppConnection.SystemUserConnection;
            _entityConnector = new FDLCEntityConnector(_userConnection);
        }

        public LeadDailyService(UserConnection uc)
        {
            _userConnection = uc;
            _entityConnector = new FDLCEntityConnector(_userConnection);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
		public void ProcessLeads()
		{
            var leads = _entityConnector.GetSpecifiedEntityCollection(FDLCConstantsCs.EntitySchemaNames.Lead);

            leads?.ForEach(lead =>
            {
                UpdateNumberDaysMQL(lead);
            });
		}

        private void UpdateNumberDaysMQL(Entity lead)
        {
            try
            {
                if (lead.GetTypedColumnValue<DateTime>("DateHandoffSales") != DateTime.MinValue)
                {
                    lead.SetColumnValue(
                        "NumberDaysMQL",
                        (DateTime.Now - lead.GetTypedColumnValue<DateTime>("DateHandoffSales"))
                        .Days);
                    lead.Save();
                }
            }
            catch (Exception ex)
            {}
        }
    }
}