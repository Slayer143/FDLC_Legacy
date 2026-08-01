[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "MandateContract",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionMandateContract_caption": "Feed",
				"primaryColumnSetMandateContract_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionMandateContract_caption",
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
			"entitySchemaName": "MandateContract",
			"caption": "primaryColumnSetMandateContract_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "41b71740-3611-49a4-886a-5138b092613d",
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
		"name": "112023e9-f876-4147-86fa-b5ff50482aaa",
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
		"name": "87776599-2db5-427c-8028-0a7641bec03c",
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
		"name": "4f5cb324-6a3c-41b2-8819-b41b69070efa",
		"values": {
			"row": 3,
			"content": "Created by",
			"columnName": "CreatedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "9a2bc112-2c8c-4fe8-9e72-0200115b2675",
		"values": {
			"row": 4,
			"content": "Created on",
			"columnName": "CreatedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "882c9589-63a5-4eb4-95e0-4c2700fbdd6e",
		"values": {
			"row": 5,
			"content": "End Date",
			"columnName": "EndDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "2f7dc253-69a0-4b11-b653-9a629cce4c96",
		"values": {
			"row": 6,
			"content": "Id",
			"columnName": "Id",
			"dataValueType": 0,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "d5489d5b-b4ad-4045-86bc-bef5c613f5e9",
		"values": {
			"row": 7,
			"content": "Modified by",
			"columnName": "ModifiedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "02c5d28c-65b9-470e-ae6c-ba6dfefd8af0",
		"values": {
			"row": 8,
			"content": "Modified on",
			"columnName": "ModifiedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "f9896bf6-50c9-4259-b710-92ec901857c8",
		"values": {
			"row": 9,
			"content": "Notes",
			"columnName": "Notes",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 9
	},
	{
		"operation": "insert",
		"name": "565a2e2b-1993-46ed-b5b3-a5f5e65c2f2c",
		"values": {
			"row": 10,
			"content": "Owner",
			"columnName": "Owner",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 10
	},
	{
		"operation": "insert",
		"name": "df994cb7-15ef-45b4-828b-faac7ee25433",
		"values": {
			"row": 11,
			"content": "Parent Contract",
			"columnName": "ParentContract",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 11
	},
	{
		"operation": "insert",
		"name": "f59f68a8-b3ca-402d-bfb0-a6bf07236050",
		"values": {
			"row": 12,
			"content": "Start Date",
			"columnName": "StartDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 12
	},
	{
		"operation": "insert",
		"name": "4d2306a9-4104-4d8d-81f3-e01ef9bcf08d",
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
		"name": "4997193a-5d87-4eff-87d2-9ea74a4cbbfa",
		"values": {
			"row": 14,
			"content": "Type",
			"columnName": "Type",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 14
	}
]