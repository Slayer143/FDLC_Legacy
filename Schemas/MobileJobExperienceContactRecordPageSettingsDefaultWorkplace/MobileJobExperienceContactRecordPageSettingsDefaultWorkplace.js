[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "JobExperienceContact",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionJobExperienceContact_caption": "Feed",
				"primaryColumnSetJobExperienceContact_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionJobExperienceContact_caption",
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
			"entitySchemaName": "JobExperienceContact",
			"caption": "primaryColumnSetJobExperienceContact_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "3cd94477-516d-4417-a264-11391644e8ab",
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
		"name": "4fda9e25-16d7-4b53-afa1-458a18dff7ce",
		"values": {
			"row": 1,
			"content": "Job Title",
			"columnName": "JobTitle",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	}
]