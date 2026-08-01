[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "BulkEmailSubscription",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionBulkEmailSubscription_caption": "Feed",
				"primaryColumnSetBulkEmailSubscription_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionBulkEmailSubscription_caption",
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
			"entitySchemaName": "BulkEmailSubscription",
			"caption": "primaryColumnSetBulkEmailSubscription_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "3cc8faaf-3970-4a53-be8c-192f724c88ac",
		"values": {
			"row": 0,
			"content": "Contact",
			"columnName": "Contact",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "78b2bb7b-4751-4509-879f-a46561192fb4",
		"values": {
			"row": 1,
			"content": "Bulk email type",
			"columnName": "BulkEmailType",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "e8fa4c6f-6783-4f92-b9af-0cdcd3d704cb",
		"values": {
			"row": 2,
			"content": "Subscription status",
			"columnName": "BulkEmailSubsStatus",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	}
]