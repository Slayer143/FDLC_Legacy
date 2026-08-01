namespace Terrasoft.Configuration.FDLC
{
    using System;
    using Terrasoft.Core;
    public static class FDLCConstantsCs
    {
        public static class ResultCallListIds
        {
            public static readonly Guid CallFailed = new Guid("009752ea-2434-4820-9016-239a565e6532".ToUpper());
            public static readonly Guid CallWaiting= new Guid("95ef2e83-7061-436f-bf8a-ad1d79699299".ToUpper());
        }

        public static class StatusCallListIds
        {
            public static readonly Guid Closed = new Guid("fffa7e7e-2b77-40c0-850e-3b4899a81fdc".ToUpper());
        }

        public static class ProposalStatusIds
        {
            public static readonly Guid ContractIssue = new Guid("e1666dde-cf82-41bd-a0f6-ed24e370d92e".ToUpper());
            public static readonly Guid Win = new Guid("a3a962ea-1388-4de3-83a0-3824eefffcb8".ToUpper());
            public static readonly Guid Lost = new Guid("480e4711-821e-47ff-87d0-c799074a6c3b".ToUpper());
            public static readonly Guid Ready = new Guid("4c257ee3-7fde-459c-b587-e5a7d8188806".ToUpper());
        }

        public static class StatusProposalsAIds
        {
            public static readonly Guid ProposalDraft = new Guid("7f48c298-0d75-40c0-86e9-d9d2ea8ea11c".ToUpper());
        }

        public static class CommunicationTypeIds
        {
            public static readonly Guid Email = new Guid("ee1c85c3-cfcb-df11-9b2a-001d60e938c6".ToUpper());
            public static readonly Guid LinkedIn = new Guid("ea0f3b0a-bacf-e011-92c3-00155d04c01d".ToUpper());
            public static readonly Guid BusinessPhone = new Guid("3dddb3cc-53ee-49c4-a71f-e9e257f59e49".ToUpper());
            public static readonly Guid HomePhone = new Guid("0da6a26b-d7bc-df11-b00f-001d60e938c6".ToUpper());
            public static readonly Guid OtherPhone = new Guid("21c0d693-9a52-43fa-b7f1-c6d8b53975d4".ToUpper());
        }

        public static class EntitySchemaNames
        {
            public static readonly string Opportunity = "Opportunities";
            public static readonly string Client = "Client";
            public static readonly string Order = "Order";
            public static readonly string Contract = "Contract";
            public static readonly string Proposal = "Proposal";
            public static readonly string Invoice = "Invoices";
            public static readonly string Account = "Account";
            public static readonly string Region = "Region";
            public static readonly string InsuredEstate = "InsuredEstate";
            public static readonly string Event = "Events";
            public static readonly string EventAudience = "EventAudienceContact";
            public static readonly string MeetingAudience = "MeetingAudience";
            public static readonly string AddressBook = "AddressBook";
            public static readonly string Contact = "Contact";
            public static readonly string ContactCommunication = "ContactCommunication";
            public static readonly string AddressBookEmail = "AddressBookEmail";
            public static readonly string RecipientList = "RecipientList";
            public static readonly string ContactInCallList = "ContactinCallList";
            public static readonly string CallList = "CallList";
            public static readonly string Recipient = "Recipient";
            public static readonly string Lead = "Leads";
        }

        public static class LeadSourceIds
        {
            public static readonly Guid Tilda = new Guid("4409d523-c730-44bf-ad0d-8a015fb6eb00".ToUpper());
        }

        public static class CustomerNeedIds
        {
            public static readonly Guid AdditionalService = new Guid("474e1a2e-b7fd-4282-a81b-8086d0ed4645".ToUpper());
            public static readonly Guid NeedForOurProducts = new Guid("746415d5-3fe6-4936-a231-d3874d47aacf".ToUpper());
            public static readonly Guid NeedForOurServices = new Guid("9d7bd356-2f76-4913-a6b2-bf6989099df0".ToUpper());
            public static readonly Guid Software = new Guid("b10c441b-a6d6-47f2-b619-7c58c0b65628".ToUpper());
            public static readonly Guid Hardware = new Guid("f1ac377b-7e80-491d-90a4-65eb29ec86bf".ToUpper());
            public static readonly Guid Qualification = new Guid("290ea9a1-513f-48a1-9991-5e2fa7ce4afb".ToUpper());
        }

        public static class RegistrationMethodIds
        {
            public static readonly Guid LandingPage = new Guid("1ea88e23-45ef-497b-ad2c-f00bff1c7097".ToUpper());
            public static readonly Guid Case = new Guid("34d94640-d0a4-4347-b8c6-26d3325ea860".ToUpper());
            public static readonly Guid IncomingCallOrEmail = new Guid("596fe334-a9da-43d0-86d8-b2d2718f21b6".ToUpper());
            public static readonly Guid CreatedAutomatically = new Guid("9148d479-5c21-40bd-8bb0-93963e53f379".ToUpper());
            public static readonly Guid AddedManually = new Guid("cdc7085b-4ed0-4a1d-9011-ec080c5dddb7".ToUpper());
            public static readonly Guid Commentaries = new Guid("d7be3fce-6cf7-43a6-a409-531b63995430".ToUpper());
            public static readonly Guid Events = new Guid("c47dff7b-2f4b-4994-91dc-04897d766ef1".ToUpper());
            public static readonly Guid Meetings = new Guid("3129aa75-66b8-4a28-9194-520659ba2d84".ToUpper());
        }

        public static class LeadStatusIds
        {
            public static readonly Guid Disqualified = new Guid("5b64bf10-e328-4c7d-9df9-236eef68d137".ToUpper());
            public static readonly Guid HandoffToSalesOne = new Guid("5e0e92c8-0859-476d-a8cb-e2ded8fabe42".ToUpper());
            public static readonly Guid HandoffToSalesTwo = new Guid("a8aea855-ca4a-49b5-86c9-64bde6ab8ee4".ToUpper());
            public static readonly Guid Satisfied = new Guid("bcb7dde7-8ecb-4f53-b756-17655801fdfc".ToUpper());
            public static readonly Guid NotInterested = new Guid("ce721eb7-59b8-4d4e-a469-dd2148cd8ecc".ToUpper());
            public static readonly Guid AwaitingSale = new Guid("d76d3b12-f8b0-4707-a471-223f7c501bdf".ToUpper());
            public static readonly Guid Nurturing = new Guid("ec333bbf-6bbc-426a-9f2c-2cd81f490488".ToUpper());
            public static readonly Guid Qualification = new Guid("f1f317d5-36d5-4b2b-a338-ea7df1444281".ToUpper());
            public static readonly Guid NeedQualification = new Guid("995f4c0f-5d02-4ed5-9295-60b9fe1c98a4".ToUpper());
        }

        public static class RelationTypeIds
        {
            public static readonly Guid FamilyMainContactFamilyMember = new Guid("e0adf71a-a600-4a77-bbcf-29bc19656ae4".ToUpper());
        }

        public static class SysSchemaUIds
        {
            public static readonly Guid Opportunitites = new Guid("97c0a93a-60fc-4758-8f2e-07ca0d59d4bc".ToUpper());
            public static readonly Guid Contact = new Guid("16be3651-8fe2-4159-8dd0-a803d4683dd3".ToUpper());
        }

        public static class AnniversaryTypeIds
        {
            public static readonly Guid Birthday = new Guid("173d56d2-fdca-df11-9b2a-001d60e938c6".ToUpper());
            public static readonly Guid CompanyFoundationDay = new Guid("294463e7-fdca-df11-9b2a-001d60e938c6".ToUpper());
            public static readonly Guid FamilyMembersBirthday = new Guid("2fc08af6-754f-4d41-b0cd-8713d399261e".ToUpper());
        }

        public static class NoteworthyEventsStatusIds
        {
            public static readonly Guid Past = new Guid("d81c8ee7-0204-43a3-9dc7-c4426fb2d24b".ToUpper());
            public static readonly Guid Today = new Guid("f594e7ae-3938-468d-8aa6-5aca780748dc".ToUpper());
            public static readonly Guid Days3Before = new Guid("2221527d-5579-430c-a078-d888c45f842c".ToUpper());
            public static readonly Guid Weeks2Before = new Guid("13dd1fb4-2f19-470e-82ac-acec652ed030".ToUpper());
            public static readonly Guid OneMonthsBefore = new Guid("749c0e48-87cd-4115-85e0-0b475bcfcf74".ToUpper());
            public static readonly Guid Days3Ahead = new Guid("3f1e7a70-1958-41c7-929a-9ac198b91dac".ToUpper());
            public static readonly Guid Weeks2Ahead = new Guid("ec361eed-2040-4a03-90db-35e204da0615".ToUpper());
            public static readonly Guid OneMonthsAhead = new Guid("cac28601-7088-4f96-9c0a-7e33b6fbb746".ToUpper());
        }

        public static class PeriodicityContractIds
        {
            public static readonly Guid Periodicity0 = new Guid("6625fbfa-3f4d-433d-a838-49bd90f94ffe".ToUpper());
            public static readonly Guid Periodicity1 = new Guid("c275a5ec-8805-46b9-b473-b5bf22697012".ToUpper());
            public static readonly Guid Periodicity2 = new Guid("3b76cb3a-4e5b-4a57-9c37-86ffcdf2ca61".ToUpper());
            public static readonly Guid Periodicity4 = new Guid("8252bbeb-d61c-4b68-b1e4-2f302c253c34".ToUpper());
            public static readonly Guid Periodicity6 = new Guid("c58d16d1-2fcb-46b0-ad13-304cf5ad104a".ToUpper());
            public static readonly Guid Periodicity12 = new Guid("a0a1382b-9d98-465f-afb7-845d3bcbe1c9".ToUpper());
        }

        public static class ContractStatusIds
        {
            public static readonly Guid SentToCompany = new Guid("28aec4e1-bd21-4266-b7ed-04795c41ccf1".ToUpper());
            public static readonly Guid ReceivedFromCompany = new Guid("5d097120-d13f-4d5a-96d9-7383bedb245c".ToUpper());
            public static readonly Guid Active = new Guid("6aa25248-10b2-4752-95d4-8fc0c167bd81".ToUpper());
            public static readonly Guid Lost = new Guid("717eeed8-074b-47bf-a998-566a4b5899d0".ToUpper());
            public static readonly Guid New = new Guid("b81c8e99-095d-4127-8f5c-4181b5393372".ToUpper());
            public static readonly Guid Retention = new Guid("e6385ae4-53ae-4226-87fd-b4802096f8a0".ToUpper());
            public static readonly Guid Notice = new Guid("64b7fbee-fa01-4bfe-a4a5-d12d42b2a6f5".ToUpper());
        }

        public static class ActivityTypeIds
        {
            public static readonly Guid Email = new Guid("e2831dec-cfc0-df11-b00f-001d60e938c6".ToUpper());
        }

        public static class ActivityCategoryIds
        {
            public static readonly Guid Email = new Guid("8038a396-7825-e011-8165-00155d043204".ToUpper());
        }

        public static class SysEntitySchemaIds
        {
            public static readonly Guid Contact = new Guid("16be3651-8fe2-4159-8dd0-a803d4683dd3".ToUpper());
            public static readonly Guid Account  = new Guid("25d7c1ab-1de0-4501-b402-02e0e5a72d6e".ToUpper());
            public static readonly Guid Contract = new Guid("2a051e99-9afd-400d-8de0-c4cea27e4d8a".ToUpper());
            public static readonly Guid UpcomingEvent = new Guid("4b77a8c4-6189-4496-87d6-4e616745e83c".ToUpper());
        }

        public static class PeriodicityContractsIds
        {
            public static readonly Guid Monthly = new Guid("0dc6799e-9438-4b29-bb1e-7c89be1aa32e".ToUpper());
            public static readonly Guid Unique = new Guid("8c413aea-772c-4e32-8b38-0946f0200133".ToUpper());
            public static readonly Guid HalfYear = new Guid("a7bbff73-6e1f-4d37-b55c-884b9618bb4a".ToUpper());
            public static readonly Guid Annual = new Guid("b8cb3385-beb0-4b5d-a3d0-8e0ff44dea58".ToUpper());
            public static readonly Guid Bimonthly = new Guid("cdca09b6-9b4c-432b-a34b-9c8b8a744ee2".ToUpper());
            public static readonly Guid Quarterly = new Guid("dd3b6d10-253b-4a23-9ebc-a33ff6053a4d".ToUpper());
        }

        public static class PaymentPeriodTypesIds
        {
            public static readonly Guid Start = new Guid("cda965c2-8840-47ef-a164-b2ca9e5258c7".ToUpper());
            public static readonly Guid Normal = new Guid("b7a5c6e1-6799-45f7-bc2f-2323e425b710".ToUpper());
        }

        public static class MonthIds
        {
            public static readonly Guid January = new Guid("c801ef03-65f4-4869-85dc-35628990b708".ToUpper());
            public static readonly Guid February = new Guid("5231e0a0-7dc4-4de3-b932-92e0a15452ef".ToUpper());
            public static readonly Guid March = new Guid("6d1b08a8-f181-4377-9e96-0e04ea05222c".ToUpper());
            public static readonly Guid April = new Guid("3ee22615-9295-4a5f-970d-87c81458764d".ToUpper());
            public static readonly Guid May = new Guid("2c9c0cb5-684b-471b-bd29-a9f06f950822".ToUpper());
            public static readonly Guid June = new Guid("73744929-660f-4179-b86d-6ec1b559ac3f".ToUpper());
            public static readonly Guid July = new Guid("d25f12d8-a496-4ed3-bbcd-21745ff50857".ToUpper());
            public static readonly Guid August = new Guid("d39f33e8-3379-4bfa-b9b9-b4828154d292".ToUpper());
            public static readonly Guid September = new Guid("342fb20c-2cdf-4fbb-af06-7176074f43c2".ToUpper());
            public static readonly Guid October = new Guid("6ce08acb-0e5d-4e7b-ad19-ba10c65c0198".ToUpper());
            public static readonly Guid November = new Guid("39c1485c-ed7a-4ed9-ac2d-7070519c71ca".ToUpper());
            public static readonly Guid December = new Guid("260903ce-7971-405f-815d-20eff8502a3c".ToUpper());
        }

        public static class CashFlowColumnIds
        {
            public static readonly Guid PlanPremium = new Guid("26a2ad83-5910-44c7-9676-7fc87e63de16".ToUpper());
            public static readonly Guid PlanComission = new Guid("9c105a49-7f9d-4cee-a30b-613a95100cf0".ToUpper());
            public static readonly Guid FactPremium = new Guid("aa7938ca-021b-4ac6-b65c-dca5d9104283".ToUpper());
            public static readonly Guid FactComission = new Guid("6e7c9585-2925-4fe1-9947-4021dcb8b2f4".ToUpper());
        }

        public static class CommissioningTypeIds
        {
            public static readonly Guid COU = new Guid("430e1ee6-8ed6-4756-bde1-8269b27e8558".ToUpper());
            public static readonly Guid ACQ = new Guid("6b87328b-acd5-428c-a6d0-e8bbc6af5db6".ToUpper());
        }

        public static class MeetingStatusIds
        {
            public static readonly Guid OnGo = new Guid("0f4afa78-6597-496f-a19b-27d21486e8bc".ToUpper());
            public static readonly Guid Closed = new Guid("1b64746b-0a09-4451-8b9d-175e39e52f18".ToUpper());
            public static readonly Guid Prepared = new Guid("4f3b9e24-2e87-43da-b96f-4b9f16cc0d9c".ToUpper());
            public static readonly Guid Planned = new Guid("c15a5c65-5305-4c4b-99f4-2c88df42379f".ToUpper());
        }

        public static class MeetingQestionStatusIds
        {
            public static readonly Guid NotProcessed = new Guid("5016e4e2-c914-4a80-96e2-5b097a1763b8".ToUpper());
            public static readonly Guid Processed = new Guid("795d738d-c527-4c9b-9b7c-8f3f3097d286".ToUpper());
        }

        public static class AccountTypeIds
        {
            public static readonly Guid Client = new Guid("ba194d32-4655-497c-8e85-8548a628f202".ToUpper());
        }
        
        public static class FamilyMemberTypeIds
        {
            public static readonly Guid Son = new Guid("13b400c8-65df-4ceb-838c-25c252161ed2".ToUpper());
            public static readonly Guid Daughter = new Guid("c1023da3-f8f7-4b50-88d4-c959d9c8f566".ToUpper());
        }

        public static class RemindingMessageMasks
        {
            public static readonly string ContractStatusChangedPopupMessage = "Contract status changed";
            public static readonly string ContractStatusNoticeMessageMask = "Contract {0} moved to status `Notice`";
            public static readonly string UpcomingEventFutureMessageMask = "In {0}, the {1} of {2}";
            public static readonly string UpcomingEventPastMessageMask = "{0} ago was the {1} of {2}";
            public static readonly string UpcomingEventPresentMessageMask = "Today is the {0} of {1}";
        }

        public static class OpportunityStageIds
        {
            public static readonly Guid ProposalIndividualPrice = new Guid("4d09f29c-0075-4b6f-8343-57f954d70a73".ToUpper());
            public static readonly Guid ProposalSpecialMaterials = new Guid("2953502b-a936-4505-bddc-cc05f0d47215".ToUpper());
            public static readonly Guid ProposalFormingSalesTeam = new Guid("7bd59cc0-60b7-4bd4-b8bb-7d3d66fae332".ToUpper());
            public static readonly Guid Qualification = new Guid("a708e319-0e38-4a41-88d1-c42beffc63b4".ToUpper());
            public static readonly Guid NeedsAnalysis = new Guid("4dee9f9c-ae6d-4b46-95b6-950e16bae763".ToUpper());
            public static readonly Guid OrderIssue = new Guid("55a6cf35-5b7e-4e6c-84ea-45768a6a1277".ToUpper());
            public static readonly Guid ProposalDraft = new Guid("cb3941a6-7db0-415c-806b-5c44440b6a62".ToUpper());
            public static readonly Guid InvoiceIssue = new Guid("1508ee77-0add-4887-8d66-d82315b27003".ToUpper());
        }

        public static class OpportunityInternalHelpIds
        {
            public static readonly Guid IndividualPrice = new Guid("20290e0c-da45-4563-8792-58237e19a18e".ToUpper());
            public static readonly Guid SpecialMaterials = new Guid("babf881f-8243-4272-b1dc-848d31b7e034".ToUpper());
            public static readonly Guid FormingSalesTeam = new Guid("c732a8bf-a533-441c-a233-1b1883be187d".ToUpper());
        }

        public static class OpportunityStageTitles
        {
            public static readonly string IndividualPrice = "Hold a discussion on the topic Individual price";
            public static readonly string SpecialMaterials = "Hold a discussion on the topic special materials";
            public static readonly string FormingSalesTeam = "Hold a discussion on the topic special materials forming sales team";
        }

        public static class OpportunityClientTypeIds
        {
            public static readonly Guid Existing = new Guid("04a0fa85-dd79-4b93-b045-7212342013c0".ToUpper());
            public static readonly Guid New = new Guid("87fb3ef0-7a33-4759-8f4e-688597701c7a".ToUpper());
            public static readonly Guid Lost = new Guid("f0f29243-f11f-4048-a87f-0ef9df81eaa2".ToUpper());
        }

        public static class OpportunitySourceIds
        {
            public static readonly Guid Lead = new Guid("7994cc41-a779-4c3a-967c-76e92fa5a473".ToUpper());
            public static readonly Guid New = new Guid("f9085508-ffae-4bf1-9aaa-31974cf8eb3b".ToUpper());
            public static readonly Guid CallQuerry = new Guid("e8783281-54f0-489d-887a-e13a49cd8e14".ToUpper());
        }

        public static class SalesChannelIds
        {
            public static readonly Guid Direct = new Guid("3362cd84-6593-4adf-8dd6-06fdf7a6e54b".ToUpper());
            public static readonly Guid CrossSale = new Guid("7223cee4-a8cf-4454-8360-4fe44fff432e".ToUpper());
            public static readonly Guid UpSale = new Guid("8aea15fc-e236-4280-befc-116065a09a20".ToUpper());
            public static readonly Guid SogcAccount = new Guid("3da36d04-535f-48a1-85c9-4d87f26790a9".ToUpper());
            public static readonly Guid Family = new Guid("caee52fd-595a-4625-85af-7c3ac81f5fc6".ToUpper());
        }

        public static class OpportunityDelayedStatusIds
        {
            public static readonly Guid Qualification = new Guid("4c16f735-0d7b-444e-b96b-d32805a37f23".ToUpper());
        }
    }
}