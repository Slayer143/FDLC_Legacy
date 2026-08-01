define("FDLCConstants", [], function () {
	const clientType = {
		Private: "5e3c42f7-8630-4ce0-b58a-10eb351a4309",
		Entity: "61b5d46a-4019-456d-a67c-ff73ab94451b"
	};

	const clientStatus = {
		Onboarding: "5eff5ccc-e280-4bf1-9e45-e54bddb79377",
		Lost: "aff2144c-ff73-4388-9955-0ca885077e6d"
	};

	const orderStatus = {
		Shipped: "648a78b4-e930-443a-91c1-a6f89839b95e",
		Delivered: "89a229d4-9918-46aa-8920-247347a17e2e",
		Processing: "3694f526-8324-4db8-b55a-cc9e691d17e7"
	};

	const proposalStatus = {
		Lost: "480e4711-821e-47ff-87d0-c799074a6c3b",
		Win: "a3a962ea-1388-4de3-83a0-3824eefffcb8",
		Ready: "4c257ee3-7fde-459c-b587-e5a7d8188806",
		InvoiseIssue: "3a815d18-909a-40f8-8e1f-e75251ab63aa",
		ContractIssue: "e1666dde-cf82-41bd-a0f6-ed24e370d92e",
		OrderIssue: "3385fb4e-2d8f-47af-9312-3403a089a596",
		ProposalPreparation: "fa7a037f-d5db-4169-8222-35867036429c"
	};

	const marketingActivitiesType = {
		OneTime: "36e95a20-2b89-4665-ad08-1a673ca6e61b",
		Campaign: "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2"
	};

	const leadActionPlanStage = {
		Time: "2e3fc980-b536-4248-8812-bf8c51bdb17f",
		Authority: "34416177-60cd-4aa4-b4f8-f7c2781574b5",
		Needs: "3546492c-c45b-48d0-930e-64c3c7cdcb0a",
		Goals: "3877b0b1-efdb-4391-8f0f-df20bf967862",
		Challenges: "46f640a7-5536-4a34-bc69-56a243c1c9f3",
		NegativeConsPositiveImplications: "7182fe45-ec4f-4380-9d9e-37c764ec4c1c",
		Plans: "95c8ed77-400a-41e1-bbdb-de5ff06e015c",
		Budget: "f477fb94-6137-477e-8f4c-3c7b027b0e8e"
	};

	const typeLeadActionPlan = {
		ANUM: "375ad313-62bf-477f-affc-b94107f802c4",
		GPCTBA: "a71ecdde-03de-4b32-83b8-e2f0aaeddeab",
		BANT: "bbca1eae-29f7-47aa-9046-7f5893bf5f40"
	};

	const contactType = {
		Supplier: "ac278ef3-e63f-48d9-ba34-7c52e92fecfe",
		ContactPerson: "806732ee-f36b-1410-a883-16d83cab0980",
		Customer: "00783ef6-f36b-1410-a883-16d83cab0980",
		Employee: "60733efc-f36b-1410-a883-16d83cab0980"
	};	
	const contractStatus = {
		SentToCompany: "28aec4e1-bd21-4266-b7ed-04795c41ccf1",
		ReceivedFromCompany: "5d097120-d13f-4d5a-96d9-7383bedb245c",
		Active: "6aa25248-10b2-4752-95d4-8fc0c167bd81",
		Lost: "717eeed8-074b-47bf-a998-566a4b5899d0",
		New: "b81c8e99-095d-4127-8f5c-4181b5393372",
		Retention: "e6385ae4-53ae-4226-87fd-b4802096f8a0",
		Notice: "64b7fbee-fa01-4bfe-a4a5-d12d42b2a6f5"
	} 
	const relativeType = {
		Mather:	"9370f564-fe86-489b-a32a-2cc80dc0dbe4",
		Father:	"e217be06-c5a4-47cc-9dfd-b8925992d760",
		Partner: "1fe5656b-e28c-4ab5-9916-d17e7b4fb744"
	};
	const sysRole = {
		SystemAdministrators: "83a43ebc-f36b-1410-298d-001e8c82bcad"
	};
	const activityCategory = {
		Email: "8038a396-7825-e011-8165-00155d043204"
	};
	const activityType = {
		Email: "e2831dec-cfc0-df11-b00f-001d60e938c6",
		Call: "e1831dec-cfc0-df11-b00f-001d60e938c6"
	};
	const feed = {
		Complaints: "441f96fb-e3fa-4a30-858c-35b90c4597af",
		Contacts: "e9099ddc-d618-476e-b864-58e95f8a4ba7",
		Clients: "7a77b420-3dce-4841-a29f-8df2e7cf7707",
		Contracts: "775387b4-623c-405f-affd-976e3a205a8d",
		Accounts: "b2bc6841-83e3-44ab-9d8b-e1ed73a3905b",
		OpportunitiesAndLeads: "22c12afc-f4f5-40fb-a2be-86acda27c4db",
		SocialFeed: "dd74c060-eb4b-4f15-b381-db91ca5ac483"
	};
	const commissioningType = {
		COU: "430e1ee6-8ed6-4756-bde1-8269b27e8558",
		ACQ: "6b87328b-acd5-428c-a6d0-e8bbc6af5db6"
	};

	const communicationType = {
		HomePhone:		"0da6a26b-d7bc-df11-b00f-001d60e938c6",
		BusinessPhone:	"3dddb3cc-53ee-49c4-a71f-e9e257f59e49",
		MobilePhone:	"d4a2dc80-30ca-df11-9b2a-001d60e938c6",
		Skype:			"09e4bda6-cfcb-df11-9b2a-001d60e938c6",
		Email:			"ee1c85c3-cfcb-df11-9b2a-001d60e938c6",
		AlternatePhone:	"2b387201-67cc-df11-9b2a-001d60e938c6",
		PrimaryPhone:	"6a3fb10c-67cc-df11-9b2a-001d60e938c6",
		Fax:			"9a7ab41b-67cc-df11-9b2a-001d60e938c6",
		Web:			"6a8ba927-67cc-df11-9b2a-001d60e938c6",
		Facebook:		"2795dd03-bacf-e011-92c3-00155d04c01d",
		LinkedIn:		"ea0f3b0a-bacf-e011-92c3-00155d04c01d",
		Twitter:		"e7139487-bad3-e011-92c3-00155d04c01d",
		ExtensionPhone:	"e9d91e45-8d92-4e38-95a0-ef8aa28c9e7a",
		OtherPhone:		"21c0d693-9a52-43fa-b7f1-c6d8b53975d4",
		Google:			"efe5d7a2-5f38-e111-851e-00155d04c01d"
	};

	const folderType = {
		Dynamic: "65ca0946-0084-4874-b117-c13199af3b95"
	}

	const anniversaryType = {
		Birthday: "173d56d2-fdca-df11-9b2a-001d60e938c6",
		CompanyFoundationDay: "294463e7-fdca-df11-9b2a-001d60e938c6",
		FamilyMembersBirthday: "2fc08af6-754f-4d41-b0cd-8713d399261e",
	}

	const opportunityStages = {
		ProposalIndividualPrice: "4d09f29c-0075-4b6f-8343-57f954d70a73",
		ProposalSpecialMaterials: "2953502b-a936-4505-bddc-cc05f0d47215",
		ProposalFormingSalesTeam: "7bd59cc0-60b7-4bd4-b8bb-7d3d66fae332",
		ClosedDelayed: "bbacfe2e-0ff4-4a2e-8c01-be0c12c603e7"
	}

	const contractSector = {
		MachineryInsurance: "8261ef60-a1a5-4bad-a5a2-118b239c09ed"
	}

	const deliveryStatus = {
		Delivered: "a0045407-9d53-4b31-aa2e-8fa22c04e90a",
		NotDelivered: "8a7bb965-0500-4fb8-9ad9-73ae4b12502c"
	}

	const giftPresentingStatus = {
		Congratulated: "c77165a8-6f44-4b59-8cb6-519e429b1f1f",
		NotCongratulated: "11c6271e-dc5f-415f-b7a0-f86166cd96f2"
	}

	const typeCongratulations = {
		Delivery: "eef7df7a-5122-4949-be4d-6b3e38c07d7f",
		Mailing: "68cd5cf1-0414-416b-af36-d832c86769f4",
		Personally: "46ac1174-e7ac-4c42-964b-e6631adbe284"
    }

	return {
		ContactType: contactType,
		RelativeType: relativeType,
		SysRole: sysRole,
		ActivityCategory: activityCategory,
		ActivityType: activityType,
		ContractStatus: contractStatus,
		Feed: feed,
		CommissioningType: commissioningType,
		CommunicationType: communicationType,
		FolderType: folderType,
		AnniversaryType: anniversaryType,
		OpportunityStages: opportunityStages,
		ContractSector: contractSector,
		DeliveryStatus: deliveryStatus,
		GiftPresentingStatus: giftPresentingStatus,
		TypeCongratulations: typeCongratulations,
		TypeLeadActionPlan: typeLeadActionPlan,
		LeadActionPlanStage: leadActionPlanStage,
		MarketingActivitiesType : marketingActivitiesType,
		ProposalStatus: proposalStatus,
		OrderStatus: orderStatus,
		ClientStatus: clientStatus,
		ClientType: clientType
    }
});