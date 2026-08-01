define("TimeSheetsPage", [], function() {
	return {
		entitySchemaName: "TimeSheets",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "TimeSheetsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "TimeSheets"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Namee8beb221-e855-4f26-a8ea-b4644c5d77b2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Activity5f29fe8f-c9f2-4de2-8879-13fd0b09cee0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Activity",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CreatedByf605645a-68c3-4015-ad41-ef9034c5b217",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CreatedBy",
					"enabled": false,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "CreatedOn4cb3fe7f-7370-4d20-8808-1f036c7b4c5c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CreatedOn",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP9af6fe3b-b356-488c-9e56-a38cd12f4f3a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab77020f81TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab77020f81TabLabelTabCaption"
					},
					"items": [],
					"order": 0
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab77020f81TabLabelGroup8d05ac64",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab77020f81TabLabelGroup8d05ac64GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab77020f81TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab77020f81TabLabelGridLayoutaa0cfd5f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab77020f81TabLabelGroup8d05ac64",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING74754cc9-bc07-4a3d-929a-ececfc0a8574",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 0,
						"layoutName": "Tab77020f81TabLabelGridLayoutaa0cfd5f"
					},
					"bindTo": "Hours",
					"enabled": true
				},
				"parentName": "Tab77020f81TabLabelGridLayoutaa0cfd5f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING49542919-c80a-4bd2-9f2f-a6d25296d63a",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab77020f81TabLabelGridLayoutaa0cfd5f"
					},
					"bindTo": "Minutes",
					"enabled": true
				},
				"parentName": "Tab77020f81TabLabelGridLayoutaa0cfd5f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab77020f81TabLabelGroup9aad40ae",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab77020f81TabLabelGroup9aad40aeGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab77020f81TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab77020f81TabLabelGridLayout8a919bf6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab77020f81TabLabelGroup9aad40ae",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGb11f39dd-005c-4f0e-bc92-a331fcb07576",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab77020f81TabLabelGridLayout8a919bf6"
					},
					"bindTo": "Commentary",
					"enabled": true
				},
				"parentName": "Tab77020f81TabLabelGridLayout8a919bf6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
					},
					"items": [],
					"order": 1
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Files",
				"values": {
					"itemType": 2
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesControlGroup",
				"values": {
					"itemType": 15,
					"caption": {
						"bindTo": "Resources.Strings.NotesGroupCaption"
					},
					"items": []
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"bindTo": "Notes",
					"dataValueType": 1,
					"contentType": 4,
					"layout": {
						"column": 0,
						"row": 0,
						"colSpan": 24
					},
					"labelConfig": {
						"visible": false
					},
					"controlConfig": {
						"imageLoaded": {
							"bindTo": "insertImagesToNotes"
						},
						"images": {
							"bindTo": "NotesImagesCollection"
						}
					}
				},
				"parentName": "NotesControlGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 2
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
