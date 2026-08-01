define("EventsPage", [], function() {
	return {
		entitySchemaName: "Events",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "EventsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Events"
				}
			},
			"EventAudienceContactDetail": {
				"schemaName": "EventAudienceContactDetail",
				"entitySchemaName": "EventAudienceContact",
				"filter": {
					"detailColumn": "Events",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Events",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Events",
					"masterColumn": "Id"
				}
			},
			"ResultsDetail": {
				"schemaName": "ResultsDetail",
				"entitySchemaName": "Results",
				"filter": {
					"detailColumn": "Event",
					"masterColumn": "Id"
				}
			},
			"LeadsDetail": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Event",
					"masterColumn": "Id"
				}
			},
			"TeamsDetail": {
				"schemaName": "TeamsDetail",
				"entitySchemaName": "Teams",
				"filter": {
					"detailColumn": "Event",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name",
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
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Type",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Type"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab3e9d1483TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e9d1483TabLabelTabCaption"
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
				"name": "Tab3e9d1483TabLabelGroup9a87ce60",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e9d1483TabLabelGroup9a87ce60GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3e9d1483TabLabelGroup9a87ce60",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "StartDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "StartDate",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EndDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "EndDate",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "StartDatePreparation",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "StartDatePreparation",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EndDatePreparation",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "EndDatePreparation",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Goal",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "Goal",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Territory",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "Territory",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Industry",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "Industry",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "EventManual",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "EventManual",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ActualResponse",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "ActualResponse",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Contractor",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "Contractor",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "LoginDataExhibitorsArea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tab3e9d1483TabLabelGridLayoute89e7017"
					},
					"bindTo": "LoginDataExhibitorsArea",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoute89e7017",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Tab3e9d1483TabLabelGroupf86aeb07",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e9d1483TabLabelGroupf86aeb07GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab3e9d1483TabLabelGridLayoutf4e169a2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3e9d1483TabLabelGroupf86aeb07",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BaseCur",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3e9d1483TabLabelGridLayoutf4e169a2"
					},
					"bindTo": "BaseCur",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoutf4e169a2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExbaseCur",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3e9d1483TabLabelGridLayoutf4e169a2"
					},
					"bindTo": "ExbaseCur",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoutf4e169a2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActualCost",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3e9d1483TabLabelGridLayoutf4e169a2"
					},
					"bindTo": "ActualCost",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoutf4e169a2",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ActBaseCurr",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3e9d1483TabLabelGridLayoutf4e169a2"
					},
					"bindTo": "ActBaseCurr",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoutf4e169a2",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "UtilityExpenses",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab3e9d1483TabLabelGridLayoutf4e169a2"
					},
					"bindTo": "UtilityExpenses",
					"enabled": true
				},
				"parentName": "Tab3e9d1483TabLabelGridLayoutf4e169a2",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ResultsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LeadsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "TeamsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3e9d1483TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab489c4d80TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab489c4d80TabLabelTabCaption"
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
				"name": "Tab489c4d80TabLabelGroupe7dd357b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab489c4d80TabLabelGroupe7dd357bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab489c4d80TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab489c4d80TabLabelGridLayouta26e8135",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab489c4d80TabLabelGroupe7dd357b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "KeyObservations",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Tab489c4d80TabLabelGridLayouta26e8135"
					},
					"bindTo": "KeyObservations",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab489c4d80TabLabelGridLayouta26e8135",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PossibleImprovements",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 3,
						"layoutName": "Tab489c4d80TabLabelGridLayouta26e8135"
					},
					"bindTo": "PossibleImprovements",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab489c4d80TabLabelGridLayouta26e8135",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AudienceTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.AudienceTabTabCaption"
					},
					"items": [],
					"order": 2
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EventAudienceContactDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "AudienceTab",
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
					"order": 3
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 3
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
					"order": 4
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
