[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "AccountOrganizationChart",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionAccountOrganizationChart_caption": "Feed",
				"primaryColumnSetAccountOrganizationChart_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionAccountOrganizationChart_caption",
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
			"entitySchemaName": "AccountOrganizationChart",
			"caption": "primaryColumnSetAccountOrganizationChart_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "17b01eca-9d3f-47ca-8bac-97ece53991b9",
		"values": {
			"row": 0,
			"content": "Division",
			"columnName": "CustomDepartmentName",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 0
	}
]