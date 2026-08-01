define("ClientPage", ["ServiceHelper", "EmailHelper", "Client1PageResources", "CommunicationOptionsMixin"],
	function (ServiceHelper, EmailHelper, resources) {
	return {
		entitySchemaName: "Client",
		attributes: {
			"VirtualExecutive": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Employee"
			},
			"VirtualDate": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualInfo": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualPlan": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			//NPS Virtual Fields
			"NPSTitle": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"NPSOwner": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Contact"
			},
			"NPSPoint": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"ContactEmail": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
		},
		mixins: {
			CommunicationOptionsMixin: "Terrasoft.CommunicationOptionsMixin"
        },
		modules: /**SCHEMA_MODULES*/{
			"Indicator1ca308fc-d6a3-44df-a2b8-4e362c96b4fd": {
				"moduleId": "Indicator1ca308fc-d6a3-44df-a2b8-4e362c96b4fd",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator1ca308fc-d6a3-44df-a2b8-4e362c96b4fd",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatora3399460-fb6b-461d-a55f-9d3e0e7f45c5": {
				"moduleId": "Indicatora3399460-fb6b-461d-a55f-9d3e0e7f45c5",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatora3399460-fb6b-461d-a55f-9d3e0e7f45c5",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatora6219cf3-1d0b-4084-a954-f1d32e61f837": {
				"moduleId": "Indicatora6219cf3-1d0b-4084-a954-f1d32e61f837",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatora6219cf3-1d0b-4084-a954-f1d32e61f837",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator09c16440-7717-4b4c-add2-36f51f6955da": {
				"moduleId": "Indicator09c16440-7717-4b4c-add2-36f51f6955da",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator09c16440-7717-4b4c-add2-36f51f6955da",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator36351f5d-d113-474c-9ded-dbc64342e2c1": {
				"moduleId": "Indicator36351f5d-d113-474c-9ded-dbc64342e2c1",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator36351f5d-d113-474c-9ded-dbc64342e2c1",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator223c5f72-1d30-4000-8cbe-af81a9f608ae": {
				"moduleId": "Indicator223c5f72-1d30-4000-8cbe-af81a9f608ae",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator223c5f72-1d30-4000-8cbe-af81a9f608ae",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator19edf3db-ef0b-4c3c-9da7-80af749cf0bb": {
				"moduleId": "Indicator19edf3db-ef0b-4c3c-9da7-80af749cf0bb",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator19edf3db-ef0b-4c3c-9da7-80af749cf0bb",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator7456b7bb-da2f-4997-b96b-91c6380c5a6e": {
				"moduleId": "Indicator7456b7bb-da2f-4997-b96b-91c6380c5a6e",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator7456b7bb-da2f-4997-b96b-91c6380c5a6e",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorbb1d53b8-75e7-4639-8d75-e7ea808a2cff": {
				"moduleId": "Indicatorbb1d53b8-75e7-4639-8d75-e7ea808a2cff",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorbb1d53b8-75e7-4639-8d75-e7ea808a2cff",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator8d4cba4a-1936-4f34-a1c0-c97a610c7839": {
				"moduleId": "Indicator8d4cba4a-1936-4f34-a1c0-c97a610c7839",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator8d4cba4a-1936-4f34-a1c0-c97a610c7839",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatord527eab1-31a5-4293-be18-d27b5fd93f66": {
				"moduleId": "Indicatord527eab1-31a5-4293-be18-d27b5fd93f66",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatord527eab1-31a5-4293-be18-d27b5fd93f66",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator8fc798a9-17ba-4dab-b42b-825a597dccce": {
				"moduleId": "Indicator8fc798a9-17ba-4dab-b42b-825a597dccce",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator8fc798a9-17ba-4dab-b42b-825a597dccce",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator5f4cd670-867a-4da7-8bc3-5628316c63f7": {
				"moduleId": "Indicator5f4cd670-867a-4da7-8bc3-5628316c63f7",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator5f4cd670-867a-4da7-8bc3-5628316c63f7",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore871cd59-e386-4dea-b810-025e46a8612e": {
				"moduleId": "Indicatore871cd59-e386-4dea-b810-025e46a8612e",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore871cd59-e386-4dea-b810-025e46a8612e",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator05e006b7-4540-4b68-b0b9-b786e9cb099c": {
				"moduleId": "Indicator05e006b7-4540-4b68-b0b9-b786e9cb099c",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator05e006b7-4540-4b68-b0b9-b786e9cb099c",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator6646ac71-411e-4868-acbf-12234c9693d4": {
				"moduleId": "Indicator6646ac71-411e-4868-acbf-12234c9693d4",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator6646ac71-411e-4868-acbf-12234c9693d4",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator45108008-339d-4b88-bdb7-17e0569f43ff": {
				"moduleId": "Indicator45108008-339d-4b88-bdb7-17e0569f43ff",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator45108008-339d-4b88-bdb7-17e0569f43ff",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatordcd0dbcf-c1dd-4761-a1bd-431f785e8108": {
				"moduleId": "Indicatordcd0dbcf-c1dd-4761-a1bd-431f785e8108",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatordcd0dbcf-c1dd-4761-a1bd-431f785e8108",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator5656f742-f301-4735-8f50-2c8b687075f9": {
				"moduleId": "Indicator5656f742-f301-4735-8f50-2c8b687075f9",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator5656f742-f301-4735-8f50-2c8b687075f9",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator7967e3c5-d5f7-45d1-bcf5-9b1100bf5858": {
				"moduleId": "Indicator7967e3c5-d5f7-45d1-bcf5-9b1100bf5858",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator7967e3c5-d5f7-45d1-bcf5-9b1100bf5858",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator67c0904c-93f5-478f-a04a-b564f4ff197b": {
				"moduleId": "Indicator67c0904c-93f5-478f-a04a-b564f4ff197b",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator67c0904c-93f5-478f-a04a-b564f4ff197b",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator64d712ed-198a-49c8-aae7-aef4bce71816": {
				"moduleId": "Indicator64d712ed-198a-49c8-aae7-aef4bce71816",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator64d712ed-198a-49c8-aae7-aef4bce71816",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator814332fa-bb61-421b-999f-aa3356426fe5": {
				"moduleId": "Indicator814332fa-bb61-421b-999f-aa3356426fe5",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator814332fa-bb61-421b-999f-aa3356426fe5",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorddff31c7-0b82-4dc7-9bf4-15ae2be1f80a": {
				"moduleId": "Indicatorddff31c7-0b82-4dc7-9bf4-15ae2be1f80a",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorddff31c7-0b82-4dc7-9bf4-15ae2be1f80a",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator825309aa-2722-42c7-9bf1-bd6aea4e83a4": {
				"moduleId": "Indicator825309aa-2722-42c7-9bf1-bd6aea4e83a4",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator825309aa-2722-42c7-9bf1-bd6aea4e83a4",
							"recordId": "7062797d-b832-4036-bb45-e02c2eea8690",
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
				"entitySchemaName": "ClientFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Client"
				}
			},
			"ClientCheckDetail": {
				"schemaName": "ClientCheckDetail",
				"entitySchemaName": "ClientCheck",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ProposalsDetail": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ClaimsDetail": {
				"schemaName": "ClaimsDetail",
				"entitySchemaName": "Claim",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail88e9d9d9": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Cleint",
					"masterColumn": "Id"
				}
			},
			"ExpensesDetail": {
				"schemaName": "ExpensesDetail",
				"entitySchemaName": "Expenses",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ClientNPSDetail": {
				"schemaName": "ClientNPSDetail",
				"entitySchemaName": "ClientNPS",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"AddressBookDetail": {
				"schemaName": "AddressBookDetail",
				"entitySchemaName": "AddressBook",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"RecipientListDetail": {
				"schemaName": "RecipientListDetail",
				"entitySchemaName": "RecipientList",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ContractDetailV1": {
				"schemaName": "ContractDetailV1",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"MandateContractDetail": {
				"schemaName": "MandateContractDetail",
				"entitySchemaName": "MandateContract",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetaileb812fd8": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Cleint",
					"masterColumn": "Id"
				}
			},
			"ClaimsDetail322fb581": {
				"schemaName": "ClaimsDetail",
				"entitySchemaName": "Claim",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Email": {
				"875d33ed-be54-43cd-aaf4-1fd06e01562b": {
					"uId": "875d33ed-be54-43cd-aaf4-1fd06e01562b",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "Email"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contact"
							}
						}
					]
				}
			},
			"Delete2": {
				"21320a02-574b-49b6-bba2-e457c4339f40": {
					"uId": "21320a02-574b-49b6-bba2-e457c4339f40",
					"enabled": true,
					"removed": true,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "LoyatyCard",
							"attributePath": "NumberPurchases"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "LoyatyCard"
							}
						}
					]
				}
			},
			"Discount": {
				"ab58bccb-5af8-4e8a-91d6-856a4bec7b2a": {
					"uId": "ab58bccb-5af8-4e8a-91d6-856a4bec7b2a",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "LoyatyCard",
							"attributePath": "Discount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "LoyatyCard"
							}
						}
					]
				}
			},
			"TotalCustomerPurchases": {
				"b80fe9f5-3fe7-4ce4-9e4d-4c1e0ecab531": {
					"uId": "b80fe9f5-3fe7-4ce4-9e4d-4c1e0ecab531",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "LoyatyCard",
							"attributePath": "NumberPurchases"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "LoyatyCard"
							}
						}
					]
				}
			},
			"CustomerDiscountLevel": {
				"cb195e4c-b2c9-4b9e-b034-38f4e50f65e4": {
					"uId": "cb195e4c-b2c9-4b9e-b034-38f4e50f65e4",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "LoyatyCard",
							"attributePath": "LevelCard"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "LoyatyCard"
							}
						}
					]
				}
			},
			"Owner": {
				"10ba5693-e32f-4204-8a5c-4fef16fec142": {
					"uId": "10ba5693-e32f-4204-8a5c-4fef16fec142",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "Owner"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contact"
							}
						}
					]
				}
			},
			"Account": {
				"3cbd04e1-fbd8-4d00-9f93-2971656c2e14": {
					"uId": "3cbd04e1-fbd8-4d00-9f93-2971656c2e14",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "Account"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contact"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);

				var contactESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});
				contactESQ.addColumn("Email");

				contactESQ.getEntity(this.get("Contact"), function (result) {
                    if (result.success) {
						this.set("ContactEmail", result?.entity?.values?.Email);
                    }
                }, this);
            },

			getIsNPSPublishButtonVisible: function () {
				return this.get("NPSTitle")?.length > 0 &&
					this.get("NPSPoint")?.length > 0 &&
					this.get("NPSOwner")?.value &&
					!this.isAddMode();
            },

			onNPSPublishClick: function () {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ClientNPS"
				});

				insert.setParameterValue("Name", this.get("NPSTitle"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("NPSPoint", this.get("NPSPoint"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Owner", this.get("NPSOwner"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Client", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				
				insert.execute(function (result) {
					this.set("NPSTitle", undefined);
					this.set("NPSPoint", undefined);
					this.set("NPSOwner", undefined);

					this.reloadEntity();
                }, this);
			},

			onCreateOpportunityButtonClick: function () {
				config = {
					serviceName: "OpportunitiesCreatorService",
					methodName: "CreateOpportunityForClient",
					data: {
						clientId: this.get("Id"),
						clientName: this.get("Name")
					},
					callback: function (response) {
						if (response.CreateOpportunityForClientResult.IsSuccess) {
							Terrasoft.showMessage(response.CreateOpportunityForClientResult.Response);
							this.reloadEntity();
						}
						else
							Terrasoft.showErrorMessage(response.CreateOpportunityForClientResult.Response);
					},
					scope: this
				}

				ServiceHelper.callService(config);
            },

			onClientCheckPublishClick: function () {
				var self = this;
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ClientCheck"
				});
				insert.setParameterValue("Client", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Executive", this.get("VirtualExecutive") ? this.get("VirtualExecutive") : null, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Contact", this.get("Contact") ? this.get("Contact") : null, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Date", this.get("VirtualDate") ? this.get("VirtualDate") : null, this.Terrasoft.DataValueType.DATE);
				insert.setParameterValue("Info", this.get("VirtualInfo") ? this.get("VirtualInfo") : null, this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Plan", this.get("VirtualPlan") ? this.get("VirtualPlan") : null, this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Name", this.get("Name") ? this.get("Name") : null, this.Terrasoft.DataValueType.TEXT);
				insert.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Success);
						//console.log(this.details);
						self.updateDetail({ "detail": "ClientCheckDetail" });
					}
				}, this);
			},

			getRelatedRecordConfig: function (email) {
				return {
					schemaName: this.entitySchemaName,
					recordId: this.$Id,
					emailWithName: Ext.String.format("{0} <{1}>", this.$Contact.displayValue, email)
				};
			},

			_openEmailPageWithValues: function (emailConfig, callback) {
				this._openEmailCard(emailConfig, callback);
				return true;
			},
			//save: function () {
			//	this.statusCheck();
			//	this.callParent(arguments);				
			//},
			//statusCheck: function () {
			//	var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
			//		rootSchemaName: "Contract"
			//	});

			//	var filter = this.Terrasoft.createColumnFilterWithParameter(
			//		this.Terrasoft.ComparisonType.EQUAL,
			//		"Client",
			//		this.get("Id")
			//	);

			//	esq.filters.addItem(filter);

			//	esq.addColumn("Status");
			//	esq.addColumn("StartDate");

			//	esq.getEntityCollection(function (response) {
			//		if (response && response.success) {
			//			if (response.collection.collection.items.length > 0) {

			//				var isActive = false;
			//				var isOverdue = false;

			//				response.collection.each(function (item) {
			//					if (item.get("Status").value == "6aa25248-10b2-4752-95d4-8fc0c167bd81") {
			//						isActive = true;
			//					}

			//					var startDate = item.get("StartDate");
			//					var startYear = startDate.getYear();
			//					var startMonth = startDate.getMonth();

			//					var currentDate = new Date();
			//					var currentYear = currentDate.getYear();
			//					var currentMonth = currentDate.getMonth();

			//					if (startYear < currentYear) {
			//						isOverdue = true;
			//					}
			//					else if (startYear == currentYear) {
			//						if (startMonth < currentMonth) {
			//							isOverdue = true;
			//						}
			//					}
			//				});

			//				if (isActive) {
			//					this.statusChange("7d71b66a-2ab8-4934-9551-2ea36689bd43");
			//				}
			//				else if (isActive && isOverdue) {
			//					this.statusChange("aff2144c-ff73-4388-9955-0ca885077e6d");
			//				}
			//			}
			//			else {
			//				this.statusChange("aff2144c-ff73-4388-9955-0ca885077e6d");
			//			}
			//		}
			//	}, this);
			//},
			//statusChange: function (id) {
			//	var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
			//		rootSchemaName: "ContractStatus"
			//	});

			//	esq.getEntity(id, function (result) {
			//		if (result.success) {
			//			const entity = result.entity;
			//			this.set("ClientStatus", { value: entity.Id, displayValue: entity.displayname });	
			//		}
			//	}, this);
   //         }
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
				"name": "ClientType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ClientType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ClientStatus",
					"enabled": true,
					"contentType": 3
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
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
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
				"name": "Email",
				"values": {
					"showValueAsLink": true,
					"href": {
						"bindTo": "Email",
						"bindConfig": {
							"converter": "getLinkValue"
						}
					},
					"linkclick": {
						"bindTo": "sendEmail"
					},
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"contentType": 3,
					"enabled": true,
					"bindTo": "Email",
					"controlConfig": {
						"autocomplete": "4a474877-988c-40d8-aa95-210e50d8377f"
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "OldNumberClient",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "OldNumberClient",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "LOOKUP860dac5b-448c-44ce-99d6-afa90417fde4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "LoyatyCard",
					"enabled": false,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "LOOKUP1ea3a61d-bb35-4e29-8638-55f945de52a3",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "RetentionPlan",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Tab8cc3dcf6TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8cc3dcf6TabLabelTabCaption"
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
				"name": "ContractDetailV1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail88e9d9d9",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProposalsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ClaimsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "MandateContractDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab8cc3dcf6TabLabelGroupbf8e5a11",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8cc3dcf6TabLabelGroupbf8e5a11GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab8cc3dcf6TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab8cc3dcf6TabLabelGroupbf8e5a11",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Indicator1ca308fc-d6a3-44df-a2b8-4e362c96b4fd",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 0,
						"row": 0,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Indicatora3399460-fb6b-461d-a55f-9d3e0e7f45c5",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 8,
						"row": 0,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Indicatora6219cf3-1d0b-4084-a954-f1d32e61f837",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 16,
						"row": 0,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Indicator09c16440-7717-4b4c-add2-36f51f6955da",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 0,
						"row": 4,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Indicator36351f5d-d113-474c-9ded-dbc64342e2c1",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 8,
						"row": 4,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Indicator223c5f72-1d30-4000-8cbe-af81a9f608ae",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 16,
						"row": 4,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Indicator19edf3db-ef0b-4c3c-9da7-80af749cf0bb",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 0,
						"row": 8,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Indicator7456b7bb-da2f-4997-b96b-91c6380c5a6e",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 8,
						"row": 8,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Indicatorbb1d53b8-75e7-4639-8d75-e7ea808a2cff",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 16,
						"row": 8,
						"layoutName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab8cc3dcf6TabLabelGridLayout108697fc",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab1334216aTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab1334216aTabLabelTabCaption"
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
				"name": "ExpensesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab1334216aTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingsDetaileb812fd8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab1334216aTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClaimsDetail322fb581",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab1334216aTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab34f945a2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab34f945a2TabLabelTabCaption"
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
				"name": "NPSParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NPSParametersTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": [],
					"tools": []
				},
				"parentName": "Tab34f945a2TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NPSParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "NPSParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NPSTitle",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "NPSParametersTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.NPSTitleCaption"
					}
				},
				"parentName": "NPSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NPSOwner",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "NPSParametersTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.NPSOwnerCaption"
					}
				},
				"parentName": "NPSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NPSPoint",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 13,
						"row": 1,
						"layoutName": "NPSParametersTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.NPSPointCaption"
					}
				},
				"parentName": "NPSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NPSPublishButton",
				"values": {
					"itemType": 5,
					"style": "blue",
					"click": {
						"bindTo": "onNPSPublishClick"
					},
					"visible": {
						"bindTo": "getIsNPSPublishButtonVisible"
					},
					"caption": {
						"bindTo": "Resources.Strings.NPSPublishButtonCaption"
					}
				},
				"parentName": "NPSParametersTabLabelGroup",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientNPSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab34f945a2TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabdca301b7TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdca301b7TabLabelTabCaption"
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
				"name": "Tabdca301b7TabLabelGroupb8ab2779",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdca301b7TabLabelGroupb8ab2779GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabdca301b7TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabdca301b7TabLabelGroupb8ab2779",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TotalCustomerPurchases5c305bab-2f3f-4f02-8de1-56f8df06e53d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabdca301b7TabLabelGridLayout04d1eff6"
					},
					"bindTo": "TotalCustomerPurchases"
				},
				"parentName": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ItRemainsBuyUntil594f1a50-91b9-4cc3-a75e-5af12ba01e03",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabdca301b7TabLabelGridLayout04d1eff6"
					},
					"bindTo": "NextDiscountLevel",
					"enabled": true
				},
				"parentName": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Discount5b6ef645-3c06-4efa-ae7c-8043f9ebebfd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabdca301b7TabLabelGridLayout04d1eff6"
					},
					"bindTo": "Discount"
				},
				"parentName": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "CustomerDiscountLevel0dc4862d-cd66-4cbb-9779-f74cec3e8677",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabdca301b7TabLabelGridLayout04d1eff6"
					},
					"bindTo": "CustomerDiscountLevel"
				},
				"parentName": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "RetentionPlan26ffb3b3-c8ef-4156-990d-4916b6573c15",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabdca301b7TabLabelGridLayout04d1eff6"
					},
					"bindTo": "RetentionPlan"
				},
				"parentName": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LoyatyCarddc85bac3-3cfd-44ab-a4a5-7bb7c6e1c034",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabdca301b7TabLabelGridLayout04d1eff6"
					},
					"bindTo": "LoyatyCard"
				},
				"parentName": "Tabdca301b7TabLabelGridLayout04d1eff6",
				"propertyName": "items",
				"index": 5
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
			},
			{
				"operation": "insert",
				"name": "TabCheckTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabClientCheckTabLabelTabCaption"
					},
					"items": [],
					"order": 6
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "TabCheckTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabCheckTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabCheckTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabCheckTabLabelGridLayoutab905bd7",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabCheckTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckPublishButton",
				"values": {
					"layout": {
						"colSpan": 2,
						"rowSpan": 1,
						"column": 21,
						"row": 0,
						"layoutName": "ClientCheckGroupLayout"
					},
					"itemType": 5,
					"style": "green",
					"click": {
						"bindTo": "onClientCheckPublishClick"
					},
					"caption": "PUBLISH"
				},
				"parentName": "TabCheckTabLabelGridLayoutab905bd7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "VirtualExecutive",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Executive",
					"contentType": 3,
					"bindTo": "VirtualExecutive"
				},
				"parentName": "TabCheckTabLabelGridLayoutab905bd7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CreateOpportunityButton",
				"values": {
					"layout": {
						"colSpan": 2,
						"rowSpan": 1,
						"column": 21,
						"row": 1,
						"layoutName": "ClientCheckGroupLayout"
					},
					"itemType": 5,
					"style": "green",
					"click": {
						"bindTo": "onCreateOpportunityButtonClick"
					},
					"caption": {
						"bindTo": "Resources.Strings.CreateOpportunityButton"
					}
				},
				"parentName": "TabCheckTabLabelGridLayoutab905bd7",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "VirtualDate",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Date"
				},
				"parentName": "TabCheckTabLabelGridLayoutab905bd7",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VirtualInfo",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Info"
				},
				"parentName": "TabCheckTabLabelGridLayoutab905bd7",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "VirtualPlan",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 3,
						"column": 0,
						"row": 3,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Plan",
					"contentType": 0
				},
				"parentName": "TabCheckTabLabelGridLayoutab905bd7",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ClientCheckDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabCheckTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab28f6e65eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab28f6e65eTabLabelTabCaption"
					},
					"items": [],
					"order": 7
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "AddressBookDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab28f6e65eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RecipientListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab28f6e65eTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "merge",
				"name": "TimelineTab",
				"values": {
					"order": 8
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
