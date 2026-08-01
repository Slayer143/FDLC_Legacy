[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "Client",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionClient_caption": "Feed",
				"primaryColumnSetClient_caption": "General information",
				"Schemaaab41c34DetailStandardDetailClient_caption": "Mandate Contracts",
				"Schema7782245cDetailStandardDetailClient_caption": "Contracts",
				"Schemaaab41c34DetailEmbeddedDetailClient_caption": "Mandate Contracts",
				"Schema7782245cDetailEmbeddedDetailClient_caption": "Contracts"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionClient_caption",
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
		"name": "Schemaaab41c34DetailStandardDetail",
		"values": {
			"caption": "Schemaaab41c34DetailStandardDetailClient_caption",
			"entitySchemaName": "MandateContract",
			"filter": {
				"detailColumn": "Client",
				"masterColumn": "Id"
			},
			"detailSchemaName": "Schemaaab41c34Detail",
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "Schema7782245cDetailStandardDetail",
		"values": {
			"caption": "Schema7782245cDetailStandardDetailClient_caption",
			"entitySchemaName": "Contract",
			"filter": {
				"detailColumn": "ClientActual",
				"masterColumn": "Id"
			},
			"detailSchemaName": "Schema7782245cDetail",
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
			"entitySchemaName": "Client",
			"caption": "primaryColumnSetClient_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "349dfc4f-cc22-4f4d-9041-d107c2635b78",
		"values": {
			"row": 0,
			"content": "Client Name",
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
		"name": "Schemaaab41c34DetailEmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "Client",
				"masterColumn": "Id"
			},
			"detailSchemaName": "Schemaaab41c34Detail",
			"entitySchemaName": "MandateContract",
			"caption": "Schemaaab41c34DetailEmbeddedDetailClient_caption",
			"position": 1,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "16f2f7eb-cc1f-4489-be41-a290419c6ace",
		"values": {
			"row": 0,
			"content": "Number",
			"columnName": "Number",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "Schemaaab41c34DetailEmbeddedDetail",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "Schema7782245cDetailEmbeddedDetail",
		"values": {
			"items": [],
			"rows": 1,
			"isDetail": true,
			"filter": {
				"detailColumn": "ClientActual",
				"masterColumn": "Id"
			},
			"detailSchemaName": "Schema7782245cDetail",
			"entitySchemaName": "Contract",
			"caption": "Schema7782245cDetailEmbeddedDetailClient_caption",
			"position": 2,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "7a768673-edf2-40a0-8a08-e319a08c9b29",
		"values": {
			"row": 0,
			"content": "Contract number",
			"columnName": "Name",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "Schema7782245cDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "14f4be65-b961-41ac-ab2b-07e221bc9973",
		"values": {
			"row": 1,
			"content": "Notes",
			"columnName": "NotesD",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "Schema7782245cDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "082e3508-7fdb-47e7-878a-a988258edbf3",
		"values": {
			"row": 2,
			"content": "Status",
			"columnName": "Status",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "Schema7782245cDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "26517323-a5fa-4ffb-9d36-08aebf3f6299",
		"values": {
			"row": 3,
			"content": "Start Date",
			"columnName": "StartDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "Schema7782245cDetailEmbeddedDetail",
		"propertyName": "items",
		"index": 3
	}
]