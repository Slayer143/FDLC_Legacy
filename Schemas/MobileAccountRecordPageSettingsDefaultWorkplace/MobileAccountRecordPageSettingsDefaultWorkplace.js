[
	{
		"operation": "merge",
		"name": "settings",
		"values": {
			"localizableStrings": {
				"primaryColumnSetAccount_caption": "Account info",
				"ActivityDetailV2StandartDetailAccount_caption": "Activities",
				"AccountCommunicationDetailEmbeddedDetailAccount_caption": "Account communication options",
				"AccountAddressDetailV2EmbeddedDetailAccount_caption": "Account addresses",
				"AccountAnniversaryDetailV2EmbeddedDetailAccount_caption": "Noteworthy events of account",
				"AccountContactsDetailV2StandartDetailAccount_caption": "Contacts",
				"SocialMessageDetailCaptionContact_caption": "Feed",
				"AccountBillingInfoDetailV2StandardDetailAccount_caption": "Banking details",
				"AccountAnniversaryDetailV2StandardDetailAccount_caption": "Noteworthy events of account",
				"ConfItemInAccountDetailStandardDetailAccount_caption": "Configuration items (by column Account)",
				"AccountAssetsDetailStandardDetailAccount_caption": "Account Assets",
				"AccountContactsDetailV2StandardDetailAccount_caption": "Contacts",
				"AccountOrganizationChartDetailV2StandardDetailAccount_caption": "Organizational structure",
				"AccountBillingInfoDetailV2EmbeddedDetailAccount_caption": "Banking details",
				"ConfItemInAccountDetailEmbeddedDetailAccount_caption": "Configuration items (by column Account)",
				"AccountAssetsDetailEmbeddedDetailAccount_caption": "Account Assets",
				"StandardDetailAccount_caption": "Account history",
				"EmbeddedDetailAccount_caption": "Account history",
				"FileDetailV2StandardDetailAccount_caption": "Account attachments",
				"FileDetailV2EmbeddedDetailAccount_caption": "Account attachments"
			}
		}
	},
	{
		"operation": "insert",
		"name": "AccountBillingInfoDetailV2EmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountBillingInfoDetailV2",
			"entitySchemaName": "AccountBillingInfo",
			"caption": "AccountBillingInfoDetailV2EmbeddedDetailAccount_caption",
			"position": 4,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "45b15e8e-772a-4cde-9a6a-db45d9a7e4a5",
		"values": {
			"row": 0,
			"content": "Name",
			"columnName": "Name",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "892df6fa-35da-4aae-ae1e-f744035d2cb4",
		"values": {
			"row": 1,
			"content": "Account",
			"columnName": "Account",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "567c9301-e49a-4ee5-ad24-6b49bda5b23d",
		"values": {
			"row": 2,
			"content": "Manager",
			"columnName": "AccountManager",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "517f7992-4fba-4c13-b10e-4095d8a0fa1f",
		"values": {
			"row": 3,
			"content": "Chief accountant",
			"columnName": "ChiefAccountant",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "92599240-71a9-431e-bc38-ecdd5e8bd782",
		"values": {
			"row": 4,
			"content": "Country",
			"columnName": "Country",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "3e0e8ad1-fb54-4b4f-bf25-2bae7d7973aa",
		"values": {
			"row": 5,
			"content": "Legal entity",
			"columnName": "LegalUnit",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "20f61a8b-5e98-4067-a04f-e7378251af10",
		"values": {
			"row": 6,
			"content": "Description",
			"columnName": "Description",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "279e23c8-3088-4af7-91dc-c86e0ba4c319",
		"values": {
			"row": 7,
			"content": "Banking details",
			"columnName": "BillingInfo",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountBillingInfoDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "ConfItemInAccountDetailEmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "ConfItemInAccountDetail",
			"entitySchemaName": "ConfItemUser",
			"caption": "ConfItemInAccountDetailEmbeddedDetailAccount_caption",
			"position": 5,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "AccountAssetsDetailEmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountAssetsDetail",
			"entitySchemaName": "AccountAssets",
			"caption": "AccountAssetsDetailEmbeddedDetailAccount_caption",
			"position": 6,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "baa420f7-5daf-468a-aedc-aa776b664800",
		"values": {
			"row": 0,
			"content": "Asset Name",
			"columnName": "Name",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountAssetsDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "6c18fc7c-12a8-472c-a656-5b2d095e447b",
		"values": {
			"row": 1,
			"content": "Account",
			"columnName": "Account",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "AccountAssetsDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "8b55f511-d256-4fd5-9075-c214c183d53c",
		"values": {
			"row": 2,
			"content": "Asset Comments",
			"columnName": "AssetComments",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountAssetsDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "33eb6570-8992-46d1-b753-ccad472739b0",
		"values": {
			"row": 3,
			"content": "Asset Description",
			"columnName": "AssetDescription",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "AccountAssetsDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "EmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "",
			"entitySchemaName": "VwAccountModuleHistory",
			"caption": "EmbeddedDetailAccount_caption",
			"position": 7,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "FileDetailV2EmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "FileDetailV2",
			"entitySchemaName": "AccountFile",
			"caption": "FileDetailV2EmbeddedDetailAccount_caption",
			"detailType": "File",
			"generator": {
				"xclass": "Terrasoft.FileAndLinksEmbeddedDetailGenerator"
			},
			"displaySeparator": false,
			"businessRules": [],
			"maxRows": 3,
			"position": 8,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "ccd6b219-792b-46dc-bf70-ff9f3fed4f51",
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
		"parentName": "FileDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "a89cb715-3a9b-40b1-9710-78fb5abe88d6",
		"values": {
			"row": 1,
			"content": "Type",
			"columnName": "Type",
			"dataValueType": 10,
			"hidden": true,
			"operation": "insert"
		},
		"parentName": "FileDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "09a47308-8e0e-42fa-bcf0-533cdee8f72a",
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
		"parentName": "FileDetailV2EmbeddedDetail",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "AccountFileFileAndLinksEditPageVisibilityRule",
		"values": {
			"ruleType": "Terrasoft.FileAndLinksBusinessRule",
			"operation": "insert"
		},
		"parentName": "FileDetailV2EmbeddedDetail",
		"propertyName": "businessRules",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "AccountContactsDetailV2StandardDetail",
		"values": {
			"caption": "AccountContactsDetailV2StandardDetailAccount_caption",
			"entitySchemaName": "Contact",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountContactsDetailV2",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "AccountBillingInfoDetailV2StandardDetail",
		"values": {
			"caption": "AccountBillingInfoDetailV2StandardDetailAccount_caption",
			"entitySchemaName": "AccountBillingInfo",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountBillingInfoDetailV2",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "AccountAnniversaryDetailV2StandardDetail",
		"values": {
			"caption": "AccountAnniversaryDetailV2StandardDetailAccount_caption",
			"entitySchemaName": "AccountAnniversary",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountAnniversaryDetailV2",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "ConfItemInAccountDetailStandardDetail",
		"values": {
			"caption": "ConfItemInAccountDetailStandardDetailAccount_caption",
			"entitySchemaName": "ConfItemUser",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "ConfItemInAccountDetail",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "AccountAssetsDetailStandardDetail",
		"values": {
			"caption": "AccountAssetsDetailStandardDetailAccount_caption",
			"entitySchemaName": "AccountAssets",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountAssetsDetail",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "AccountOrganizationChartDetailV2StandardDetail",
		"values": {
			"caption": "AccountOrganizationChartDetailV2StandardDetailAccount_caption",
			"entitySchemaName": "AccountOrganizationChart",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "AccountOrganizationChartDetailV2",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "StandardDetail",
		"values": {
			"caption": "StandardDetailAccount_caption",
			"entitySchemaName": "VwAccountModuleHistory",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "FileDetailV2StandardDetail",
		"values": {
			"caption": "FileDetailV2StandardDetailAccount_caption",
			"entitySchemaName": "AccountFile",
			"filter": {
				"detailColumn": "Account",
				"masterColumn": "Id"
			},
			"detailSchemaName": "FileDetailV2",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 9
	},
	{
		"operation": "remove",
		"name": "AccountContactsDetailV2StandartDetail"
	}
]