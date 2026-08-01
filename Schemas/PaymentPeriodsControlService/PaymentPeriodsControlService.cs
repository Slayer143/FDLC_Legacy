namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Globalization;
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
    public class PaymentPeriodsControlService : BaseService
    {
        private UserConnection _userConnection;
        public PaymentPeriodsControlService(UserConnection uc)
        {
            _userConnection = uc;
        }

        public PaymentPeriodsControlService()
        {
            _userConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public string ProcessContract(Guid contractId)
        {
            var contract = new Contract(_userConnection);
            var message = "Payment periods were created with success";

            var years = Convert.ToInt32(Core.Configuration.SysSettings.GetDefValue(_userConnection, "ContractYearsPeriod"));

            try
            {
                if (contract.FetchFromDB(contractId, true))
                {
                    if (contract.GetTypedColumnValue<Guid>("CommissioningTypeId") != FDLCConstantsCs.CommissioningTypeIds.COU)
                        return message = "Invalid comissioning type";

                    var periodicityId = contract.GetTypedColumnValue<Guid>("PeriodicityId");
                    var contractStartYear = contract.GetTypedColumnValue<DateTime>("StartDate").Year;
                    years += DateTime.Now.Year - contractStartYear;
                    if (periodicityId != Guid.Empty)
                    {
                        switch (0)
                        {
                            case 0 when periodicityId == FDLCConstantsCs.PeriodicityContractsIds.Annual:
                                CreatePaymentPeriods(1, contract, new int[] { 1 }, years);
                                break;
                            case 0 when periodicityId == FDLCConstantsCs.PeriodicityContractsIds.HalfYear:
                                CreatePaymentPeriods(2, contract, new int[] { 1, 7 }, years);
                                break;
                            case 0 when periodicityId == FDLCConstantsCs.PeriodicityContractsIds.Quarterly:
                                CreatePaymentPeriods(4, contract, new int[] { 1, 4, 8, 12 }, years);
                                break;
                            case 0 when periodicityId == FDLCConstantsCs.PeriodicityContractsIds.Bimonthly:
                                CreatePaymentPeriods(6, contract, new int[] { 1, 3, 5, 7, 9, 11 }, years);
                                break;
                            case 0 when periodicityId == FDLCConstantsCs.PeriodicityContractsIds.Monthly:
                                CreatePaymentPeriods(12, contract, new int[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 }, years);
                                break;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;
            }

            return message;
        }

        private void CreatePaymentPeriods(int quantity, Contract contract, int[] months, int years)
        {
            try
            {
                var lastEndDate = new DateTime();

                for (int yearIterator = 0; yearIterator <= years; yearIterator++)
                {
                    var deadlineDate = DateTime.ParseExact(
                        $"{contract.GetTypedColumnValue<string>("MainTerm").Split('.')[1]}/" +
                        $"{contract.GetTypedColumnValue<string>("MainTerm").Split('.')[0]}/" +
                        $"{DateTime.Now.Year + yearIterator}",
                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                        CultureInfo.InvariantCulture);

                    for (int periodIterator = 0; periodIterator < quantity; periodIterator++)
                    {
                        var paymentPeriod = _userConnection.EntitySchemaManager.GetInstanceByName("PaymentPeriod").CreateEntity(_userConnection);

                        paymentPeriod.SetDefColumnValues();

                        paymentPeriod.SetColumnValue("ContractId", contract.PrimaryColumnValue);
                        paymentPeriod.SetColumnValue("MainTerm", contract.GetTypedColumnValue<string>("MainTerm"));

                        if (periodIterator == 0 && DoesNotHaveStartPeriods(contract.PrimaryColumnValue))
                        {
                            paymentPeriod.SetColumnValue("StartDate", contract.GetTypedColumnValue<DateTime>("StartDate"));
                            paymentPeriod.SetColumnValue("PaymentPeriodTypeId", FDLCConstantsCs.PaymentPeriodTypesIds.Start);

                            if (deadlineDate.Month <= paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").Month)
                                deadlineDate = deadlineDate.AddYears(1);

                            if (months.Length > 1)
                            {
                                var endDate = new DateTime();

                                endDate = paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").AddMonths(
                                        months[1] - months[0]);

                                var currentYearDeadLine = DateTime.ParseExact(
                                        $"{deadlineDate.Month}/{deadlineDate.Day}/{paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").Year}",
                                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                        CultureInfo.InvariantCulture);

                                if (paymentPeriod.GetTypedColumnValue<DateTime>("StartDate") < currentYearDeadLine &&
                                    endDate > currentYearDeadLine)
                                {
                                    var day = deadlineDate.AddDays(-1).Day > DateTime.DaysInMonth(
                                        deadlineDate.AddDays(-1).Year,
                                        deadlineDate.AddDays(-1).Month)
                                        ? DateTime.DaysInMonth(
                                            deadlineDate.AddDays(-1).Year,
                                            deadlineDate.AddDays(-1).Month)
                                        : deadlineDate.AddDays(-1).Day;

                                    paymentPeriod.SetColumnValue(
                                        "EndDate",
                                        DateTime.ParseExact(
                                            $"{currentYearDeadLine.AddDays(-1).Month}/{day}/{currentYearDeadLine.AddDays(-1).Year}",
                                            UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                            CultureInfo.InvariantCulture));
                                }
                                else
                                {
                                    paymentPeriod.SetColumnValue(
                                        "EndDate",
                                        DateTime.ParseExact(
                                            $"{endDate.Month}/{endDate.Day}/{endDate.Year}",
                                            UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                            CultureInfo.InvariantCulture));
                                }
                            }
                            else
                            {
                                var day = deadlineDate.AddDays(-1).Day > DateTime.DaysInMonth(
                                        deadlineDate.AddDays(-1).Year,
                                        deadlineDate.AddDays(-1).Month)
                                        ? DateTime.DaysInMonth(
                                            deadlineDate.AddDays(-1).Year,
                                            deadlineDate.AddDays(-1).Month)
                                        : deadlineDate.AddDays(-1).Day;

                                paymentPeriod.SetColumnValue(
                                    "EndDate",
                                    DateTime.ParseExact(
                                        $"{deadlineDate.AddDays(-1).Month}/{day}/{deadlineDate.AddDays(-1).Year}",
                                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                        CultureInfo.InvariantCulture));
                            }
                        }
                        else
                        {
                            var newStartDate = lastEndDate.AddDays(1);

                            if (deadlineDate.Month <= newStartDate.Month)
                                deadlineDate = deadlineDate.AddYears(1);

                            paymentPeriod.SetColumnValue(
                                "StartDate",
                                DateTime.ParseExact(
                                        $"{newStartDate.Month}/{newStartDate.Day}/{newStartDate.Year}",
                                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                        CultureInfo.InvariantCulture));

                            paymentPeriod.SetColumnValue("PaymentPeriodTypeId", FDLCConstantsCs.PaymentPeriodTypesIds.Normal);

                            var currentYearDeadLine = DateTime.ParseExact(
                                        $"{deadlineDate.Month}/{deadlineDate.Day}/{newStartDate.Year}",
                                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                        CultureInfo.InvariantCulture);

                            if (months.Length > 1)
                            {
                                var newEndDate = paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").AddMonths(months[1] - months[0] - 1);

                                if (paymentPeriod.GetTypedColumnValue<DateTime>("StartDate") < currentYearDeadLine &&
                                    newEndDate > currentYearDeadLine)
                                {
                                    var day = currentYearDeadLine.AddDays(-1).Day > DateTime.DaysInMonth(
                                        currentYearDeadLine.AddDays(-1).Year,
                                        currentYearDeadLine.AddDays(-1).Month)
                                        ? DateTime.DaysInMonth(
                                            currentYearDeadLine.AddDays(-1).Year,
                                            currentYearDeadLine.AddDays(-1).Month)
                                        : currentYearDeadLine.AddDays(-1).Day;

                                    paymentPeriod.SetColumnValue(
                                        "EndDate",
                                        DateTime.ParseExact(
                                            $"{currentYearDeadLine.AddDays(-1).Month}/" +
                                            $"{day}/" +
                                            $"{currentYearDeadLine.AddDays(-1).Year}",
                                            UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                            CultureInfo.InvariantCulture));
                                }
                                else
                                {
                                    var day = currentYearDeadLine.AddDays(-1).Day > DateTime.DaysInMonth(
                                        newEndDate.Year, 
                                        newEndDate.Month)
                                        ? DateTime.DaysInMonth(
                                            newEndDate.Year, 
                                            newEndDate.Month)
                                        : currentYearDeadLine.AddDays(-1).Day;

                                    paymentPeriod.SetColumnValue(
                                       "EndDate",
                                        DateTime.ParseExact(
                                            $"{newEndDate.Month}/" +
                                            $"{day}/" +
                                            $"{newEndDate.Year}",
                                            UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                            CultureInfo.InvariantCulture));
                                }
                            }
                            else
                            {
                                var day = deadlineDate.AddDays(-1).Day > DateTime.DaysInMonth(
                                    deadlineDate.AddDays(-1).Year, 
                                    deadlineDate.AddDays(-1).Month)
                                        ? DateTime.DaysInMonth(
                                            deadlineDate.AddDays(-1).Year, 
                                            deadlineDate.AddDays(-1).Month)
                                        : deadlineDate.AddDays(-1).Day;

                                paymentPeriod.SetColumnValue(
                                    "EndDate",
                                    DateTime.ParseExact(
                                        $"{deadlineDate.AddDays(-1).Month}/{day}/{deadlineDate.AddDays(-1).Year}",
                                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                                        CultureInfo.InvariantCulture));
                            }

                            if (paymentPeriod.GetTypedColumnValue<DateTime>("EndDate") < currentYearDeadLine.AddDays(-1) &&
                                periodIterator == quantity - 1)
                                quantity++;
                        }

                        var client = new Client(_userConnection);
                        if (client.FetchFromDB(contract.GetTypedColumnValue<Guid>("ClientId")))
                            paymentPeriod.SetColumnValue(
                                "Name",
                                $"{client.PrimaryDisplayColumnValue}_" +
                                $"{contract.PrimaryDisplayColumnValue}_" +
                                $"{paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").Month}_" +
                                $"{paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").Year}");



                        paymentPeriod.SetColumnValue("NumberOfDays",
                            (paymentPeriod.GetTypedColumnValue<DateTime>("EndDate") -
                            paymentPeriod.GetTypedColumnValue<DateTime>("StartDate")).Days + 1);

                        paymentPeriod.SetColumnValue("Premium",
                            Math.Ceiling(contract.GetTypedColumnValue<double>("Premium") / (double)365 *
                            paymentPeriod.GetTypedColumnValue<int>("NumberOfDays")));

                        lastEndDate = paymentPeriod.GetTypedColumnValue<DateTime>("EndDate");

                        paymentPeriod.Save();
                    }
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private bool DoesNotHaveStartPeriods(Guid contractId)
        {
            var paymentPeriodESQ = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "PaymentPeriod");

            paymentPeriodESQ.AddAllSchemaColumns();

            paymentPeriodESQ.Filters.Add(paymentPeriodESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "PaymentPeriodType",
                FDLCConstantsCs.PaymentPeriodTypesIds.Start));

            paymentPeriodESQ.Filters.Add(paymentPeriodESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Contract",
                contractId));

            return paymentPeriodESQ.GetEntityCollection(_userConnection).Count == 0;
        }
    }
}