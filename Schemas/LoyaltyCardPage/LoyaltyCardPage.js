define("LoyaltyCardPage", [], function() {
	return {
		entitySchemaName: "LoyaltyCard",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"Indicatore4969eac-a43b-4f0b-91b6-cc1e7eb2257e": {
				"moduleId": "Indicatore4969eac-a43b-4f0b-91b6-cc1e7eb2257e",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore4969eac-a43b-4f0b-91b6-cc1e7eb2257e",
							"recordId": "c45b9e63-a193-45ef-9cd3-0460f1e24f83",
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
				"entitySchemaName": "LoyaltyCardFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "LoyaltyCard"
				}
			},
			"OrdersByCardDetail310b234e": {
				"schemaName": "OrdersByCardDetail",
				"entitySchemaName": "OrdersCard",
				"filter": {
					"detailColumn": "LoyaltyCard",
					"masterColumn": "Id"
				}
			},
			"CardsTheConsignmentDetail36fb98be": {
				"schemaName": "CardsTheConsignmentDetail",
				"entitySchemaName": "CardsConsignment",
				"filter": {
					"detailColumn": "LoyaltyCard",
					"masterColumn": "Id"
				}
			},
			"InvoicesDetail055f4d7f": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "LoyaltyCard",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"ReasonBlockingCard": {
				"8fd34abc-a469-4c09-984d-06dad7135804": {
					"uId": "8fd34abc-a469-4c09-984d-06dad7135804",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 1,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Status"
							},
							"rightExpression": {
								"type": 0,
								"value": "5a479d2b-812c-4fc6-a222-c5e60a30db97",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"CardsTheConsignmentDetail36fb98be": {
				"9b51bc68-0a7b-44a2-9eb2-0cbda3c6bb7a": {
					"uId": "9b51bc68-0a7b-44a2-9eb2-0cbda3c6bb7a",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "PurchaseAmount"
							},
							"rightExpression": {
								"type": 0,
								"value": 9999999,
								"dataValueType": 5
							}
						}
					]
				}
			},
			"DateIssue": {
				"8e8476b2-bf6d-4a36-98dc-47c3902f6f0a": {
					"uId": "8e8476b2-bf6d-4a36-98dc-47c3902f6f0a",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 6,
							"formula": {
								"type": 2,
								"dataType": 7,
								"code": "GETDATE",
								"arguments": []
							}
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Status"
							}
						}
					]
				}
			},
			"ValidUntil": {
				"2e5f74d0-6180-4166-ae90-3a9a7cc8fd55": {
					"uId": "2e5f74d0-6180-4166-ae90-3a9a7cc8fd55",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 6,
							"formula": {
								"type": 2,
								"dataType": 7,
								"code": "DATEADD",
								"arguments": [
									{
										"type": 1,
										"dataType": 7,
										"operandType": 1,
										"columnPath": "DateIssue",
										"columnOperandType": 0
									},
									{
										"type": 1,
										"dataType": 4,
										"operandType": 0,
										"value": "5"
									},
									{
										"type": 1,
										"dataType": 1,
										"operandType": 0,
										"value": "Y"
									}
								]
							}
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "DateIssue"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name9fd8d7cd-5196-40ef-abe8-21a258c53dcb",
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
				"name": "LOOKUPa5011046-da44-459f-b2fb-dbf15d83aa7a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": false,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP9d09298a-a6a9-4fae-841d-2da3758c14c0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "LevelCard",
					"enabled": false,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUPfdae14e7-1316-43e5-b828-70bdfe935558",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP822c3190-4ad4-4518-b50c-67cb2da0fa22",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Discount",
					"enabled": false,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DATETIMEdb35fe07-5328-4c53-9784-5a8d8242d8d3",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DateFirstPurchase",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "FLOAT7e2bc96e-bc94-4364-9376-ec6d256b624e",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "PurchaseAmount",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Indicatore4969eac-a43b-4f0b-91b6-cc1e7eb2257e",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 7,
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
				"name": "Tab625f70c5TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab625f70c5TabLabelTabCaption"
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
				"name": "Tab625f70c5TabLabelGroup8f03f9cc",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab625f70c5TabLabelGroup8f03f9ccGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab625f70c5TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab625f70c5TabLabelGridLayout4fa1e457",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab625f70c5TabLabelGroup8f03f9cc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME3ca19626-254b-438b-9799-5bb17468907c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab625f70c5TabLabelGridLayout4fa1e457"
					},
					"bindTo": "DateIssue",
					"enabled": false
				},
				"parentName": "Tab625f70c5TabLabelGridLayout4fa1e457",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGbee5b3c0-cea5-4972-bc4d-01a35f1c3fdc",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 12,
						"row": 0,
						"layoutName": "Tab625f70c5TabLabelGridLayout4fa1e457"
					},
					"bindTo": "ReasonBlockingCard",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab625f70c5TabLabelGridLayout4fa1e457",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ValidUntilf32b721c-e72a-44f2-8b85-eed413fb3c42",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab625f70c5TabLabelGridLayout4fa1e457"
					},
					"bindTo": "ValidUntil",
					"enabled": false,
					"tip": {
						"content": {
							"bindTo": "Resources.Strings.ValidUntilf32b721ce72a44f28b85eed413fb3c42Tip"
						}
					}
				},
				"parentName": "Tab625f70c5TabLabelGridLayout4fa1e457",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail055f4d7f",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab625f70c5TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OrdersByCardDetail310b234e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab625f70c5TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab625f70c5TabLabelGroup10499198",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab625f70c5TabLabelGroup10499198GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab625f70c5TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab625f70c5TabLabelGridLayout8b5a150e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab625f70c5TabLabelGroup10499198",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATf0ff62ae-8ca5-4756-a0f6-a84d0fadfc99",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab625f70c5TabLabelGridLayout8b5a150e"
					},
					"bindTo": "Total",
					"enabled": true
				},
				"parentName": "Tab625f70c5TabLabelGridLayout8b5a150e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CardsTheConsignmentDetail36fb98be",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab625f70c5TabLabel",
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
					"order": 2
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
