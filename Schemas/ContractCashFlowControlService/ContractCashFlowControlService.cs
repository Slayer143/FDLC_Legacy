namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Web.Common;

    public class ContractCashFlowControlService : BaseService
    {
        private Guid[] columns = new Guid[] { 
            FDLCConstantsCs.CashFlowColumnIds.PlanPremium,  
            FDLCConstantsCs.CashFlowColumnIds.PlanComission,  
            FDLCConstantsCs.CashFlowColumnIds.FactPremium,  
            FDLCConstantsCs.CashFlowColumnIds.FactComission
        };

        private UserConnection _userConnection;
        public ContractCashFlowControlService(UserConnection uc)
        {
            _userConnection = uc;
        }

        public void ProcessContractCashFlow()
        {
            var contracts = GetSpecifiedCollection("Contract");

            contracts.ForEach(contract =>
            {
                var paymentPeriods = GetSpecifiedCollection("PaymentPeriod", "Contract", contract.PrimaryColumnValue.ToString());

                paymentPeriods.ForEach(paymentPeriod =>
                {
                    var monthDiff = Microsoft.VisualBasic.DateAndTime.DateDiff(
                        Microsoft.VisualBasic.DateInterval.Month,
                        paymentPeriod.GetTypedColumnValue<DateTime>("StartDate"),
                        paymentPeriod.GetTypedColumnValue<DateTime>("EndDate"));

                    for (int monthIterator = 0; monthIterator < monthDiff; monthIterator++)
                    {
                        columns.ForEach(column =>
                        {
                            var contractCashFlow = new ContractCashFlow(_userConnection);

                            contractCashFlow.SetDefColumnValues();

                            var month = paymentPeriod.GetTypedColumnValue<DateTime>("StartDate").AddMonths(monthIterator).Month;

                            contractCashFlow.SetColumnValue("MonthId", GetPaymentDate(month));
                            contractCashFlow.SetColumnValue("ContractId", paymentPeriod.GetTypedColumnValue<Guid>("ContractId"));
                            contractCashFlow.SetColumnValue("PaymentPeriodId", paymentPeriod.PrimaryColumnValue);

                            if (monthIterator == 0 && column == FDLCConstantsCs.CashFlowColumnIds.PlanPremium)
                                contractCashFlow.SetColumnValue("Value", paymentPeriod.GetTypedColumnValue<Guid>("Premium"));
                            else
                                contractCashFlow.SetColumnValue("Value", 0);
                        });
                    }
                });
            });
        }

        private Guid GetPaymentDate(int month)
        {
            var monthId = new Guid();
            switch ((MonthEnum)month)
            {
                case MonthEnum.January:
                    monthId = FDLCConstantsCs.MonthIds.January;
                    break;
                case MonthEnum.February:
                    monthId = FDLCConstantsCs.MonthIds.February;
                    break;
                case MonthEnum.March:
                    monthId = FDLCConstantsCs.MonthIds.March;
                    break;
                case MonthEnum.April:
                    monthId = FDLCConstantsCs.MonthIds.April;
                    break;
                case MonthEnum.May:
                    monthId = FDLCConstantsCs.MonthIds.May;
                    break;
                case MonthEnum.June:
                    monthId = FDLCConstantsCs.MonthIds.June;
                    break;
                case MonthEnum.July:
                    monthId = FDLCConstantsCs.MonthIds.July;
                    break;
                case MonthEnum.August:
                    monthId = FDLCConstantsCs.MonthIds.August;
                    break;
                case MonthEnum.September:
                    monthId = FDLCConstantsCs.MonthIds.September;
                    break;
                case MonthEnum.October:
                    monthId = FDLCConstantsCs.MonthIds.October;
                    break;
                case MonthEnum.November:
                    monthId = FDLCConstantsCs.MonthIds.November;
                    break;
                case MonthEnum.December:
                    monthId = FDLCConstantsCs.MonthIds.December;
                    break;
            }

            return monthId;
        }

        private EntityCollection GetSpecifiedCollection(string objectName, string filterValue = "", string filterFieldName = "")
        {
            var collectionESQ = new EntitySchemaQuery(_userConnection.EntitySchemaManager, objectName);

            collectionESQ.AddAllSchemaColumns();

            if (filterFieldName != "" &&
                filterValue != "")
            {
                collectionESQ.Filters.Add(collectionESQ.CreateFilterWithParameters(
                    FilterComparisonType.Equal,
                    filterFieldName,
                    new Guid(filterValue.ToUpper())));
            }

            return collectionESQ.GetEntityCollection(_userConnection);
        }
    }
}