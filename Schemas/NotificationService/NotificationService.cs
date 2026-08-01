namespace Terrasoft.Configuration
{
    using System;
    using System.Collections.Generic;
    using System.Globalization;
    using System.Linq;
    using Terrasoft.Common;
    using Terrasoft.Core;
    using Terrasoft.Core.Entities;
    using Terrasoft.Web.Common;

    public class NotificationService : BaseService
    {
        protected UserConnection _systemUserConnection;

        public NotificationService()
        {
            _systemUserConnection = UserConnection.AppConnection.SystemUserConnection;
        }

        public NotificationService(UserConnection userConnection)
        {
            _systemUserConnection = userConnection;
        }

        public void PushNotification()
        {
            DateCalcService calcService = new DateCalcService(_systemUserConnection);
            var esqConAnniv = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, "ContactAnniversary");
            esqConAnniv.AddAllSchemaColumns();
            var esqConAnnivCol = esqConAnniv.GetEntityCollection(_systemUserConnection);

            if (esqConAnnivCol.Count() > 0)
            {
                esqConAnnivCol.ForEach(conAnniv =>
                {
                    DateTime birthday = conAnniv.GetTypedColumnValue<DateTime>("Date");
                    int days = calcService.CountDeltaDays(birthday);
                    if (days == 7 || days == 3 || days == 0)
                    {
                        Guid subjectId;
                        Guid sysEntitySchemaId;
                        String message;
                        List<Guid> owners;
                        Guid accountId = Guid.Empty;
                        Guid contactId = Guid.Empty;
                        try
                        {
                            contactId = conAnniv.GetTypedColumnValue<Guid>("ContactId");
                        }
                        catch (Exception ex)
                        {
                            string err = ex.Message;
                        }
                        try
                        {
                            accountId = conAnniv.GetTypedColumnValue<Guid>("AccounId");
                        }
                        catch (Exception ex)
                        {
                            string err = ex.Message;
                        }

                        if (contactId != Guid.Empty)
                        {
                            subjectId = contactId;
                            sysEntitySchemaId = FDLC.FDLCConstantsCs.SysEntitySchemaIds.Contact;
                            message = "Birthday Contact on " + birthday.ToString("D", CultureInfo.GetCultureInfo("en-US"));
                            owners = GetContactOwners(contactId);
                        }
                        else if (accountId != Guid.Empty)
                        {
                            subjectId = accountId;
                            sysEntitySchemaId = FDLC.FDLCConstantsCs.SysEntitySchemaIds.Account;
                            message = "Birthday Company on " + birthday.ToString("D", CultureInfo.GetCultureInfo("en-US"));
                            owners = GetAccountOwners(accountId);
                        }
                        else return;

                        foreach (var owner in owners)
                        {
                            CreateReminder(message, owner, birthday, sysEntitySchemaId, subjectId);
                        }
                    }
                });
            }
        }
        private List<Guid> GetAccountOwners(Guid accountId)
        {
            List<Guid> owners = new List<Guid> { };
            GetOwnersHelper("Contact", "OwnerId", owners, "Account.Id", accountId);
            GetOwnersHelper("Account", "OwnerId", owners, "Id", accountId);
            GetOwnersHelper("Client", "OwnerId", owners, "Account.Id", accountId);
            GetOwnersHelper("Contract", "OwnerId", owners, "Account.Id", accountId);
            var uniq = owners.Distinct().ToList();
            return uniq;
        }
        private List<Guid> GetContactOwners(Guid contactId)
        {
            List<Guid> owners = new List<Guid> { };
            GetOwnersHelper("Contact", "OwnerId", owners, "Id", contactId);
            GetOwnersHelper("Account", "OwnerId", owners, "PrimaryContact.Id", contactId);
            GetOwnersHelper("Client", "OwnerId", owners, "Contact.Id", contactId);
            GetOwnersHelper("Contract", "OwnerId", owners, "Contact.Id", contactId);
            var uniq = owners.Distinct().ToList();
            return uniq;
        }

        private void GetOwnersHelper(String column, String owner, List<Guid> owners, String mainColumn, Guid mainId)
        {
            try
            {
                var esq = new EntitySchemaQuery(_systemUserConnection.EntitySchemaManager, column);
                esq.AddAllSchemaColumns();
                esq.Filters.Add(esq.CreateFilterWithParameters(FilterComparisonType.Equal, mainColumn, mainId));
                var esqCol = esq.GetEntityCollection(_systemUserConnection);
                if (esqCol.Count() > 0)
                {
                    esqCol.ForEach(item =>
                    {
                        if (item.GetTypedColumnValue<Guid>(owner) != Guid.Empty)
                            owners.Add(item.GetTypedColumnValue<Guid>(owner));
                    });
                }
            }
            catch (Exception ex)
            {
                string err = ex.Message;
            }
        }

        private void CreateReminder(string message, Guid ownerId, DateTime birthday, Guid sysEntitySchemaId, Guid subjectId)
        {
            Entity remindingEntity = UserConnection.EntitySchemaManager.GetInstanceByName("Reminding")
                        .CreateEntity(UserConnection);

            remindingEntity.SetDefColumnValues();
            remindingEntity.SetColumnValue("AuthorId", UserConnection.CurrentUser.ContactId);
            remindingEntity.SetColumnValue("ContactId", ownerId);
            remindingEntity.SetColumnValue("SourceId", RemindingConsts.RemindingSourceAuthorId);
            remindingEntity.SetColumnValue("NotificationTypeId", RemindingConsts.NotificationTypeAnniversaryId);
            remindingEntity.SetColumnValue("RemindTime", UserConnection.CurrentUser.GetCurrentDateTime());
            remindingEntity.SetColumnValue("IsNeedToSend", true);
            remindingEntity.SetColumnValue("SubjectCaption", message);
            remindingEntity.SetColumnValue("SysEntitySchemaId", sysEntitySchemaId);
            remindingEntity.SetColumnValue("PopupTitle", "Birthday");
            remindingEntity.SetColumnValue("SubjectId", subjectId);
            remindingEntity.SetColumnValue("AnniversaryDate", birthday);
            remindingEntity.Save();
        }

        public void CreateReminder(
            string message, 
            string popupTitle, 
            Guid contactId,
            Guid sysEntitySchemaId, 
            Guid subjectId, 
            Guid notificationTypeId)
        {
            Entity remindingEntity = UserConnection.EntitySchemaManager.GetInstanceByName("Reminding")
                                   .CreateEntity(UserConnection);

            remindingEntity.SetDefColumnValues();
            remindingEntity.SetColumnValue("AuthorId", UserConnection.CurrentUser.ContactId);
            remindingEntity.SetColumnValue("ContactId", contactId);
            remindingEntity.SetColumnValue("SourceId", RemindingConsts.RemindingSourceAuthorId);
            remindingEntity.SetColumnValue("NotificationTypeId", notificationTypeId);
            remindingEntity.SetColumnValue("RemindTime", UserConnection.CurrentUser.GetCurrentDateTime());
            remindingEntity.SetColumnValue("IsNeedToSend", true);
            remindingEntity.SetColumnValue("SubjectCaption", message);
            remindingEntity.SetColumnValue("SysEntitySchemaId", sysEntitySchemaId);
            remindingEntity.SetColumnValue("PopupTitle", popupTitle);
            remindingEntity.SetColumnValue("SubjectId", subjectId);
            remindingEntity.Save();
        }
    }
}