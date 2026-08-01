[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "Contract",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionContract_caption": "Feed",
				"primaryColumnSetContract_caption": "General information",
				"ContractProductDetailV2StandardDetailContract_caption": "Products",
				"VisaDetailV2StandardDetailContract_caption": "Contract approvals",
				"StandardDetailContract_caption": "Attachments and notes",
				"EmbeddedDetailContract_caption": "Attachments and notes"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionContract_caption",
			"entitySchemaName": "SocialMessage",
			"showForVisibleModule": true,
			"filter": {
				"detailColumn": "EntityId",
				"masterColumn": "Id"
			},
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "ContractProductDetailV2StandardDetail",
		"values": {
			"caption": "ContractProductDetailV2StandardDetailContract_caption",
			"entitySchemaName": "OrderProduct",
			"filter": {
				"detailColumn": "Contract",
				"masterColumn": "Id"
			},
			"detailSchemaName": "ContractProductDetailV2",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "StandardDetail",
		"values": {
			"caption": "StandardDetailContract_caption",
			"entitySchemaName": "ContractFile",
			"filter": {
				"detailColumn": "Contract",
				"masterColumn": "Id"
			},
			"detailSchemaName": "",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "primaryColumnSet",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "Contract",
			"caption": "primaryColumnSetContract_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "8c150029-0ec0-4674-b054-eb5273e9a00e",
		"values": {
			"row": 0,
			"content": "Contract number",
			"columnName": "Name",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "8e36ee83-f74c-47c3-bb07-923b5ddaaf51",
		"values": {
			"row": 1,
			"content": " Internal ref №",
			"columnName": "InternalRef",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "dfc3c9cf-faf0-420e-8c67-7baa43ab7dc5",
		"values": {
			"row": 2,
			"content": "Agency",
			"columnName": "Agencydelete",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "af6e38b6-aac1-4070-961a-a1675566f4c1",
		"values": {
			"row": 3,
			"content": "Agency",
			"columnName": "Agency",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "980b78bb-c8d7-448c-9ba3-6835ad806a32",
		"values": {
			"row": 4,
			"content": "Annually terminable",
			"columnName": "AnnuallyTerminable",
			"dataValueType": 12,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "fb872835-8b9c-44db-80cd-55b6b49e446a",
		"values": {
			"row": 5,
			"content": "Broker",
			"columnName": "Broker",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "c86cb322-f65a-4766-8227-6a9633f54632",
		"values": {
			"row": 6,
			"content": "Broker",
			"columnName": "BrokerText",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "ae03049c-4963-4708-aae9-c4c624e739a5",
		"values": {
			"row": 7,
			"content": "Commissioned policy",
			"columnName": "CommissionedPolicy",
			"dataValueType": 12,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "e2d58d68-41a1-4302-837a-dd988b7b5efc",
		"values": {
			"row": 8,
			"content": "Commissioning type",
			"columnName": "CommissioningType",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "cdfca60b-286e-4fa8-836b-405388603f3b",
		"values": {
			"row": 9,
			"content": "Contact",
			"columnName": "Contact",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 9
	},
	{
		"operation": "insert",
		"name": "d8736642-b9ff-468b-9626-4871b104c42f",
		"values": {
			"row": 10,
			"content": "Contributor",
			"columnName": "Contributor",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 10
	},
	{
		"operation": "insert",
		"name": "9a59a985-66d8-4dd3-a470-86cdde0209f8",
		"values": {
			"row": 11,
			"content": "Convetion type",
			"columnName": "ConvetionType",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 11
	},
	{
		"operation": "insert",
		"name": "b2bbb9fc-db64-4d94-8484-487604c64332",
		"values": {
			"row": 12,
			"content": "Created by",
			"columnName": "CreatedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 12
	},
	{
		"operation": "insert",
		"name": "0fe0491e-159d-4252-a12e-c23542d1c048",
		"values": {
			"row": 13,
			"content": "Created on",
			"columnName": "CreatedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 13
	},
	{
		"operation": "insert",
		"name": "50ebe62f-048c-44a0-980a-7c9d3b856778",
		"values": {
			"row": 14,
			"content": "End Date",
			"columnName": "EndDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 14
	},
	{
		"operation": "insert",
		"name": "51744cc9-98aa-4e3b-a181-e7a8d2471c43",
		"values": {
			"row": 15,
			"content": "Id",
			"columnName": "Id",
			"dataValueType": 0,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 15
	},
	{
		"operation": "insert",
		"name": "5a4addb5-acae-45ba-a5fb-728af20b9de2",
		"values": {
			"row": 16,
			"content": "Initial Date",
			"columnName": "InitialDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 16
	},
	{
		"operation": "insert",
		"name": "75009102-69c7-4ba8-89af-f1b205e86b63",
		"values": {
			"row": 17,
			"content": "Insurance company",
			"columnName": "InsuranceCompanyStatus",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 17
	},
	{
		"operation": "insert",
		"name": "8c832cb9-ec17-4ae8-80d1-9c714c385553",
		"values": {
			"row": 18,
			"content": "Managed by FDL",
			"columnName": "ManagedFDL",
			"dataValueType": 12,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 18
	},
	{
		"operation": "insert",
		"name": "86bc2e3c-5d49-44f2-9069-870c1fa05ab7",
		"values": {
			"row": 19,
			"content": "Modified by",
			"columnName": "ModifiedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 19
	},
	{
		"operation": "insert",
		"name": "109c675c-85fb-488d-9f0c-444ffa8bb74e",
		"values": {
			"row": 20,
			"content": "Modified on",
			"columnName": "ModifiedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 20
	},
	{
		"operation": "insert",
		"name": "facc2969-5468-4878-a3a3-3bae75983c95",
		"values": {
			"row": 21,
			"content": "Network",
			"columnName": "NetworkText",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 21
	},
	{
		"operation": "insert",
		"name": "4b76c825-c289-4072-8c00-047f5dab9fec",
		"values": {
			"row": 22,
			"content": "Main Notes",
			"columnName": "Notes",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 22
	},
	{
		"operation": "insert",
		"name": "e3e90734-93ab-4527-a68b-e91a90f187f7",
		"values": {
			"row": 23,
			"content": "Owner",
			"columnName": "Owner",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 23
	},
	{
		"operation": "insert",
		"name": "4388d6f8-fe17-4be3-9be6-42417d92ea8d",
		"values": {
			"row": 24,
			"content": "Payment model",
			"columnName": "PaymentModel",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 24
	},
	{
		"operation": "insert",
		"name": "2bfa1ae1-b4b6-428b-ab1d-b2d5e9e43a71",
		"values": {
			"row": 25,
			"content": "Periodicity ",
			"columnName": "Periodicity",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 25
	},
	{
		"operation": "insert",
		"name": "842fe4e4-fc57-4cd2-9cc9-f41702314c44",
		"values": {
			"row": 26,
			"content": "Policy status",
			"columnName": "PolicyStatus",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 26
	},
	{
		"operation": "insert",
		"name": "2e4c7f38-e7f5-4d06-9a3d-523be06af7ab",
		"values": {
			"row": 27,
			"content": "Premium",
			"columnName": "Premium",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 27
	},
	{
		"operation": "insert",
		"name": "760ef73d-f524-4dcf-b723-8d2765a43a37",
		"values": {
			"row": 28,
			"content": "Sector",
			"columnName": "Sector",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 28
	},
	{
		"operation": "insert",
		"name": "aca8695c-6c96-489e-8373-97dd951691de",
		"values": {
			"row": 29,
			"content": "Segment",
			"columnName": "Segment",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 29
	},
	{
		"operation": "insert",
		"name": "90f47f91-d381-49ba-9c7e-072b5f58c3e0",
		"values": {
			"row": 30,
			"content": "Signature Date",
			"columnName": "SignatureDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 30
	},
	{
		"operation": "insert",
		"name": "82926d37-e196-49fd-b61e-ab2cb231f27c",
		"values": {
			"row": 31,
			"content": "Start Date",
			"columnName": "StartDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 31
	},
	{
		"operation": "insert",
		"name": "a7f592e4-be34-46c9-9aba-6979bcc96c1a",
		"values": {
			"row": 32,
			"content": "Status",
			"columnName": "Status",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 32
	},
	{
		"operation": "insert",
		"name": "970a98ee-f494-4f1d-a12e-c36d231a2a61",
		"values": {
			"row": 33,
			"content": "Tacit renewal",
			"columnName": "TacRen",
			"dataValueType": 12,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 33
	},
	{
		"operation": "insert",
		"name": "EmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Contract",
				"masterColumn": "Id"
			},
			"detailSchemaName": "",
			"entitySchemaName": "ContractFile",
			"caption": "EmbeddedDetailContract_caption",
			"detailType": "File",
			"generator": {
				"xclass": "Terrasoft.FileAndLinksEmbeddedDetailGenerator"
			},
			"displaySeparator": false,
			"businessRules": [],
			"maxRows": 3,
			"position": 1,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "dc3c8def-b415-472d-97d8-00542b8efe43",
		"values": {
			"row": 0,
			"content": "Data",
			"columnName": "Data",
			"dataValueType": 13,
			"displayColumn": "Name",
			"label": "MobileConstantsFileLabel",
			"placeHolder": "MobileConstantsFileLabel",
			"operation": "insert"
		},
		"parentName": "EmbeddedDetail",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "b6e8f379-8347-4572-a5f7-d898d2d87a6f",
		"values": {
			"row": 1,
			"content": "Type",
			"columnName": "Type",
			"dataValueType": 10,
			"hidden": true,
			"operation": "insert"
		},
		"parentName": "EmbeddedDetail",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "f0131aaf-f35b-4f23-a625-da687dcc4b64",
		"values": {
			"row": 2,
			"content": "Name",
			"columnName": "Name",
			"dataValueType": 1,
			"label": "MobileConstantsLinkLabel",
			"placeHolder": "MobileConstantsLinkLabel",
			"viewType": "url",
			"operation": "insert"
		},
		"parentName": "EmbeddedDetail",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "ContractFileFileAndLinksEditPageVisibilityRule",
		"values": {
			"ruleType": "Terrasoft.FileAndLinksBusinessRule",
			"operation": "insert"
		},
		"parentName": "EmbeddedDetail",
		"propertyName": "businessRules",
		"index": 0
	}
]