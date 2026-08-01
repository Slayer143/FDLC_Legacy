define("MarketingMaterialsPage", [], function() {
	return {
		entitySchemaName: "MarketingMaterials",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "MarketingMaterialsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "MarketingMaterials"
				}
			},
			"MarketingActivitiesPostsDetailc43431ff": {
				"schemaName": "MarketingActivitiesPostsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"MarketingActivitiesReelsDetailf3e1b48b": {
				"schemaName": "MarketingActivitiesReelsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"MarketingActivitiesYouTubeDetail03501b28": {
				"schemaName": "MarketingActivitiesYouTubeDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"KnowledgeBaseArticleDetaild6370b2a": {
				"schemaName": "KnowledgeBaseArticleDetail",
				"entitySchemaName": "KnowledgeBase",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"SurveysDetail33a543c8": {
				"schemaName": "SurveysDetail",
				"entitySchemaName": "Surveys",
				"filter": {
					"detailColumn": "Id",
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
				"name": "Namee57150ed-d6ed-4191-8a78-934c00cdef66",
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
				"name": "LOOKUP330d5603-746c-4b3c-b53c-e388d171f8c5",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Statusd89af9f0-4513-4733-bf6c-318a1150c217",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TypeMarketingMaterials1075d7e3-ce8f-426c-97af-4d46aceb881d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "TypeMarketingMaterials"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "MaterialBriefc8bf64ce-229e-4f54-94ea-ce6a619f4500",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 5,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "MaterialBrief",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab48b5a17eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab48b5a17eTabLabelTabCaption"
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
				"name": "Tab48b5a17eTabLabelGroupa87b8415",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab48b5a17eTabLabelGroupa87b8415GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab48b5a17eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab48b5a17eTabLabelGridLayoutd75c913b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab48b5a17eTabLabelGroupa87b8415",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATc01f0006-4f03-4aea-8ea4-775cb44daf37",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab48b5a17eTabLabelGridLayoutd75c913b"
					},
					"bindTo": "AllocatedBudget",
					"enabled": true
				},
				"parentName": "Tab48b5a17eTabLabelGridLayoutd75c913b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT5e7ac7e0-c7c1-434f-899b-6409ca0d5fef",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab48b5a17eTabLabelGridLayoutd75c913b"
					},
					"bindTo": "ExpendedMaterial",
					"enabled": true
				},
				"parentName": "Tab48b5a17eTabLabelGridLayoutd75c913b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FLOAT355dba64-73e7-49dc-affb-96709141117e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab48b5a17eTabLabelGridLayoutd75c913b"
					},
					"bindTo": "SpentEdits",
					"enabled": true
				},
				"parentName": "Tab48b5a17eTabLabelGridLayoutd75c913b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FLOATc0161c19-60e0-4da3-930f-1906d5dfa99d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab48b5a17eTabLabelGridLayoutd75c913b"
					},
					"bindTo": "AdditionalCosts",
					"enabled": true
				},
				"parentName": "Tab48b5a17eTabLabelGridLayoutd75c913b",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab3374668bTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3374668bTabLabelTabCaption"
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
				"name": "MarketingActivitiesPostsDetailc43431ff",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3374668bTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesReelsDetailf3e1b48b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3374668bTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesYouTubeDetail03501b28",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3374668bTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "SurveysDetail33a543c8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3374668bTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabcb65baf6TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcb65baf6TabLabelTabCaption"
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
				"name": "KnowledgeBaseArticleDetaild6370b2a",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabcb65baf6TabLabel",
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
