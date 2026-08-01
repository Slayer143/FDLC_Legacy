namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.DB;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "PaymentPeriod")]
    public class PaymentPeriodEntityEventListener : BaseEntityEventListener
    {
        public override void OnInserted(object sender, EntityAfterEventArgs e)
        {
            base.OnInserted(sender, e);
            Entity entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var paymentPeriodId = entity.GetTypedColumnValue<Guid>("Id");
            var periodicityId = entity.GetTypedColumnValue<Guid>("PeriodicityId");
            var mainTerm = entity.GetTypedColumnValue<String>("MainTerm");
            var startDate = entity.GetTypedColumnValue<DateTime>("StartDate");

            InsertContractPaymentPeriod(userConnection, entity, paymentPeriodId, periodicityId, mainTerm, startDate);
        }

        public override void OnUpdated(object sender, EntityAfterEventArgs e)
        {
            base.OnUpdated(sender, e);
            Entity entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var paymentPeriodId = entity.GetTypedColumnValue<Guid>("Id");
            var periodicityId = entity.GetTypedColumnValue<Guid>("PeriodicityId");
            var periodicityOldId = entity.GetTypedOldColumnValue<Guid>("PeriodicityId");
            var mainTerm = entity.GetTypedColumnValue<String>("MainTerm");
            var startDate = entity.GetTypedColumnValue<DateTime>("StartDate");

            if (periodicityOldId != periodicityId)
                InsertAgainContractPaymentPeriod(userConnection, entity, paymentPeriodId, periodicityId, mainTerm, startDate);
            else
                UpdateContractPaymentPeriod(userConnection, entity, paymentPeriodId);


        }

        public override void OnDeleting(object sender, EntityBeforeEventArgs e)
        {
            base.OnDeleting(sender, e);
            Entity entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var paymentPeriodId = entity.GetTypedColumnValue<Guid>("Id");

            DeleteContractPaymentPeriod(userConnection, paymentPeriodId);
        }

        public void InsertContractPaymentPeriod(UserConnection userConnection, Entity entity, Guid paymentPeriodId, Guid periodicityId, String mainTerm, DateTime startDate)
        {
            int count = GetPeriodicityInt(periodicityId);
            if (count < 0) return;
            var StartDate = GetCalcStartDate(count, mainTerm, startDate);
            var EndDate = GetCalcEndDate(count, mainTerm, startDate);
            if (StartDate == null || EndDate == null) return;

            for (int i = 0; i < count; ++i)
            {
                Insert insert = new Insert(userConnection);
                insert.Into("ContractPaymentPeriod");

                entity.GetColumnValueNames().ForEach(name =>
                {
                    if ((!name.Contains("Name") && !name.Contains("PrimaryImage") && name != "StartDate" && name != "Id") || name == "Name")
                    {
                        insert.Set(name, new Select(userConnection)
                            .Column(name)
                            .From("PaymentPeriod")
                            .Where("Id").IsEqual(Column.Parameter(paymentPeriodId)));
                    }
                });
                insert.Set("StartDate", Column.Parameter(StartDate[i]));
                insert.Set("EndDateCalc", Column.Parameter(EndDate[i]));
                insert.Set("PaymentPeriodId", Column.Parameter(paymentPeriodId));

                insert.Execute();
            }
        }

        public void InsertAgainContractPaymentPeriod(UserConnection userConnection, Entity entity, Guid paymentPeriodId, Guid periodicityId, String mainTerm, DateTime startDate)
        {
            DeleteContractPaymentPeriod(userConnection, paymentPeriodId);
            InsertContractPaymentPeriod(userConnection, entity, paymentPeriodId, periodicityId, mainTerm, startDate);
        }

        public void UpdateContractPaymentPeriod(UserConnection userConnection, Entity entity, Guid paymentPeriodId)
        {
            Update update = new Update(userConnection, "ContractPaymentPeriod");
            entity.GetColumnValueNames().ForEach(name =>
            {
                if ((!name.Contains("Name") && !name.Contains("PrimaryImage") && name != "StartDate" && name != "Id" && !name.Contains("Created") && !name.Contains("Modified") || name == "Name"))
                {
                    update
                    .Set(name, new Select(userConnection)
                        .Column(name)
                        .From("PaymentPeriod")
                        .Where("Id").IsEqual(Column.Parameter(paymentPeriodId)))
                    .Having("PaymentPeriodId").IsEqual(Column.Parameter(paymentPeriodId))
                    .Execute();
                }
            });
        }
        public void DeleteContractPaymentPeriod(UserConnection userConnection, Guid paymentPeriodId)
        {
            Delete delete = new Delete(userConnection);
            delete.From("ContractPaymentPeriod").Where("PaymentPeriodId").IsEqual(Column.Parameter(paymentPeriodId));
            delete.Execute();
        }

        public DateTime[] GetCalcStartDate(int periodicity, String mainTerm, DateTime startDate)
        {
            if ((mainTerm.Split(new char[] { '.' })).Length != 2) return null;

            DateTime[] result = new DateTime[periodicity];
            var mainTermDate = new DateTime(
                    startDate.Year,
                    int.Parse(mainTerm.Split(new char[] { '.' })[1]),
                    int.Parse(mainTerm.Split(new char[] { '.' })[0]));

            result[0] = startDate.Month - mainTermDate.Month > 12 / periodicity ? mainTermDate : startDate;
            startDate = mainTermDate.AddMonths(12 / periodicity);
            startDate = new DateTime(startDate.Year, startDate.Month, mainTermDate.Day);
            for (int i = 1; i < periodicity; ++i)
            {
                result[i] = startDate;
                startDate = startDate.AddMonths(12 / periodicity);
                startDate = new DateTime(startDate.Year, startDate.Month, mainTermDate.Day);
            }
            return result;
        }

        public DateTime[] GetCalcEndDate(int periodicity, String mainTerm, DateTime startDate)
        {
            if ((mainTerm.Split(new char[] { '.' })).Length != 2) return null;

            DateTime[] result = new DateTime[periodicity];
            var mainTermDate = new DateTime(
                    startDate.Year,
                    int.Parse(mainTerm.Split(new char[] { '.' })[1]),
                    int.Parse(mainTerm.Split(new char[] { '.' })[0]));

            startDate = mainTermDate;
            for (int i = 0; i < periodicity; ++i)
            {
                startDate = startDate.AddMonths(12 / periodicity);
                startDate = new DateTime(startDate.Year, startDate.Month, mainTermDate.Day);
                result[i] = startDate.AddDays(-1);
            }
            return result;
        }

        public int GetPeriodicityInt(Guid periodicityId)
        {
            //if (periodicityId == FDLCConstantsCs.PeriodicityContractIds.Periodicity0) return 0;
            //else if (periodicityId == FDLCConstantsCs.PeriodicityContractIds.Periodicity1) return 1;
            if (periodicityId == FDLCConstantsCs.PeriodicityContractIds.Periodicity2) return 2;
            else if (periodicityId == FDLCConstantsCs.PeriodicityContractIds.Periodicity4) return 4;
            else if (periodicityId == FDLCConstantsCs.PeriodicityContractIds.Periodicity6) return 6;
            else if (periodicityId == FDLCConstantsCs.PeriodicityContractIds.Periodicity12) return 12;
            else return -1;
        }
    }
}