 namespace Terrasoft.Configuration.FDLC
{
    using System;
    using System.Collections.Generic;
    using System.Globalization;
    using System.Linq;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Web.Common;

    public class NotewortyEventDatesCorrectorService : BaseService
    {
        protected UserConnection _systemUserConnection;

        public NotewortyEventDatesCorrectorService()
        {
            _systemUserConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        public NotewortyEventDatesCorrectorService(UserConnection userConnection)
        {
            _systemUserConnection = userConnection;
        }

        public void CorrectDatesForFurtherYear()
        {
            var contactAnniversaryESQ = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "ContactAnniversary");

            contactAnniversaryESQ.AddAllSchemaColumns();

            contactAnniversaryESQ.GetEntityCollection(_systemUserConnection).ForEach(contactAnniversary =>
            {
                contactAnniversary.SetColumnValue(
                    "Date",
                    contactAnniversary.GetTypedColumnValue<DateTime>("Date")
                    .AddYears(DateTime.Now.Year + 1 - contactAnniversary.GetTypedColumnValue<DateTime>("Date").Year));
                contactAnniversary.Save();
            });
        }
    }
}