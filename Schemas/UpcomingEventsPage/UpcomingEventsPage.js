define("UpcomingEventsPage", [], function() {
	return {
		entitySchemaName: "UpcomingEvents",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "UpcomingEventsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "UpcomingEvents"
				}
			},
			"GiftForCongratulationsDetail": {
				"schemaName": "GiftForCongratulationsDetail",
				"entitySchemaName": "GiftForCongratulations",
				"filter": {
					"detailColumn": "UpcomingEvents",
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
				"name": "DateOfCelebration",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DateOfCelebration",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AnniversaryType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AnniversaryType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "TypeContact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "TypeContact",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "StatusEvents",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "StatusEvents",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tabb2f37045TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb2f37045TabLabelTabCaption"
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
				"name": "Tabb2f37045TabLabelGroup57fba85d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb2f37045TabLabelGroup57fba85dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabb2f37045TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabb2f37045TabLabelGridLayout99671394",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabb2f37045TabLabelGroup57fba85d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TypeCongratulations",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabb2f37045TabLabelGridLayout99671394"
					},
					"bindTo": "TypeCongratulations",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabb2f37045TabLabelGridLayout99671394",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FeedBack",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabb2f37045TabLabelGridLayout99671394"
					},
					"bindTo": "FeedBack",
					"enabled": true
				},
				"parentName": "Tabb2f37045TabLabelGridLayout99671394",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabb2f37045TabLabelGroup75cf7c8b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb2f37045TabLabelGroup75cf7c8bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabb2f37045TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabb2f37045TabLabelGridLayout7994ef84",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabb2f37045TabLabelGroup75cf7c8b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DeliveryType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabb2f37045TabLabelGridLayout7994ef84"
					},
					"bindTo": "DeliveryType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabb2f37045TabLabelGridLayout7994ef84",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DeliveryStatus",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabb2f37045TabLabelGridLayout7994ef84"
					},
					"bindTo": "DeliveryStatus",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabb2f37045TabLabelGridLayout7994ef84",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DeliveryAddress",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabb2f37045TabLabelGridLayout7994ef84"
					},
					"bindTo": "DeliveryAddress",
					"enabled": true
				},
				"parentName": "Tabb2f37045TabLabelGridLayout7994ef84",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GiftForCongratulationsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabb2f37045TabLabel",
				"propertyName": "items",
				"index": 2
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
