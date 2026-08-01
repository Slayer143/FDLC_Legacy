namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Core.Entities.Events;

    [EntityEventListener(SchemaName = "JobExperienceContact")]
    public class JobExperienceContactEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            var accountEmployee = userConnection.EntitySchemaManager.GetInstanceByName("AccountEmployees").CreateEntity(userConnection);
            if (accountEmployee.FetchFromDB("Contact", entity.GetTypedColumnValue<Guid>("ContactId")))
            {
                accountEmployee.SetColumnValue("AccountId", entity.GetTypedColumnValue<Guid>("EmployerNameId"));

                var job = new Job(userConnection);
                if (job.FetchFromDB(entity.GetColumnValue("JobTitleId")))
                    accountEmployee.SetColumnValue("JobTitle", job.PrimaryDisplayColumnValue);
                accountEmployee.Save();
            }
            else
            {
                accountEmployee.SetDefColumnValues();
                accountEmployee.SetColumnValue("AccountId", entity.GetTypedColumnValue<Guid>("EmployerNameId"));

                var job = new Job(userConnection);
                if (job.FetchFromDB(entity.GetColumnValue("JobTitleId")))
                    accountEmployee.SetColumnValue("JobTitle", job.PrimaryDisplayColumnValue);

                accountEmployee.SetColumnValue("ContactId", entity.GetTypedColumnValue<Guid>("ContactId"));
                accountEmployee.Save();
            }
        }
    }
}
