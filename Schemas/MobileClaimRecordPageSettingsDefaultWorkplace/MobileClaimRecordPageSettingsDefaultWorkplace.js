[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "Claim",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionClaim_caption": "Feed",
				"primaryColumnSetClaim_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionClaim_caption",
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
			"entitySchemaName": "Claim",
			"caption": "primaryColumnSetClaim_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "f0e69f64-8e2e-4cae-bca6-4da40f56b0e0",
		"values": {
			"row": 0,
			"content": "Number",
			"columnName": "Number",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "ec9d8d09-785f-4657-8ae4-708618b32c7d",
		"values": {
			"row": 1,
			"content": "Account",
			"columnName": "Account",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "4cf8cf7b-c419-4b5c-8137-3565c418ea99",
		"values": {
			"row": 2,
			"content": "Created by",
			"columnName": "CreatedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "fa33b27b-ff92-4072-895a-6875afc08847",
		"values": {
			"row": 3,
			"content": "Created on",
			"columnName": "CreatedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "8fed8a0e-9989-4f24-90e1-36cdbe7d421e",
		"values": {
			"row": 4,
			"content": "Date of happening",
			"columnName": "DateHappening",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "85846bae-9d5a-4123-a6bf-451f17db1e6c",
		"values": {
			"row": 5,
			"content": "Description",
			"columnName": "DescriptionSituation",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "1384fff5-a29d-4512-be14-ab784201363e",
		"values": {
			"row": 6,
			"content": "Description",
			"columnName": "DescriptionResolution",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "2dee6bab-51d6-4965-af33-ac71546e5d84",
		"values": {
			"row": 7,
			"content": "Id",
			"columnName": "Id",
			"dataValueType": 0,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "5ad53e82-6c6a-487f-9a9f-8ad49152966d",
		"values": {
			"row": 8,
			"content": "Modified by",
			"columnName": "ModifiedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "857c6c89-31c6-462d-91b9-d13510ad4b71",
		"values": {
			"row": 9,
			"content": "Modified on",
			"columnName": "ModifiedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 9
	},
	{
		"operation": "insert",
		"name": "1fefd613-bd3f-48c5-9b21-69637f16079a",
		"values": {
			"row": 10,
			"content": "Notes",
			"columnName": "Notes",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 10
	},
	{
		"operation": "insert",
		"name": "de5d53ab-2cf7-4673-b81b-07cd0c56d46b",
		"values": {
			"row": 11,
			"content": "Owner",
			"columnName": "Owner",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 11
	},
	{
		"operation": "insert",
		"name": "1654e4f4-ba36-4236-a087-87aeeb853933",
		"values": {
			"row": 12,
			"content": "Policy",
			"columnName": "Policy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 12
	},
	{
		"operation": "insert",
		"name": "9db126a3-2853-46c7-a15e-6afba6d6aa69",
		"values": {
			"row": 13,
			"content": "Status",
			"columnName": "Status",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 13
	},
	{
		"operation": "insert",
		"name": "9af4cc0d-c333-41ee-8605-19bd85a44580",
		"values": {
			"row": 14,
			"content": "Type of claim",
			"columnName": "TypeClaim",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 14
	}
]