[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "Events",
			"settingsType": "RecordPage",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionEvents_caption": "Feed",
				"primaryColumnSetEvents_caption": "General information",
				"Financial_indicatorsEvents_caption": "Financial indicators",
				"Attachments_and_NotesEvents_caption": " Attachments and Notes"
			},
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionEvents_caption",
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
			"entitySchemaName": "Events",
			"caption": "primaryColumnSetEvents_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "cb5a40fc-33c4-4dd3-9fc4-6307db6716e2",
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
		"name": "58638658-6d54-4eb6-81f1-1221660d9e1d",
		"values": {
			"row": 1,
			"content": "Type",
			"columnName": "Type",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "d61f9270-42c3-4c3d-938b-0ad8e4cf7d80",
		"values": {
			"row": 2,
			"content": "Status",
			"columnName": "Status",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "e5ec71c6-819c-4539-97ec-54cd521a49f9",
		"values": {
			"row": 3,
			"content": "Owner",
			"columnName": "Owner",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "fe08e57a-5090-4242-9187-58c51bc89d6a",
		"values": {
			"row": 4,
			"content": "Start Date",
			"columnName": "StartDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "cf2b139a-adb5-4304-a356-55dc57db0862",
		"values": {
			"row": 5,
			"content": "Goal",
			"columnName": "Goal",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "cdc79eaa-0e36-4081-b520-769a2c1ac489",
		"values": {
			"row": 6,
			"content": "Industry",
			"columnName": "Industry",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "e9ebeb62-67f6-42b5-9a4d-723d2acbf96f",
		"values": {
			"row": 7,
			"content": "End Date",
			"columnName": "EndDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "fb11d174-87f0-4306-bf9a-495a08114f24",
		"values": {
			"row": 8,
			"content": "Territory",
			"columnName": "Territory",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "87bdabe7-8a87-4ee7-934f-52ef269b5498",
		"values": {
			"row": 9,
			"content": "Actual response",
			"columnName": "ActualResponse",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 9
	},
	{
		"operation": "insert",
		"name": "Financial_indicators",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "Events",
			"caption": "Financial_indicatorsEvents_caption",
			"position": 1,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "05a6ecea-7832-4e11-9c5d-74ef0442f014",
		"values": {
			"row": 0,
			"content": "Expected budget, base currency",
			"columnName": "BaseCur",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "Financial_indicators",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "eac44151-2bd4-481c-a4af-cf238d733419",
		"values": {
			"row": 1,
			"content": "Actual cost, base currency",
			"columnName": "ActualCost",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "Financial_indicators",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "22d189da-6dee-468c-b36f-38c9f730fe9e",
		"values": {
			"row": 2,
			"content": " Expected revenue, base currency",
			"columnName": "ExbaseCur",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "Financial_indicators",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "2a41d541-50c2-498f-818a-a5d42f137724",
		"values": {
			"row": 3,
			"content": "Actual revenue, base currency",
			"columnName": "ActBaseCurr",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "Financial_indicators",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "Attachments_and_Notes",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "Events",
			"caption": "Attachments_and_NotesEvents_caption",
			"position": 2,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "60fb95b8-9560-4d82-9835-bdc00139987f",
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
	}
]