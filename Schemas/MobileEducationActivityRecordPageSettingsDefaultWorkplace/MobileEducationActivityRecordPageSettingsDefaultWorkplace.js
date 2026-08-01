[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "EducationActivity",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionEducationActivity_caption": "Feed",
				"primaryColumnSetEducationActivity_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionEducationActivity_caption",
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
			"entitySchemaName": "EducationActivity",
			"caption": "primaryColumnSetEducationActivity_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "cb9d4f5f-2120-4b43-93bc-78c91cda037b",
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
		"name": "45ddf653-582d-4b98-8692-969efaf23ca9",
		"values": {
			"row": 1,
			"content": "Type",
			"columnName": "EducationActivityType",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "ba91e0db-b61a-4c35-bb7e-ad137a6b2c5c",
		"values": {
			"row": 2,
			"content": "Contact",
			"columnName": "Contact",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "b3c9e233-966e-4fe3-a2ce-3c8896fb43bd",
		"values": {
			"row": 3,
			"content": "Event date",
			"columnName": "Date",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "e5336df8-f7e1-495e-844c-7d58647aed16",
		"values": {
			"row": 4,
			"content": "Status",
			"columnName": "StatusOfActivity",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "ba7bf909-c9ed-4866-a29c-538c6d42cee5",
		"values": {
			"row": 5,
			"content": "Payment method",
			"columnName": "PaymentMethod",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	}
]