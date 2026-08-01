namespace Terrasoft.Configuration
{
    using System;
    using System.Globalization;
    using System.Linq;
    using System.Runtime.InteropServices.ComTypes;
    using System.ServiceModel;
    using System.ServiceModel.Activation;
    using System.Text.RegularExpressions;
    using Terrasoft.Common;
    using Terrasoft.Configuration.FDLC;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Web.Common;

    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class DateCalcService : BaseService
    {
        protected UserConnection _systemUserConnection;

        public DateCalcService()
        {
            _systemUserConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        public DateCalcService(UserConnection userConnection)
        {
            _systemUserConnection = userConnection;
        }

        public int CountDeltaDays(DateTime dateColumn)
        {
            var current = DateTime.Today;
            int year = (current.Month >= dateColumn.Month && dateColumn.Day > dateColumn.Day) ? current.Year + 1 : current.Year;
            int days = (int)(current - new DateTime(year, dateColumn.Month, dateColumn.Day)).TotalDays;

            return days;
        }

        public int CountDeltaDays(DateTime startDate, DateTime endDate)
        {
            int year = (endDate.Month >= startDate.Month && startDate.Day > startDate.Day) ? endDate.Year + 1 : endDate.Year;
            int days = (int)(endDate - new DateTime(year, startDate.Month, startDate.Day)).TotalDays;

            return days;
        }

        public void CheckForUpdate()
        {
            var objESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "ContactAnniversary");
            objESQ.AddAllSchemaColumns();
            var objCollection = objESQ.GetEntityCollection(_systemUserConnection);

            if (objCollection.Count() > 0)
            {
                objCollection.ForEach(obj =>
                {
                    int days = CountDeltaDays(obj.GetTypedColumnValue<DateTime>("Date"));
                    string columnName = "NoteworthyEventsStatusId";

                    obj.SetDefColumnValues();
                    if (days <= 14 && days > 3)
                    {
                        obj.SetColumnValue(columnName, FDLC.FDLCConstantsCs.NoteworthyEventsStatusIds.Weeks2Before);
                    }
                    else if (days <= 3 && days > 0)
                    {
                        obj.SetColumnValue(columnName, FDLC.FDLCConstantsCs.NoteworthyEventsStatusIds.Days3Before);
                    }
                    else if (days == 0)
                    {
                        obj.SetColumnValue(columnName, FDLC.FDLCConstantsCs.NoteworthyEventsStatusIds.Today);
                    }
                    else if (days >= -3 && days < 0)
                    {
                        obj.SetColumnValue(columnName, FDLC.FDLCConstantsCs.NoteworthyEventsStatusIds.Days3Ahead);
                    }
                    else if (days >= -14 && days <= -3)
                    {
                        obj.SetColumnValue(columnName, FDLC.FDLCConstantsCs.NoteworthyEventsStatusIds.Weeks2Ahead);
                    }
                    else
                    {
                        obj.SetColumnValue(columnName, FDLC.FDLCConstantsCs.NoteworthyEventsStatusIds.Past);
                    }
                    obj.Save();
                });
            }
        }

        public void CalcDeltaDaysForContract()
        {
            var objESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "Contract");
            objESQ.AddAllSchemaColumns();
            var objCollection = objESQ.GetEntityCollection(_systemUserConnection);

            if (objCollection.Count() > 0)
            {
                objCollection.ForEach(obj =>
                {
                    int days = CountDeltaDays(
                        obj.GetTypedColumnValue<DateTime>("StartDate"),
                        obj.GetTypedColumnValue<DateTime>("EndDate"));
                    var contractId = obj.GetTypedColumnValue<Guid>("Id");

                    UpdatePaymendPeriod(days, contractId);
                });
            }
        }

        public void CalcStatusForContract()
        {
            var today = DateTime.Now.Date;

            var contractESQ = new EntitySchemaQuery(UserConnection.EntitySchemaManager, "Contract");
            contractESQ.AddAllSchemaColumns();

            contractESQ.GetEntityCollection(_systemUserConnection).ForEach(contract =>
            {
                if (contract.GetTypedColumnValue<string>("MainTerm").Split('.').Length == 2)
                {
                    var mustNotify = false;

                    var currentDeadline = DateTime.ParseExact(
                        $"{contract.GetTypedColumnValue<string>("MainTerm").Split('.')[1]}/" +
                        $"{contract.GetTypedColumnValue<string>("MainTerm").Split('.')[0]}/" +
                        $"{DateTime.Now.Year}",
                        UserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                        CultureInfo.InvariantCulture).Date;

                    if (today == currentDeadline)
                    {
                        contract.SetColumnValue("StatusId", FDLCConstantsCs.ContractStatusIds.Notice);
                        mustNotify = true;
                    }
                    else if (today > currentDeadline)
                        contract.SetColumnValue("StatusId", FDLCConstantsCs.ContractStatusIds.Active);

                    if(contract.Save() && mustNotify)
                    {
                        new NotificationService().CreateReminder(
                            string.Format(
                                FDLCConstantsCs.RemindingMessageMasks.ContractStatusNoticeMessageMask, 
                                contract.GetTypedColumnValue<string>("Name")),
                            FDLCConstantsCs.RemindingMessageMasks.ContractStatusChangedPopupMessage,
                            UserConnection.CurrentUser.ContactId,
                            FDLCConstantsCs.SysEntitySchemaIds.Contract,
                            contract.PrimaryColumnValue,
                            RemindingConsts.NotificationTypeNotificationId);
                    }
                }
            });
        }

        public void CalcIsDateForUpcomingEventsNotification()
        {
            var upcomingEventsESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "UpcomingEvents");
            upcomingEventsESQ.AddAllSchemaColumns();

            upcomingEventsESQ.GetEntityCollection(_systemUserConnection).ForEach(upcomingEvent =>
            {
                var eventDateDiff = upcomingEvent.GetTypedColumnValue<DateTime>("DateOfCelebration") - DateTime.Now;

                Entity typeCongratulationsEntity = UserConnection.EntitySchemaManager.GetInstanceByName("AnniversaryType")
                                   .CreateEntity(UserConnection);

                Entity accountEntity = UserConnection.EntitySchemaManager.GetInstanceByName("Account")
                                   .CreateEntity(UserConnection);

                Entity contactEntity = UserConnection.EntitySchemaManager.GetInstanceByName("Contact")
                                   .CreateEntity(UserConnection);

                var accountFetchResult = accountEntity.FetchFromDB(upcomingEvent.GetTypedColumnValue<Guid>("AccountId"));
                var contactFetchResult = contactEntity.FetchFromDB(upcomingEvent.GetTypedColumnValue<Guid>("ContactId"));

                if (typeCongratulationsEntity.FetchFromDB(upcomingEvent.GetTypedColumnValue<Guid>("AnniversaryTypeId")) && 
                    (accountFetchResult || contactFetchResult))
                {
                    switch (eventDateDiff.Days)
                    {
                        case 14:
                            new NotificationService().CreateReminder(
                                String.Format(
                                    FDLCConstantsCs.RemindingMessageMasks.UpcomingEventFutureMessageMask,
                                    "2 weeks",
                                    typeCongratulationsEntity.GetTypedColumnValue<string>("Name"),
                                    accountFetchResult 
                                    ? accountEntity.GetTypedColumnValue<string>("Name")
                                    : contactEntity.GetTypedColumnValue<string>("Name")),
                                "Important event notification",
                                upcomingEvent.GetTypedColumnValue<Guid>("OwnerId"),
                                FDLCConstantsCs.SysEntitySchemaIds.UpcomingEvent,
                                upcomingEvent.PrimaryColumnValue,
                                RemindingConsts.NotificationTypeNotificationId);
                            break;
                        case 3:
                            new NotificationService().CreateReminder(
                                string.Format(
                                    FDLCConstantsCs.RemindingMessageMasks.UpcomingEventFutureMessageMask,
                                    "3 days",
                                    typeCongratulationsEntity.GetTypedColumnValue<string>("Name"),
                                    accountFetchResult
                                    ? accountEntity.GetTypedColumnValue<string>("Name")
                                    : contactEntity.GetTypedColumnValue<string>("Name")),
                                "Important event notification",
                                upcomingEvent.GetTypedColumnValue<Guid>("OwnerId"),
                                FDLCConstantsCs.SysEntitySchemaIds.UpcomingEvent,
                                upcomingEvent.PrimaryColumnValue,
                                RemindingConsts.NotificationTypeNotificationId);
                            break;
                        case 0:
                            new NotificationService().CreateReminder(
                                string.Format(
                                    FDLCConstantsCs.RemindingMessageMasks.UpcomingEventPresentMessageMask,
                                    typeCongratulationsEntity.GetTypedColumnValue<string>("Name"),
                                    accountFetchResult
                                    ? accountEntity.GetTypedColumnValue<string>("Name")
                                    : contactEntity.GetTypedColumnValue<string>("Name")),
                                "Important event notification",
                                upcomingEvent.GetTypedColumnValue<Guid>("OwnerId"),
                                FDLCConstantsCs.SysEntitySchemaIds.UpcomingEvent,
                                upcomingEvent.PrimaryColumnValue,
                                RemindingConsts.NotificationTypeNotificationId);
                            break;
                        case -3:
                            new NotificationService().CreateReminder(
                                string.Format(
                                    FDLCConstantsCs.RemindingMessageMasks.UpcomingEventFutureMessageMask,
                                    "3 days",
                                    typeCongratulationsEntity.GetTypedColumnValue<string>("Name"),
                                    accountFetchResult
                                    ? accountEntity.GetTypedColumnValue<string>("Name")
                                    : contactEntity.GetTypedColumnValue<string>("Name")),
                                "Important event notification",
                                upcomingEvent.GetTypedColumnValue<Guid>("OwnerId"),
                                FDLCConstantsCs.SysEntitySchemaIds.UpcomingEvent,
                                upcomingEvent.PrimaryColumnValue,
                                RemindingConsts.NotificationTypeNotificationId);
                            break;
                        case -14:
                            new NotificationService().CreateReminder(
                                string.Format(
                                    FDLCConstantsCs.RemindingMessageMasks.UpcomingEventFutureMessageMask,
                                    "2 weeks",
                                    typeCongratulationsEntity.GetTypedColumnValue<string>("Name"),
                                    accountFetchResult
                                    ? accountEntity.GetTypedColumnValue<string>("Name")
                                    : contactEntity.GetTypedColumnValue<string>("Name")),
                                "Important event notification",
                                upcomingEvent.GetTypedColumnValue<Guid>("OwnerId"),
                                FDLCConstantsCs.SysEntitySchemaIds.UpcomingEvent,
                                upcomingEvent.PrimaryColumnValue,
                                RemindingConsts.NotificationTypeNotificationId);
                            break;
                    }
                }
            });
        }

        public void UpdatePaymendPeriod(int days, Guid contractId)
        {
            var paymendsESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "PaymentPeriod");
            paymendsESQ.AddAllSchemaColumns();
            paymendsESQ.Filters.Add(paymendsESQ.CreateFilterWithParameters(FilterComparisonType.Equal, "Contract", contractId));
            var paymendsCollection = paymendsESQ.GetEntityCollection(_systemUserConnection);

            if (paymendsCollection.Count() > 0)
            {
                paymendsCollection.ForEach(paymend =>
                {
                    string columnName = "NumberOfDays";
                    paymend.SetDefColumnValues();
                    paymend.SetColumnValue(columnName, days);
                    paymend.Save();
                });
            }
        }
    }
}