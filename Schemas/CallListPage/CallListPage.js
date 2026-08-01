define("CallListPage", [], function() {
	return {
		entitySchemaName: "CallList",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"Indicator254f207f-87b1-4f68-9c57-5c4c46bfdcdc": {
				"moduleId": "Indicator254f207f-87b1-4f68-9c57-5c4c46bfdcdc",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator254f207f-87b1-4f68-9c57-5c4c46bfdcdc",
							"recordId": "6defbc1d-f44c-441b-b383-4f192c05fa39",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator1dbe577e-ceed-4bd0-8774-cbf069201782": {
				"moduleId": "Indicator1dbe577e-ceed-4bd0-8774-cbf069201782",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator1dbe577e-ceed-4bd0-8774-cbf069201782",
							"recordId": "6defbc1d-f44c-441b-b383-4f192c05fa39",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore3a16d2c-ad64-4e09-aed0-23a2561f1d54": {
				"moduleId": "Indicatore3a16d2c-ad64-4e09-aed0-23a2561f1d54",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore3a16d2c-ad64-4e09-aed0-23a2561f1d54",
							"recordId": "6defbc1d-f44c-441b-b383-4f192c05fa39",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorc0458282-7e5d-404b-931f-2acaabdeee88": {
				"moduleId": "Indicatorc0458282-7e5d-404b-931f-2acaabdeee88",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorc0458282-7e5d-404b-931f-2acaabdeee88",
							"recordId": "6defbc1d-f44c-441b-b383-4f192c05fa39",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator82801319-f6ec-4ce9-b79e-2f9821aaa90a": {
				"moduleId": "Indicator82801319-f6ec-4ce9-b79e-2f9821aaa90a",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator82801319-f6ec-4ce9-b79e-2f9821aaa90a",
							"recordId": "6defbc1d-f44c-441b-b383-4f192c05fa39",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "CallListFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "CallList"
				}
			},
			"ContactinCallListDetail": {
				"schemaName": "ContactinCallListDetail",
				"entitySchemaName": "ContactinCallList",
				"filter": {
					"detailColumn": "CallList",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetailb2f6e5d4": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "CallList",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV24cc61898": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "CallList",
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
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Responsible",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Responsible",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "CreatedBy",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CreatedBy"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "CreatedOn",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CreatedOn",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "CallDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CallDate"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Active",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Active"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Indicator254f207f-87b1-4f68-9c57-5c4c46bfdcdc",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 5,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Indicator82801319-f6ec-4ce9-b79e-2f9821aaa90a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 5,
						"column": 0,
						"row": 15,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "CallsPlanssec31cb93-c2ba-4947-8327-aa228fccae09",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CallsPlanss"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Tabe251d34bTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe251d34bTabLabelTabCaption"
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
				"name": "Tabe251d34bTabLabelGroup41d7a630",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe251d34bTabLabelGroup41d7a630GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabe251d34bTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabe251d34bTabLabelGridLayoutb21fa4a8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabe251d34bTabLabelGroup41d7a630",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Purpose",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 0,
						"layoutName": "Tabe251d34bTabLabelGridLayoutb21fa4a8"
					},
					"bindTo": "Purpose",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabe251d34bTabLabelGridLayoutb21fa4a8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContactinCallListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe251d34bTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetailb2f6e5d4",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe251d34bTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV24cc61898",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe251d34bTabLabel",
				"propertyName": "items",
				"index": 3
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
