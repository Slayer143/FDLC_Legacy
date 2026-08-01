define("ProposalPage", [], function() {
	return {
		entitySchemaName: "Proposal",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		messages: {
			"GetMasterRecordClientId": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"CallReloadEntity": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ProposalFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Proposal"
				}
			},
			"OrdersDetail": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"InvoicesDetail": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"ProductsDetail5bff7c05": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"ProductsDetail42565bba": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"ProductsDetail76b9fa12": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"MailDetaila7b68a8b": {
				"schemaName": "MailDetail",
				"entitySchemaName": "Mail",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2cf55b2da": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Proposal",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail689e7c4a": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Proposal",
					"masterColumn": "Id"
				}
			},
			"ContractsDetail1a66c692": {
				"schemaName": "ContractsDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Proposal",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Tab6db3ffc5TabLabel": {
				"20baf9fb-0d21-4e29-b9fd-cbf416ac1b46": {
					"uId": "20baf9fb-0d21-4e29-b9fd-cbf416ac1b46",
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
								"attribute": "ProposalType"
							},
							"rightExpression": {
								"type": 0,
								"value": "d020fd27-5e26-4616-a243-83a3c0436803",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabf5892812TabLabel": {
				"bfacf4c9-4191-446f-a12f-772dac00fb1f": {
					"uId": "bfacf4c9-4191-446f-a12f-772dac00fb1f",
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
								"attribute": "ProposalType"
							},
							"rightExpression": {
								"type": 0,
								"value": "62b25009-5d11-44a3-a845-a184c7ca9027",
								"dataValueType": 10
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("GetMasterRecordClientId", function () {
					return this.get("Client");
				}, this, ["GetMasterRecordClientId"]);

				this.sandbox.subscribe("CallReloadEntity", function () {
					this.reloadEntity();
				}, this, ["CallReloadEntity"]);
            }
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Nubmer3fc72b4e-b168-4c00-87b9-b80120a08e43",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Nubmer"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "StatusPA1652eadb-4b37-421c-a3e9-8ceef7251270",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "StatusPA"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUPbbba80ef-7813-4cbc-a657-eb12271be934",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ProposalType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Sector6545fbcc-9709-4918-8535-b94c3a684500",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Sector"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Owner055569ed-269c-4e9b-9d50-0ad7f935a6bc",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Contactf482838c-b4d1-4651-be05-18602a80af88",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Client94dcb627-790c-42dc-bd84-de46597b2ca6",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Account51751122-296b-4270-ab97-2f51ef3c43f6",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Opportunityf84d864f-8642-4dcf-9783-3504eaeeee66",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Opportunity"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Datebb0f9199-c23f-4a80-826c-eb039c990d92",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Date"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "ExpirationDate23d663a4-5cdf-4406-8a99-99bf6841f1e8",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 10,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ExpirationDate"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "BOOLEANffa8ce23-cedd-43cd-8335-2ff3c1d15aea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ProposalLost",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN56aa15d4-c892-48d7-98e8-4f75f3eb12b1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ProposalWin",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab00b3e688TabLabelTabCaption"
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
				"name": "Tab00b3e688TabLabelGroup1240285c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab00b3e688TabLabelGroup1240285cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab00b3e688TabLabelGroup1240285c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PaymentType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "PaymentType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PaymentStatus",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "PaymentStatus",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ExchangeRate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "ExchangeRate",
					"enabled": true
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Currency",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "Currency",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Total",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "Total",
					"enabled": true
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "CurrencyTotal",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "CurrencyTotal",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "PaymentAmount",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "PaymentAmount",
					"enabled": true
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "CurrencyPayment",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab00b3e688TabLabelGridLayoutb71ccc74"
					},
					"bindTo": "CurrencyPayment",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutb71ccc74",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGroup8be79b44",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab00b3e688TabLabelGroup8be79b44GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGridLayoutd4675d37",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab00b3e688TabLabelGroup8be79b44",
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
						"layoutName": "Tab00b3e688TabLabelGridLayoutd4675d37"
					},
					"bindTo": "DeliveryType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutd4675d37",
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
						"layoutName": "Tab00b3e688TabLabelGridLayoutd4675d37"
					},
					"bindTo": "DeliveryStatus",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutd4675d37",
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
						"layoutName": "Tab00b3e688TabLabelGridLayoutd4675d37"
					},
					"bindTo": "DeliveryAddress",
					"enabled": true
				},
				"parentName": "Tab00b3e688TabLabelGridLayoutd4675d37",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGroup8053c3f7",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab00b3e688TabLabelGroup8053c3f7GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGridLayout18fe38a9",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab00b3e688TabLabelGroup8053c3f7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PlannedDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayout18fe38a9"
					},
					"bindTo": "PlannedDate",
					"enabled": true
				},
				"parentName": "Tab00b3e688TabLabelGridLayout18fe38a9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActualDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayout18fe38a9"
					},
					"bindTo": "ActualDate",
					"enabled": true
				},
				"parentName": "Tab00b3e688TabLabelGridLayout18fe38a9",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ContractsDetail1a66c692",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OrdersDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGroup62cdc2ef",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab00b3e688TabLabelGroup62cdc2efGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGridLayout286e424c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab00b3e688TabLabelGroup62cdc2ef",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING0c6ecd82-ec94-4a26-9679-0ab0c7dbf1a8",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayout286e424c"
					},
					"bindTo": "SellerMemo",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab00b3e688TabLabelGridLayout286e424c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGroupac70ad49",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab00b3e688TabLabelGroupac70ad49GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab00b3e688TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab00b3e688TabLabelGridLayout62538599",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab00b3e688TabLabelGroupac70ad49",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SellerMemo3f290964-2858-4e44-a017-1f39927f5690",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "SellerMemo"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Sector487c008e-3f51-42d5-ae2f-eb38e41b4265",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "Sector"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Date3edbef85-830d-4703-b150-242ad873feaf",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "Date"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PlannedDate87d3ae1b-50c4-4107-a3c2-b3d739e622f5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "PlannedDate"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ActualDate630dfd8e-0109-48f6-895f-a71d03068ef9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "ActualDate"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ProposalWincedbe30c-0e3f-4223-9f8b-15f35d1109ac",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "ProposalWin"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ProposalLost61c4dff9-c5eb-42a5-87b5-168e8ba9693d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab00b3e688TabLabelGridLayout62538599"
					},
					"bindTo": "ProposalLost"
				},
				"parentName": "Tab00b3e688TabLabelGridLayout62538599",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab6db3ffc5TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6db3ffc5TabLabelTabCaption"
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
				"name": "Tab6db3ffc5TabLabelGroup5f56bf44",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6db3ffc5TabLabelGroup5f56bf44GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6db3ffc5TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab6db3ffc5TabLabelGridLayout1c2bea81",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab6db3ffc5TabLabelGroup5f56bf44",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING696b5c6d-0c8c-4fa0-bb53-f085af168405",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab6db3ffc5TabLabelGridLayout1c2bea81"
					},
					"bindTo": "Description",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab6db3ffc5TabLabelGridLayout1c2bea81",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProductsDetail5bff7c05",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6db3ffc5TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabf5892812TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5892812TabLabelTabCaption"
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
				"name": "Tabf5892812TabLabelGroupd94e36a4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5892812TabLabelGroupd94e36a4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf5892812TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabf5892812TabLabelGridLayout4b53919b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf5892812TabLabelGroupd94e36a4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING27703e38-5475-4941-b565-1cb727eeb974",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf5892812TabLabelGridLayout4b53919b"
					},
					"bindTo": "DescriptionComplex",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabf5892812TabLabelGridLayout4b53919b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProductsDetail42565bba",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf5892812TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProductsDetail76b9fa12",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf5892812TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab9a191762TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab9a191762TabLabelTabCaption"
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
				"name": "MailDetaila7b68a8b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab9a191762TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2cf55b2da",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab9a191762TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail689e7c4a",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab9a191762TabLabel",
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
					"order": 4
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 4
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
					"order": 5
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
