define("ClientGiftsPage", ["FDLCConstants"], function (FDLCConstants) {
	return {
		entitySchemaName: "ClientGifts",
		messages: {
			"GetClientGiftsGiftListId": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ClientGiftsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "ClientGifts"
				}
			},
			"GiftForCongratulationsDetail": {
				"schemaName": "GiftForCongratulationsDetail",
				"entitySchemaName": "GiftForCongratulations",
				"filter": {
					"detailColumn": "GiftList",
					"masterColumn": "GiftList"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"ToWhomAccounts": {
				"0c44639d-fea5-4796-ad18-5b7399e03fd6": {
					"uId": "0c44639d-fea5-4796-ad18-5b7399e03fd6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "ToWhomClients",
							"attributePath": "Account"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "ToWhomClients"
							}
						}
					]
				}
			},
			"ToWhomContacts": {
				"794dd50c-f932-4f65-ad4f-1a82e5b2d8d7": {
					"uId": "794dd50c-f932-4f65-ad4f-1a82e5b2d8d7",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "ToWhomClients",
							"attributePath": "Contact"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "ToWhomClients"
							}
						}
					]
				}
			},
			"DeliveryAddress": {
				"55db3170-4c44-438a-a4cd-4ae0a73415b8": {
					"uId": "55db3170-4c44-438a-a4cd-4ae0a73415b8",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "46ac1174-e7ac-4c42-964b-e6631adbe284",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "68cd5cf1-0414-416b-af36-d832c86769f4",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"DeliveryStatus": {
				"bc112ea5-73ba-4813-aac6-ed9b0358b67a": {
					"uId": "bc112ea5-73ba-4813-aac6-ed9b0358b67a",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "46ac1174-e7ac-4c42-964b-e6631adbe284",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "68cd5cf1-0414-416b-af36-d832c86769f4",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"DeliveryType": {
				"7bba81e8-8928-445d-b636-7f83f02ae7b1": {
					"uId": "7bba81e8-8928-445d-b636-7f83f02ae7b1",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "46ac1174-e7ac-4c42-964b-e6631adbe284",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "68cd5cf1-0414-416b-af36-d832c86769f4",
								"dataValueType": 10
							}
						}
					]
				},
				"9002b60b-74c7-4011-9af7-adb5381a733a": {
					"uId": "9002b60b-74c7-4011-9af7-adb5381a733a",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "68cd5cf1-0414-416b-af36-d832c86769f4",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "46ac1174-e7ac-4c42-964b-e6631adbe284",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Status": {
				"bc81f045-74f2-4780-908e-5363cd7dd6ba": {
					"uId": "bc81f045-74f2-4780-908e-5363cd7dd6ba",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "TypeCon"
							},
							"rightExpression": {
								"type": 0,
								"value": "eef7df7a-5122-4949-be4d-6b3e38c07d7f",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "DeliveryStatus"
							},
							"rightExpression": {
								"type": 0,
								"value": "8a7bb965-0500-4fb8-9ad9-73ae4b12502c",
								"dataValueType": 10
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			subscribeSandboxEvents: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("GetClientGiftsGiftListId", function () {
					return this.get("GiftList")?.value;
				}, this, ["GetClientGiftsGiftListId"]);
			},

			onEntityInitialized: function() {
				this.callParent(arguments);

				this.on("change:DeliveryStatus", function () {
					if (this.get("DeliveryStatus")?.value == FDLCConstants.DeliveryStatus.Delivered) {
						this.set("Status", {
							displayValue: "Congratulated",
							value: FDLCConstants.GiftPresentingStatus.Congratulated
						});
                    }
				}, this);
			},

			getIsTypeConInDelivery: function() {
				return this.get("TypeCon")?.value != FDLCConstants.TypeCongratulations.Personally &&
					this.get("TypeCon")?.value != FDLCConstants.TypeCongratulations.Mailing;
			},

			getIsStatusEnabled: function () {
				return !(this.get("TypeCon")?.value == FDLCConstants.TypeCongratulations.Delivery &&
					this.get("DeliveryStatus")?.value == FDLCConstants.DeliveryStatus.NotDelivered);
            },
		},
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
				"name": "GiftList",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "GiftList"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PlannedDateOfCongratulations",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "PlannedDateOfCongratulations",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PlannedDateOfReceipt",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "PlannedDateOfReceipt",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Price",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Price"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ToWhomContacts",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomContacts"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ToWhomAccounts",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomAccounts"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ToWhomClients",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomClients"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab1a81fa2fTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab1a81fa2fTabLabelTabCaption"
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
				"name": "Tab1a81fa2fTabLabelGroupe62b9330",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab1a81fa2fTabLabelGroupe62b9330GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab1a81fa2fTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab1a81fa2fTabLabelGridLayouta358f4ce",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab1a81fa2fTabLabelGroupe62b9330",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TypeCon",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab1a81fa2fTabLabelGridLayouta358f4ce"
					},
					"bindTo": "TypeCon",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab1a81fa2fTabLabelGridLayouta358f4ce",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab1a81fa2fTabLabelGridLayouta358f4ce"
					},
					"bindTo": "Status",
					"enabled": {
						"bindTo": "getIsStatusEnabled"
					},
					"contentType": 3
				},
				"parentName": "Tab1a81fa2fTabLabelGridLayouta358f4ce",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Feedback",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab1a81fa2fTabLabelGridLayouta358f4ce"
					},
					"bindTo": "Feedback",
					"enabled": true
				},
				"parentName": "Tab1a81fa2fTabLabelGridLayouta358f4ce",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab1a81fa2fTabLabelGroupc0fb5d3f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab1a81fa2fTabLabelGroupc0fb5d3fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab1a81fa2fTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab1a81fa2fTabLabelGridLayout65737dbb",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab1a81fa2fTabLabelGroupc0fb5d3f",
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
						"layoutName": "Tab1a81fa2fTabLabelGridLayout65737dbb"
					},
					"bindTo": "DeliveryType",
					"enabled": {
						"bindTo": "getIsTypeConInDelivery"
					},
					"contentType": 3
				},
				"parentName": "Tab1a81fa2fTabLabelGridLayout65737dbb",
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
						"layoutName": "Tab1a81fa2fTabLabelGridLayout65737dbb"
					},
					"bindTo": "DeliveryStatus",
					"enabled": {
						"bindTo": "getIsTypeConInDelivery"
					},
					"contentType": 3
				},
				"parentName": "Tab1a81fa2fTabLabelGridLayout65737dbb",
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
						"layoutName": "Tab1a81fa2fTabLabelGridLayout65737dbb"
					},
					"bindTo": "DeliveryAddress",
					"enabled": {
						"bindTo": "getIsTypeConInDelivery"
					}
				},
				"parentName": "Tab1a81fa2fTabLabelGridLayout65737dbb",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GiftListTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GiftListTabLabelTabCaption"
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
				"name": "GiftForCongratulationsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GiftListTabLabel",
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
					"order": 2
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 2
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
			}
		]/**SCHEMA_DIFF*/
	};
});
