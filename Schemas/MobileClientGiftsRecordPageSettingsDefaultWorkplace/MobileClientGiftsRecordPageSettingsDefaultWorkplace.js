[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "ClientGifts",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionClientGifts_caption": "Feed",
				"primaryColumnSetClientGifts_caption": "General information",
				"Attachments_and_NotesClientGifts_caption": "Attachments and Notes",
				"Gift_informationClientGifts_caption": "Gift information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionClientGifts_caption",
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
		"name": "primaryColumnSet",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "ClientGifts",
			"caption": "primaryColumnSetClientGifts_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "1ac77e23-715a-4acb-ad56-63f96892f806",
		"values": {
			"row": 0,
			"content": "Name",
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
		"name": "1faacb60-6341-4337-aad2-20ab8f1b230a",
		"values": {
			"row": 1,
			"content": "To whom (Contacts)",
			"columnName": "ToWhomContacts",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "73d7583f-2034-4603-bb0f-b299deaf1cfd",
		"values": {
			"row": 2,
			"content": "To whom (Accounts)",
			"columnName": "ToWhomAccounts",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "4a85bfcc-c31c-4ce2-ae13-6119cdf9ffb8",
		"values": {
			"row": 3,
			"content": "To whom (Clients)",
			"columnName": "ToWhomClients",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "84d92d70-3a37-4e6d-b939-d811e4a1a59b",
		"values": {
			"row": 4,
			"content": "Planned date of receipt",
			"columnName": "PlannedDateOfReceipt",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "16021f30-e036-4cba-b6b2-6b55e526f326",
		"values": {
			"row": 5,
			"content": "Price",
			"columnName": "Price",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "0cc66adc-769e-4824-b8d1-79921b697990",
		"values": {
			"row": 6,
			"content": "Type Of Gift",
			"columnName": "TypeGift",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "1fed873e-eb8d-4bed-940e-ccbb4c36220e",
		"values": {
			"row": 7,
			"content": "Wish For Next Gift",
			"columnName": "WishGift",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "Attachments_and_Notes",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "ClientGifts",
			"caption": "Attachments_and_NotesClientGifts_caption",
			"position": 1,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "5317a7c2-ef8f-4209-b183-083cba4b3782",
		"values": {
			"row": 0,
			"content": "Notes",
			"columnName": "Notes",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "Attachments_and_Notes",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "Gift_information",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "ClientGifts",
			"caption": "Gift_informationClientGifts_caption",
			"position": 2,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "da195535-9288-4a3d-90fb-3d487d9badc5",
		"values": {
			"row": 0,
			"content": "Category",
			"columnName": "Category",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "Gift_information",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "ea88d9e6-5ba7-44e5-a9bf-997d80bf468b",
		"values": {
			"row": 1,
			"content": "Gift Description",
			"columnName": "GiftDescription",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "Gift_information",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "ef9a1d7c-21cf-46bb-b265-f988a85f36bb",
		"values": {
			"row": 2,
			"content": "Amount",
			"columnName": "Amount",
			"dataValueType": 4,
			"operation": "insert"
		},
		"parentName": "Gift_information",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "1cd81e98-5190-45e7-876b-c4859412c00a",
		"values": {
			"row": 3,
			"content": "Сost of production",
			"columnName": "CostOfProduction",
			"dataValueType": 4,
			"operation": "insert"
		},
		"parentName": "Gift_information",
		"propertyName": "items",
		"index": 3
	}
]