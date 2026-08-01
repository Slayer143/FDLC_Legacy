using ServiceStack.Common.Extensions;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using Terrasoft.Configuration.FDLC.Core;
using Terrasoft.Core;
using Terrasoft.Core.Entities;
using Terrasoft.Core.Entities.Events;

namespace Terrasoft.Configuration.FDLC
{
    [EntityEventListener(SchemaName = "Leads")]
    public class LeadEntityEventListener : BaseEntityEventListener
    {
        public override void OnSaved(object sender, EntityAfterEventArgs e)
        {
            base.OnSaved(sender, e);
            var entity = (Entity)sender;
            var userConnection = entity.UserConnection;

            MapContactToLead(userConnection, entity);

            if ((entity.GetTypedColumnValue<Guid>("StatusId") == FDLCConstantsCs.LeadStatusIds.HandoffToSalesOne ||
                entity.GetTypedColumnValue<Guid>("StatusId") == FDLCConstantsCs.LeadStatusIds.HandoffToSalesTwo) &&
                entity.GetTypedColumnValue<Guid>("AccountId") != Guid.Empty &&
                entity.GetTypedColumnValue<Guid>("ContactId") != Guid.Empty &&
                entity.GetTypedColumnValue<string>("Name")?.Length > 0)
            {
                var opportunity = new Opportunities(userConnection);

                opportunity.SetDefColumnValues();

                opportunity.SetColumnValue(
                    "Name", 
                    string.Format(
                    LocalizableStringHelper.GetValue(userConnection, "LeadEntityEventListener", "OpportunityMask"),
                    entity.GetTypedColumnValue<string>("Name")));

                opportunity.SetColumnValue("NewCustomerId", entity.GetTypedColumnValue<Guid>("ContactId"));
                opportunity.SetColumnValue("AccountId", entity.GetTypedColumnValue<Guid>("AccountId"));
                opportunity.SetColumnValue("StageId", FDLCConstantsCs.OpportunityStageIds.Qualification);
                opportunity.SetColumnValue("ClientTypeId", FDLCConstantsCs.OpportunityClientTypeIds.New);
                opportunity.SetColumnValue("SourceId", FDLCConstantsCs.OpportunitySourceIds.Lead);

                opportunity.SetColumnValue("AuthorityANUM", entity.GetTypedColumnValue<string>("Authority") ?? string.Empty);
                opportunity.SetColumnValue("NeedsANUM", entity.GetTypedColumnValue<string>("Needs") ?? string.Empty);
                opportunity.SetColumnValue("TimeANUM", entity.GetTypedColumnValue<string>("Time") ?? string.Empty);
                opportunity.SetColumnValue("TimeA2ANUM", entity.GetTypedColumnValue<string>("TimeA2") ?? string.Empty);
                opportunity.SetColumnValue("BudgetANUM", entity.GetTypedColumnValue<string>("Budget1") ?? string.Empty);
                opportunity.SetColumnValue("BudgetA2ANUM", entity.GetTypedColumnValue<string>("BudgetA2") ?? string.Empty);
                opportunity.SetColumnValue("Goals", entity.GetTypedColumnValue<string>("Goals") ?? string.Empty);
                opportunity.SetColumnValue("Plans", entity.GetTypedColumnValue<string>("Plans") ?? string.Empty);
                opportunity.SetColumnValue("Challenges", entity.GetTypedColumnValue<string>("Challenges") ?? string.Empty);
                opportunity.SetColumnValue("Time", entity.GetTypedColumnValue<string>("Time1") ?? string.Empty);
                opportunity.SetColumnValue("Intermediateoutput", entity.GetTypedColumnValue<string>("GKIintermediateOutput") ?? string.Empty);
                opportunity.SetColumnValue("BudgetGPCTBA", entity.GetTypedColumnValue<string>("Budget12") ?? string.Empty);
                opportunity.SetColumnValue("Authority", entity.GetTypedColumnValue<string>("SNegativeConsPositiveImplications") ?? string.Empty);
                opportunity.SetColumnValue("BudgetBANT", entity.GetTypedColumnValue<string>("Budget2") ?? string.Empty);
                opportunity.SetColumnValue("AuthorityBANT", entity.GetTypedColumnValue<string>("Authority2") ?? string.Empty);
                opportunity.SetColumnValue("NeedsBANT", entity.GetTypedColumnValue<string>("Needs2") ?? string.Empty);
                opportunity.SetColumnValue("TimeBANT", entity.GetTypedColumnValue<string>("Time2") ?? string.Empty);

                opportunity.Save();
            }
        }

        private void MapContactToLead(UserConnection userConnection, Entity lead)
        {
            if (lead.GetTypedColumnValue<Guid>("ContactId") == Guid.Empty &&
                (lead.GetTypedColumnValue<string>("LeadContactName").Length > 0 ||
                lead.GetTypedColumnValue<string>("Email").Length > 0 ||
                lead.GetTypedColumnValue<string>("MobilePhone").Length > 0 ||
                lead.GetTypedColumnValue<string>("AdditionalEmail").Length > 0 ||
                lead.GetTypedColumnValue<string>("InstagramAcc").Length > 0 ||
                lead.GetTypedColumnValue<string>("LinkedinAcc").Length > 0 ||
                lead.GetTypedColumnValue<string>("BusinessPhone").Length > 0 ||
                lead.GetTypedColumnValue<string>("HomePhone").Length > 0 ||
                lead.GetTypedColumnValue<string>("OtherPhone").Length > 0))
            {
                var columnsAndValues = new Dictionary<string, object>()
                {
                    { "Name", lead.GetTypedColumnValue<string>("LeadContactName").Length > 0 ? lead.GetTypedColumnValue<string>("LeadContactName") : null },
                    { "Email", lead.GetTypedColumnValue<string>("Email").Length > 0 ? lead.GetTypedColumnValue<string>("Email") : null },
                    { "MobilePhone", lead.GetTypedColumnValue<string>("MobilePhone").Length > 0 ? lead.GetTypedColumnValue<string>("MobilePhone") : null },
                    { "AE[ContactCommunication:Contact:Id].Number", lead.GetTypedColumnValue<string>("AdditionalEmail").Length > 0 ? lead.GetTypedColumnValue<string>("AdditionalEmail") : null },
                    { "Instagram", lead.GetTypedColumnValue<string>("InstagramAcc").Length > 0 ? lead.GetTypedColumnValue<string>("InstagramAcc") : null },
                    { "LA[ContactCommunication:Contact:Id].Number", lead.GetTypedColumnValue<string>("LinkedinAcc").Length > 0 ? lead.GetTypedColumnValue<string>("LinkedinAcc") : null },
                    { "LinkedIn", lead.GetTypedColumnValue<string>("LinkedinAcc").Length > 0 ? lead.GetTypedColumnValue<string>("LinkedinAcc") : null },
                    { "LinkedIn", lead.GetTypedColumnValue<string>("LinkedinAcc").Length > 0 ? lead.GetTypedColumnValue<string>("LinkedinAcc") : null },
                    { "BP[ContactCommunication:Contact:Id].Number", lead.GetTypedColumnValue<string>("BusinessPhone").Length > 0 ? lead.GetTypedColumnValue<string>("BusinessPhone") : null },
                    { "HP[ContactCommunication:Contact:Id].Number", lead.GetTypedColumnValue<string>("HomePhone").Length > 0 ? lead.GetTypedColumnValue<string>("HomePhone") : null },
                    { "OP[ContactCommunication:Contact:Id].Number", lead.GetTypedColumnValue<string>("OtherPhone").Length > 0 ? lead.GetTypedColumnValue<string>("OtherPhone") : null }
                };

                var foundContactIds = new Dictionary<Guid, int>();

                var entityConnector = new FDLCEntityConnector(userConnection);

                columnsAndValues.Keys.ForEach(column =>
                {
                    if (columnsAndValues[column] != null)
                    {
                        var correctedColumn = column.IndexOf("[ContactCommunication:Contact:Id].Number") != -1
                            ? column.Remove(0, 2)
                            : column;

                        var contacts = entityConnector.GetSpecifiedEntityCollection(
                        FDLCConstantsCs.EntitySchemaNames.Contact,
                        new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                        {
                            {
                                FilterComparisonType.Equal, new Dictionary<string, object>()
                                {
                                    { correctedColumn, columnsAndValues[column] }
                                }
                            }
                        },
                        new List<string>()
                        {
                            correctedColumn
                        });

                        contacts?.ForEach(contact =>
                        {
                            if (foundContactIds.ContainsKey(contact.PrimaryColumnValue))
                            {
                                foundContactIds[contact.PrimaryColumnValue]++;
                            }
                            else
                            {
                                foundContactIds.Add(contact.PrimaryColumnValue, 1);
                            }
                        });
                    }
                });

                if (foundContactIds.Count > 0)
                {
                    var foundContact = foundContactIds.FirstOrDefault(
                        contactAndValue => contactAndValue.Value == foundContactIds.Max(
                            foundContactEl => foundContactEl.Value)).Key;

                    lead.SetColumnValue("ContactId", foundContact);
                }
                else
                {
                    var newContactId = entityConnector.CreateAndSaveEntityGuidResult(
                        FDLCConstantsCs.EntitySchemaNames.Contact,
                        new Dictionary<string, object>()
                        {
                            { "Name", lead.GetTypedColumnValue<string>("LeadContactName") },
                            { "Email", lead.GetTypedColumnValue<string>("Email") },
                            { "MobilePhone", lead.GetTypedColumnValue<string>("MobilePhone") },
                            { "Instagram", lead.GetTypedColumnValue<string>("InstagramAcc") },
                            { "LinkedIn", lead.GetTypedColumnValue<string>("LinkedinAcc") },
                            { "LinkedIn", lead.GetTypedColumnValue<string>("LinkedinAcc") }
                        });

                    if (newContactId != Guid.Empty)
                    {
                        lead.SetColumnValue("ContactId", newContactId);

                        entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.ContactCommunication,
                        new Dictionary<string, object>()
                        {
                            { "CommunicationType", FDLCConstantsCs.CommunicationTypeIds.Email },
                            { "Contact", newContactId },
                            { "Number", lead.GetTypedColumnValue<string>("AdditionalEmail") },
                        });

                        entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.ContactCommunication,
                        new Dictionary<string, object>()
                        {
                            { "CommunicationType", FDLCConstantsCs.CommunicationTypeIds.LinkedIn },
                            { "Contact", newContactId },
                            { "Number", lead.GetTypedColumnValue<string>("LinkedinAcc") },
                        });

                        entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.ContactCommunication,
                        new Dictionary<string, object>()
                        {
                            { "CommunicationType", FDLCConstantsCs.CommunicationTypeIds.BusinessPhone },
                            { "Contact", newContactId },
                            { "Number", lead.GetTypedColumnValue<string>("BusinessPhone") },
                        });

                        entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.ContactCommunication,
                        new Dictionary<string, object>()
                        {
                            { "CommunicationType", FDLCConstantsCs.CommunicationTypeIds.HomePhone },
                            { "Contact", newContactId },
                            { "Number", lead.GetTypedColumnValue<string>("HomePhone") },
                        });

                        entityConnector.CreateAndSaveEntity(
                        FDLCConstantsCs.EntitySchemaNames.ContactCommunication,
                        new Dictionary<string, object>()
                        {
                            { "CommunicationType", FDLCConstantsCs.CommunicationTypeIds.OtherPhone },
                            { "Contact", newContactId },
                            { "Number", lead.GetTypedColumnValue<string>("OtherPhone") },
                        });
                    }
                }
            }
        }
    }
}