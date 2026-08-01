namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Collections.Generic;
    using System.Globalization;
    using System.ServiceModel;
    using System.ServiceModel.Activation;
    using System.ServiceModel.Web;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.DB;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Process;
    using Terrasoft.Web.Common;

    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class ContactBirthdayControlService : BaseService
    {
        protected UserConnection _systemUserConnection;
        protected ProcessExecutingContext _processExecutingContext;

        public ContactBirthdayControlService(UserConnection userConnection, ProcessExecutingContext context)
        {
            _systemUserConnection = userConnection;
            _processExecutingContext = context;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
            ResponseFormat = WebMessageFormat.Json)]
        public void CheckContactBirthdayDate()
        {
            var contactsESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "Contact");
            contactsESQ.AddAllSchemaColumns();
            var areAllProcessed = false;
            var offset = 0;
            var rowsCount = 15000;

            while (!areAllProcessed)
            {
                var contacts = contactsESQ.GetEntityCollection(_systemUserConnection, new EntitySchemaQueryOptions()
                {
                    PageableRowCount = rowsCount,
                    RowsOffset = offset,
                    PageableDirection = PageableSelectDirection.Next,
                    PageableConditionValues = new Dictionary<string, object>()
                });

                contacts.ForEach(contact =>
                {
                    var birthday = contact.GetTypedColumnValue<DateTime>("BirthDate");

                    if (DateTime.ParseExact(
                            $"{birthday.Month}/" +
                            $"{birthday.Day}/" +
                            $"{DateTime.Now.Year}",
                            _systemUserConnection.CurrentUser.Culture.DateTimeFormat.ShortDatePattern,
                            CultureInfo.InvariantCulture).Date == DateTime.Now.AddDays(14).Date)
                    {
                        var upcomingEvent = new UpcomingEvents(_systemUserConnection);

                        upcomingEvent.SetDefColumnValues();

                        upcomingEvent.SetColumnValue("ContactId", contact.PrimaryColumnValue);
                        upcomingEvent.SetColumnValue("Name", $"Contact birthday: {contact.PrimaryDisplayColumnValue}");

                        upcomingEvent.Save();
                    }
                });

                if (contacts.Count < rowsCount)
                    areAllProcessed = true;
                else
                    offset += rowsCount;
            }
        }
    }
}