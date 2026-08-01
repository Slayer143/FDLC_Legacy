[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "AccountAnniversary",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionAccountAnniversary_caption": "Feed",
				"primaryColumnSetAccountAnniversary_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionAccountAnniversary_caption",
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
			"entitySchemaName": "AccountAnniversary",
			"caption": "primaryColumnSetAccountAnniversary_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "26273396-dda0-4465-a217-60138d6d76a3",
		"values": {
			"row": 0,
			"content": "Date",
			"columnName": "Date",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "404fea79-e60b-4d58-b173-ce81b2525863",
		"values": {
			"row": 1,
			"content": "Type",
			"columnName": "AnniversaryType",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	}
]