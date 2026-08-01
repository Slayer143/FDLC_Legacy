define("WorkSchedulesPage", [], function() {
	return {
		entitySchemaName: "WorkSchedules",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "WorkSchedulesFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "WorkSchedules"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name52a5fd9c-52cb-419e-b2cf-13118fbf4aab",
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
				"name": "LOOKUP2cf8e6fd-e4ae-47d3-a3dc-23ad71d7b917",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ScheduleType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP028c4ba3-0827-46ed-b239-548e87b4a614",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ScheduleWorkingDays",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab12e86a1eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12e86a1eTabLabelTabCaption"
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
				"name": "Tab12e86a1eTabLabelGroup8d2f3f08",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12e86a1eTabLabelGroup8d2f3f08GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12e86a1eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab12e86a1eTabLabelGridLayoutcdc65aec",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12e86a1eTabLabelGroup8d2f3f08",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIMEab1dd1f0-11a2-42a0-bb77-97aec4b0965c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12e86a1eTabLabelGridLayoutcdc65aec"
					},
					"bindTo": "WorkTimeStart",
					"enabled": true
				},
				"parentName": "Tab12e86a1eTabLabelGridLayoutcdc65aec",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME9cc761c0-3384-4395-b3e0-85e5f93ba777",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab12e86a1eTabLabelGridLayoutcdc65aec"
					},
					"bindTo": "WorkTimeEnd",
					"enabled": true
				},
				"parentName": "Tab12e86a1eTabLabelGridLayoutcdc65aec",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERb3846b7a-0eb0-4ee2-ba97-dbe8d568a91f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab12e86a1eTabLabelGridLayoutcdc65aec"
					},
					"bindTo": "WorkingBreak",
					"enabled": true
				},
				"parentName": "Tab12e86a1eTabLabelGridLayoutcdc65aec",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERc8d438b4-6ad5-4853-af06-e02e72b2ad22",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab12e86a1eTabLabelGridLayoutcdc65aec"
					},
					"bindTo": "DurationWorkingDay",
					"enabled": true
				},
				"parentName": "Tab12e86a1eTabLabelGridLayoutcdc65aec",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DATETIME21d754f1-ea29-432d-b1b7-5bff02ee512e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab12e86a1eTabLabelGridLayoutcdc65aec"
					},
					"bindTo": "ScheduleExpirationDate",
					"enabled": true
				},
				"parentName": "Tab12e86a1eTabLabelGridLayoutcdc65aec",
				"propertyName": "items",
				"index": 4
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
					"order": 3
				}
			},
			{
				"operation": "merge",
				"name": "ChangesHistoryTab",
				"values": {
					"order": 2
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
