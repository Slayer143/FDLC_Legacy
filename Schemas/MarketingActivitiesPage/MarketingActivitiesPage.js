define("MarketingActivitiesPage", ["FDLCConstants"], function (constants) {
    return {
        entitySchemaName: "MarketingActivities",
        properties: {
            enableFieldsArray:
                [
                    "IsEvent",
                    "IsYouTube",
                    "IsFacebook",
                    "IsSurvey",
                    "IsPost",
                    "IsSMS",
                    "IsEmail",
                    "IsReels"
                ],

            instagramVirualFieldsMap:
                [
                    ["InstagramReelsCommentsCount", "InstagramReelsCommentsCountVirtual"],
                    ["InstagramReelsLikesCount", "InstagramReelsLikesCountVirtual"],
                    ["InstagramReelsPlaysCount", "InstagramReelsPlaysCountVirtual"],
                    ["InstagramReelsReachCount", "InstagramReelsReachCountVirtual"],
                    ["InstagramReelsSavedCount", "InstagramReelsSavedCountVirtual"],
                    ["InstagramReelsSharesCount", "InstagramReelsSharesCountVirtual"],
                    ["InstagramReelsTotalInteractionsCount", "InstagramReelsTotalInteractionsCountVirtual"],
                ],

            facebookVirualFieldsMap:
                [
                    ["FacebookReelsUniqueClicksCount", "FacebookReelsUniqueClicksCountVirtual"],
                    ["FacebookReelsCommentsCount", "FacebookReelsCommentsCountVirtual"],
                    ["FacebookReelsLikesCount", "FacebookReelsLikesCountVirtual"],
                    ["FacebookReelsReactionsByTypeCount", "FacebookReelsReactionsByTypeCountVirtual"],
                    ["FacebookReelsSharesCount", "FacebookReelsSharesCountVirtual"]
                ],
        },
        attributes: {
            "IsReelsEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsEmailEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsSMSEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsPostEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsSurveyEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsFacebookEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsYouTubeEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            "IsEventEnabled": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": true
            },

            //Instagram reels analytics
            "InstagramReelsCommentsCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "InstagramReelsLikesCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "InstagramReelsPlaysCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "InstagramReelsReachCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "InstagramReelsSavedCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "InstagramReelsSharesCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "InstagramReelsTotalInteractionsCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },

            //Facebook reels analytics
            "FacebookReelsUniqueClicksCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "FacebookReelsCommentsCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "FacebookReelsLikesCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "FacebookReelsReactionsByTypeCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            },
            "FacebookReelsSharesCountVirtual": {
                "dataValueType": Terrasoft.DataValueType.INTEGER,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": 0
            }
        },
        modules: /**SCHEMA_MODULES*/{
			"Indicatorbe37a215-748c-478e-9b02-a0d7145eddb7": {
				"moduleId": "Indicatorbe37a215-748c-478e-9b02-a0d7145eddb7",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorbe37a215-748c-478e-9b02-a0d7145eddb7",
							"recordId": "8fac0412-522c-41dd-9f1f-f6bd707ba3e7",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatora49298da-e417-44c7-bb3e-55089ccb7fad": {
				"moduleId": "Indicatora49298da-e417-44c7-bb3e-55089ccb7fad",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatora49298da-e417-44c7-bb3e-55089ccb7fad",
							"recordId": "8fac0412-522c-41dd-9f1f-f6bd707ba3e7",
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
				"entitySchemaName": "MarketingActivitiesFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "MarketingActivities"
				}
			},
			"VisaDetailV2": {
				"schemaName": "VisaDetailV2",
				"entitySchemaName": "MarketingActivitiesVisa",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "MarketingActivities"
				}
			},
			"KnowledgeBaseArticleDetailce8ad916": {
				"schemaName": "KnowledgeBaseArticleDetail",
				"entitySchemaName": "KnowledgeBase",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Owner"
				}
			},
			"MarketingActivitiesDetaildca571ff": {
				"schemaName": "MarketingActivitiesDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "RootMarketingActivities",
					"masterColumn": "Id"
				}
			},
			"EventAudienceContactDetail350a1e4d": {
				"schemaName": "EventAudienceContactDetail",
				"entitySchemaName": "EventAudienceContact",
				"filter": {
					"detailColumn": "Events",
					"masterColumn": "Event"
				}
			},
			"AddressBookEmailDetailf4416581": {
				"schemaName": "AddressBookEmailDetail",
				"entitySchemaName": "AddressBookEmail",
				"filter": {
					"detailColumn": "AddressBook",
					"masterColumn": "Id"
				}
			},
			"ResponseDetaila4e187cb": {
				"schemaName": "ResponseDetail",
				"entitySchemaName": "Response",
				"filter": {
					"detailColumn": "Survey",
					"masterColumn": "Survey"
				}
			},
			"LeadsDetail97cf7286": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Survey",
					"masterColumn": "Survey"
				}
			},
			"ExpensesDetail4ff55a4e": {
				"schemaName": "ExpensesDetail",
				"entitySchemaName": "Expenses",
				"filter": {
					"detailColumn": "MarketingActivities",
					"masterColumn": "Id"
				}
			},
			"BusinessTripsDetail6946a5a6": {
				"schemaName": "BusinessTripsDetail",
				"entitySchemaName": "BusinessTrips",
				"filter": {
					"detailColumn": "MarketingActivities",
					"masterColumn": "Id"
				}
			},
			"LeadsDetail761333f0": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Post",
					"masterColumn": "Post"
				}
			},
			"LeadsDetail04986d44": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "MarketingActivities",
					"masterColumn": "Id"
				}
			},
			"FacebookLeadDetail715ea246": {
				"schemaName": "FacebookLeadDetail",
				"entitySchemaName": "FacebookLead",
				"filter": {
					"detailColumn": "FacebookForm",
					"masterColumn": "FacebookForm"
				}
			},
			"ActivityDetailV2884014d5": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "MarketingActivities",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
        businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"EmailMarketingTabLabel": {
				"fde32f79-82dc-413d-9003-0d434c5c1384": {
					"uId": "fde32f79-82dc-413d-9003-0d434c5c1384",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "138d5cb2-cd17-4581-93a4-f0afba09e7c0",
								"dataValueType": 10
							}
						}
					]
				},
				"f4b6b992-9613-4871-94a2-e906d4b3675a": {
					"uId": "f4b6b992-9613-4871-94a2-e906d4b3675a",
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
								"attribute": "IsEmail"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"SurveyTabLabel": {
				"5842e40a-af17-43c2-9c31-dd478046515c": {
					"uId": "5842e40a-af17-43c2-9c31-dd478046515c",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "366be5a5-9fda-4ade-9fc7-4ecdaa614317",
								"dataValueType": 10
							}
						}
					]
				},
				"652c8355-e01f-4996-95ac-0774c8b509f4": {
					"uId": "652c8355-e01f-4996-95ac-0774c8b509f4",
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
								"attribute": "IsSurvey"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"SMSTabLabel": {
				"3422fbfc-cad1-43f8-bbef-80824a87212d": {
					"uId": "3422fbfc-cad1-43f8-bbef-80824a87212d",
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
								"attribute": "IsSMS"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"FacebookTabLabel": {
				"8e7f29d6-f238-4518-8dd2-1f057a3b1124": {
					"uId": "8e7f29d6-f238-4518-8dd2-1f057a3b1124",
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
								"attribute": "IsFacebook"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"YouTubeTabLabel": {
				"411e883f-d777-4b9e-8a6d-4681184aed9a": {
					"uId": "411e883f-d777-4b9e-8a6d-4681184aed9a",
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
								"attribute": "IsYouTube"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"PostsTabLabel": {
				"994bca0d-b4f9-4a20-8273-f79468016bd4": {
					"uId": "994bca0d-b4f9-4a20-8273-f79468016bd4",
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
								"attribute": "IsPost"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"CarryOverCostsWithoutVAT": {
				"5438f961-4335-46e3-b4e8-958971091d3a": {
					"uId": "5438f961-4335-46e3-b4e8-958971091d3a",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 6,
							"formula": {
								"type": 0,
								"dataType": 6,
								"operatorType": 1,
								"leftExpression": {
									"type": 1,
									"dataType": 6,
									"operandType": 1,
									"columnPath": "PlannedBudgetOutVAT",
									"columnOperandType": 0
								},
								"rightExpression": {
									"type": 1,
									"dataType": 6,
									"operandType": 1,
									"columnPath": "ActualBudgetWithVAT",
									"columnOperandType": 0
								},
								"arithmeticOperatorType": 1
							}
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "ActualBudgetWithVAT"
							}
						}
					]
				}
			},
			"CarryOverCostsWithVAT": {
				"bc9a3d4f-7983-4afb-8c92-09e112b35c3b": {
					"uId": "bc9a3d4f-7983-4afb-8c92-09e112b35c3b",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 6,
							"formula": {
								"type": 0,
								"dataType": 6,
								"operatorType": 1,
								"leftExpression": {
									"type": 1,
									"dataType": 6,
									"operandType": 1,
									"columnPath": "PlannedBudgetWithVAT",
									"columnOperandType": 0
								},
								"rightExpression": {
									"type": 1,
									"dataType": 6,
									"operandType": 1,
									"columnPath": "ActualBudgetWithsVAT",
									"columnOperandType": 0
								},
								"arithmeticOperatorType": 1
							}
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "ActualBudgetWithsVAT"
							}
						}
					]
				}
			},
			"FacebookPage": {
				"07aa1946-efc8-4ff0-8fbf-bb7e1fe1b510": {
					"uId": "07aa1946-efc8-4ff0-8fbf-bb7e1fe1b510",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "FacebookForm",
							"attributePath": "FacebookPage"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookForm"
							}
						}
					]
				}
			},
			"FormStatus": {
				"4074c3df-ae6a-40a4-8bd9-1bcbb409604d": {
					"uId": "4074c3df-ae6a-40a4-8bd9-1bcbb409604d",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "FacebookForm",
							"attributePath": "FacebookFormStatus"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookForm"
							}
						}
					]
				}
			},
			"LeadsCount": {
				"a2cbc834-b23b-4802-b00f-fc2f44deba92": {
					"uId": "a2cbc834-b23b-4802-b00f-fc2f44deba92",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "FacebookForm",
							"attributePath": "LeadsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookForm"
							}
						}
					]
				}
			},
			"CreationDate": {
				"56ff049a-772c-49ef-8893-af3bb4eae53a": {
					"uId": "56ff049a-772c-49ef-8893-af3bb4eae53a",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "FacebookForm",
							"attributePath": "FacebookCreationDate"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookForm"
							}
						}
					]
				}
			},
			"SendDate": {
				"fdb963c7-f4c5-4b1d-a61f-6615782dd962": {
					"uId": "fdb963c7-f4c5-4b1d-a61f-6615782dd962",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "SendDate"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				},
				"7a14580d-7c2d-4410-b80e-57302bdf95e6": {
					"uId": "7a14580d-7c2d-4410-b80e-57302bdf95e6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "SendDate"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"ReelsTabLabel": {
				"71ab3b69-54c1-4e1a-a4c2-9a595f62cc39": {
					"uId": "71ab3b69-54c1-4e1a-a4c2-9a595f62cc39",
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
								"attribute": "IsReels"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"InstagramReelsAnalyticsTabLabelGroup": {
				"f76cf01d-9e81-4b4b-aea1-4a9fb30570f9": {
					"uId": "f76cf01d-9e81-4b4b-aea1-4a9fb30570f9",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsCommentsCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsLikesCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsPlaysCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsReachCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsSavedCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsSharesCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramReelsTotalInteractionsCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						}
					]
				}
			},
			"FacebookReelsAnalyticsTabLabelGroup": {
				"ae896e50-be85-431b-aa09-b7fd3103a5b2": {
					"uId": "ae896e50-be85-431b-aa09-b7fd3103a5b2",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookReelsCommentsCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookReelsLikesCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookReelsReactionsByTypeCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookReelsSharesCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						},
						{
							"comparisonType": 7,
							"leftExpression": {
								"type": 1,
								"attribute": "FacebookReelsUniqueClicksCountVirtual"
							},
							"rightExpression": {
								"type": 0,
								"value": 0,
								"dataValueType": 4
							}
						}
					]
				}
			},
			"CampaignActivityType": {
				"2cdba55b-96c9-41cd-98bc-783af957e8cd": {
					"uId": "2cdba55b-96c9-41cd-98bc-783af957e8cd",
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
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"TotalCompletionRate": {
				"6121eee7-a87f-450f-92aa-c839daf30954": {
					"uId": "6121eee7-a87f-450f-92aa-c839daf30954",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Survey",
							"attributePath": "TotalCompletionRate"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Survey"
							}
						}
					]
				}
			},
			"TotalViews": {
				"04c71748-e719-4746-b21e-b9a319608499": {
					"uId": "04c71748-e719-4746-b21e-b9a319608499",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Survey",
							"attributePath": "TotalViews"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Survey"
							}
						}
					]
				}
			},
			"TotalResponses": {
				"f8ba4dcd-b544-4351-813f-e98bf7fc79df": {
					"uId": "f8ba4dcd-b544-4351-813f-e98bf7fc79df",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Survey",
							"attributePath": "TotalResponses"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Survey"
							}
						}
					]
				}
			},
			"SurveyStartsCount": {
				"2ab8a7f2-0a8b-41d5-9e94-6d76bed336d6": {
					"uId": "2ab8a7f2-0a8b-41d5-9e94-6d76bed336d6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Survey",
							"attributePath": "SurveyStartsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Survey"
							}
						}
					]
				}
			},
			"TimeToComplete": {
				"ccca165c-22f7-4480-aeda-3fefdd073de0": {
					"uId": "ccca165c-22f7-4480-aeda-3fefdd073de0",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Survey",
							"attributePath": "TimeToComplete"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Survey"
							}
						}
					]
				}
			},
			"AllEmailsQuantity": {
				"835c1fa6-04ca-4c9f-ad4e-1f334f07c930": {
					"uId": "835c1fa6-04ca-4c9f-ad4e-1f334f07c930",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "AllEmailsQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"TariffEmailsQuantity": {
				"9abdccb0-718c-4a75-a93c-5e729cc9d482": {
					"uId": "9abdccb0-718c-4a75-a93c-5e729cc9d482",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "TariffEmailsQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"PaidEmailsQuantity": {
				"67f0d4c1-4a38-4f66-8821-51b256ad0d0b": {
					"uId": "67f0d4c1-4a38-4f66-8821-51b256ad0d0b",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "PaidEmailsQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"DeliveredTimes": {
				"da129679-c1a9-4599-a4bd-cece282d6112": {
					"uId": "da129679-c1a9-4599-a4bd-cece282d6112",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "DeliveredTimesQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"Sent": {
				"5c7886b1-a6ef-4586-b553-786f7c845a38": {
					"uId": "5c7886b1-a6ef-4586-b553-786f7c845a38",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "SentTimesQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				},
				"7e49372c-8995-43ff-b5c2-ec9304e840b6": {
					"uId": "7e49372c-8995-43ff-b5c2-ec9304e840b6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "SentTimesQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				},
				"dc09e7dc-5671-4c70-b8a3-90ada29859f5": {
					"uId": "dc09e7dc-5671-4c70-b8a3-90ada29859f5",
					"enabled": true,
					"removed": true,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "SentCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"Opening": {
				"8a86245a-e2d9-44bb-80b3-0c17abe95dda": {
					"uId": "8a86245a-e2d9-44bb-80b3-0c17abe95dda",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "OpeningTimesQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"LinkRedirects": {
				"00feda68-3183-473c-aafd-6b5c5fde081e": {
					"uId": "00feda68-3183-473c-aafd-6b5c5fde081e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "LinkRedirectsQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"Errors": {
				"ccab7f48-f2c2-4f5f-9c13-2e16468122b1": {
					"uId": "ccab7f48-f2c2-4f5f-9c13-2e16468122b1",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "EmailMarketing2",
							"attributePath": "ErrorsQuantity"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "EmailMarketing2"
							}
						}
					]
				}
			},
			"ChannelTitle": {
				"1c88fa22-9dd1-4ec0-b4f4-7e3373832f5c": {
					"uId": "1c88fa22-9dd1-4ec0-b4f4-7e3373832f5c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "ChannelTitle"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"PostCreationDate": {
				"2b526272-6bc0-4351-b97d-1c3d0e0e1258": {
					"uId": "2b526272-6bc0-4351-b97d-1c3d0e0e1258",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "CreatedOn"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"Views": {
				"477cc475-02af-4e67-8edf-dd57a0de2ce0": {
					"uId": "477cc475-02af-4e67-8edf-dd57a0de2ce0",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "ViewsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"Shares": {
				"d7fc803f-817e-472c-a78a-51b799f83bed": {
					"uId": "d7fc803f-817e-472c-a78a-51b799f83bed",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "SharesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"Likes": {
				"d218b854-b521-4ad8-91ec-73cc8bccd0de": {
					"uId": "d218b854-b521-4ad8-91ec-73cc8bccd0de",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "LikesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"Dislikes": {
				"f4a91344-2700-4e24-a5d6-1689400fbc56": {
					"uId": "f4a91344-2700-4e24-a5d6-1689400fbc56",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "DislikesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"Comments": {
				"67b50553-4ee3-4bba-8c75-c0d80ecdde3d": {
					"uId": "67b50553-4ee3-4bba-8c75-c0d80ecdde3d",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "CommentsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"EstimatedMinutesWatched": {
				"7657c777-5048-4d34-b591-e6b72b5f1e93": {
					"uId": "7657c777-5048-4d34-b591-e6b72b5f1e93",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "EstimatedMinutesWatched"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"AverageViewPercentage": {
				"af58f8ac-d7a8-4d3d-b76c-3be6c2b9f04e": {
					"uId": "af58f8ac-d7a8-4d3d-b76c-3be6c2b9f04e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "AverageViewPercentage"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"AverageViewDuration": {
				"2cdb168a-ffbf-4c16-b42f-12b37b461b8d": {
					"uId": "2cdb168a-ffbf-4c16-b42f-12b37b461b8d",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "AverageViewDuration"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"SubscribersGained": {
				"47c5ee1d-2217-4e2e-b5f3-1bb952a6622a": {
					"uId": "47c5ee1d-2217-4e2e-b5f3-1bb952a6622a",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "SubscribersGained"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"SubscribersLost": {
				"5171576b-df90-46b9-8fc6-b81f5ca19a74": {
					"uId": "5171576b-df90-46b9-8fc6-b81f5ca19a74",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "SubscribersLost"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"VideosAddedPlaylists": {
				"218fbea2-2592-4ab7-9892-18b7682dacc0": {
					"uId": "218fbea2-2592-4ab7-9892-18b7682dacc0",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "VideosAddedToPlaylists"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"VideosRemovedFrom": {
				"a7ed7f3a-51ef-46f4-90ca-b7948d1293c2": {
					"uId": "a7ed7f3a-51ef-46f4-90ca-b7948d1293c2",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "YouTube",
							"attributePath": "VideosRemovedFromPlaylists"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "YouTube"
							}
						}
					]
				}
			},
			"Tab2e3b2041TabLabel": {
				"fbf3fca8-7731-485e-9edb-82c82d775a59": {
					"uId": "fbf3fca8-7731-485e-9edb-82c82d775a59",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "IsEvent"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				},
				"73447345-e8d0-41e3-b5cd-ec373dee6ff8": {
					"uId": "73447345-e8d0-41e3-b5cd-ec373dee6ff8",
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
								"attribute": "EventBoolean"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				}
			},
			"EventStartDate": {
				"92262a33-4ef4-47b8-be4a-4b1dc0ac4264": {
					"uId": "92262a33-4ef4-47b8-be4a-4b1dc0ac4264",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "StartDate"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"EventEndDate": {
				"dd92a8ce-4cae-44b6-9c36-e5285fcc1feb": {
					"uId": "dd92a8ce-4cae-44b6-9c36-e5285fcc1feb",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "EndDate"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"Goal": {
				"d89f9b48-4921-4419-9ce4-9419e8e336d7": {
					"uId": "d89f9b48-4921-4419-9ce4-9419e8e336d7",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "Goal"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"Industry": {
				"3d4ec97c-81a5-4029-bc9d-1649950282f9": {
					"uId": "3d4ec97c-81a5-4029-bc9d-1649950282f9",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "Industry"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"Territory2": {
				"befe637d-9148-434c-a216-c909c92741a8": {
					"uId": "befe637d-9148-434c-a216-c909c92741a8",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "Territory"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"EventManual": {
				"26d224ee-4a58-47d5-bd27-9c35cdad1c95": {
					"uId": "26d224ee-4a58-47d5-bd27-9c35cdad1c95",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "EventManual"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"InstagramCommentsCount": {
				"3295ad43-22da-463f-be79-86ff15882c3f": {
					"uId": "3295ad43-22da-463f-be79-86ff15882c3f",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramCommentsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"GKInstagramEngagementCount": {
				"43b28c1d-6622-4182-9d41-4f0c0209377f": {
					"uId": "43b28c1d-6622-4182-9d41-4f0c0209377f",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramEngagementCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"InstagramSavesCount": {
				"41585f91-2576-40c3-b255-fbd372394760": {
					"uId": "41585f91-2576-40c3-b255-fbd372394760",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramSaveCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"InstagramUsername": {
				"3cb1514b-4a7a-478d-a95d-960c0f159814": {
					"uId": "3cb1514b-4a7a-478d-a95d-960c0f159814",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramUsername"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "InstagramUsername"
							}
						}
					]
				}
			},
			"InstagramReachCount": {
				"9f083360-5500-4c44-b946-5e38714e0727": {
					"uId": "9f083360-5500-4c44-b946-5e38714e0727",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramReachCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"InstagramLikesCount": {
				"9efe671e-8f11-484f-a57d-934582f2430e": {
					"uId": "9efe671e-8f11-484f-a57d-934582f2430e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramLikesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"InstagramImpressionsCoint": {
				"78ba820d-8a77-4b9a-af1e-7fd901e51dc1": {
					"uId": "78ba820d-8a77-4b9a-af1e-7fd901e51dc1",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "InstagramImpressionsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookCommentsCount": {
				"28b472cc-3a74-440d-9ee3-c94a87b85463": {
					"uId": "28b472cc-3a74-440d-9ee3-c94a87b85463",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookCommentsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookEngagedUsersCount": {
				"444a10d1-9eb1-46d9-af3c-a7488bf6d2d2": {
					"uId": "444a10d1-9eb1-46d9-af3c-a7488bf6d2d2",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookEngagedUsersCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookLikesCount": {
				"7e9d0e04-6222-4781-99e4-13766fd37b64": {
					"uId": "7e9d0e04-6222-4781-99e4-13766fd37b64",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookLikesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookNegativeFeedbackCount": {
				"7db013a3-b570-4aaf-88d4-5722fb3c89c1": {
					"uId": "7db013a3-b570-4aaf-88d4-5722fb3c89c1",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookNegativeFeedbackUniqueCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				},
				"383dce41-f6d9-40c1-b60e-fa81e24739bf": {
					"uId": "383dce41-f6d9-40c1-b60e-fa81e24739bf",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookNegativeFeedbackCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookReactionsTypeCount": {
				"edfa2451-9192-4b3a-af46-ccf509ffc6e6": {
					"uId": "edfa2451-9192-4b3a-af46-ccf509ffc6e6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookReactionsByTypeCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookSharesCount": {
				"5464f66b-c30f-428e-b6df-05d2642aede6": {
					"uId": "5464f66b-c30f-428e-b6df-05d2642aede6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookSharesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookUniqueClicksCount": {
				"78378b07-d5a5-4475-89eb-1165eae26011": {
					"uId": "78378b07-d5a5-4475-89eb-1165eae26011",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookUniqueClicksCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookUniqueImpressionsCount": {
				"1e2c15db-7d21-4c93-815a-dcb12f049227": {
					"uId": "1e2c15db-7d21-4c93-815a-dcb12f049227",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookImpressionsUnique"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookVideoViewTime": {
				"081c9b2c-718b-4f7f-bb68-a3fe3de1b529": {
					"uId": "081c9b2c-718b-4f7f-bb68-a3fe3de1b529",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookVideoViewTime"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookVideoViewsUniqueCount": {
				"e50a5280-455e-408f-85b7-1896bd88e7a8": {
					"uId": "e50a5280-455e-408f-85b7-1896bd88e7a8",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookVideoViewsUnique"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"FacebookVideoViewsCount": {
				"ae453b5d-7930-4159-9642-3eb33e2d0d72": {
					"uId": "ae453b5d-7930-4159-9642-3eb33e2d0d72",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "FacebookVideoViewsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"LinkedInClicksCount": {
				"8be74a4f-6c1f-4f74-814a-844a28026a4e": {
					"uId": "8be74a4f-6c1f-4f74-814a-844a28026a4e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInClicksCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				},
				"63678744-4d98-49e6-99b8-3de7fcd4a599": {
					"uId": "63678744-4d98-49e6-99b8-3de7fcd4a599",
					"enabled": true,
					"removed": true,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInClicksCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"LinkedInLikesCount": {
				"3d5592af-7b52-4a09-a2bb-0b1f61e9bca6": {
					"uId": "3d5592af-7b52-4a09-a2bb-0b1f61e9bca6",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInLikeCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"LinkedInEngagementsCount": {
				"c77cabbb-fb57-4b0c-b402-ca8dd02c61f3": {
					"uId": "c77cabbb-fb57-4b0c-b402-ca8dd02c61f3",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInEngagementsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"LinkedInImpressionsCount": {
				"7992d618-7ebc-4ac2-981d-367443aa6e26": {
					"uId": "7992d618-7ebc-4ac2-981d-367443aa6e26",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInImpressionsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"LinkedInSharesCount": {
				"06f651fa-65c5-42ba-b9ad-065afd871e41": {
					"uId": "06f651fa-65c5-42ba-b9ad-065afd871e41",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInSharesCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"LinkedInUniqueImpressionsCount": {
				"6a4e87fe-1d4f-4e7f-aada-f6596305ced3": {
					"uId": "6a4e87fe-1d4f-4e7f-aada-f6596305ced3",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Post",
							"attributePath": "LinkedInUniqueImpressionsCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Post"
							}
						}
					]
				}
			},
			"Sent2": {
				"3b614b1f-453d-48bb-b98e-58bfec575d79": {
					"uId": "3b614b1f-453d-48bb-b98e-58bfec575d79",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "SentCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"Undelivered": {
				"9dfcae66-e214-4f3b-b6e2-c9d867756928": {
					"uId": "9dfcae66-e214-4f3b-b6e2-c9d867756928",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "UndeliveredCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"Delivered2": {
				"7a5db6d0-20f0-46ce-859d-90d782b415ce": {
					"uId": "7a5db6d0-20f0-46ce-859d-90d782b415ce",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "DeliveredCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"Rejected": {
				"9ad76678-7438-44ba-bec9-1300b5858cb0": {
					"uId": "9ad76678-7438-44ba-bec9-1300b5858cb0",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "RejectedCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"Failed": {
				"14d94ff2-53c9-4e04-9939-ba4d57d1c0ec": {
					"uId": "14d94ff2-53c9-4e04-9939-ba4d57d1c0ec",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "FailedCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"Expired": {
				"9a78aeeb-cbd2-4103-80a4-1e52f1a07c23": {
					"uId": "9a78aeeb-cbd2-4103-80a4-1e52f1a07c23",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "SMSMarketing",
							"attributePath": "ExpiredCount"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "SMSMarketing"
							}
						}
					]
				}
			},
			"BaseCur": {
				"eab84b3d-ec70-4a38-b995-cb4abf2b987a": {
					"uId": "eab84b3d-ec70-4a38-b995-cb4abf2b987a",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "BaseCur"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"ActualCost": {
				"4cff4f03-79bc-4183-b00c-b75c7a545190": {
					"uId": "4cff4f03-79bc-4183-b00c-b75c7a545190",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "ActualCost"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"ExbaseCur": {
				"e772d137-fbbf-41bb-a6d0-07fa7b49165b": {
					"uId": "e772d137-fbbf-41bb-a6d0-07fa7b49165b",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "ExbaseCur"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"ActBaseCurr": {
				"518661de-d46f-45a0-9f53-755ecbb66614": {
					"uId": "518661de-d46f-45a0-9f53-755ecbb66614",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "ActBaseCurr"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"UtilityExpensesss": {
				"d8aae287-853e-40c3-96de-271bbc636d57": {
					"uId": "d8aae287-853e-40c3-96de-271bbc636d57",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Event",
							"attributePath": "UtilityExpenses"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Event"
							}
						}
					]
				}
			},
			"MarketingActivitiesDetaildca571ff": {
				"aea5f153-14a7-4e0c-861f-778770ac038c": {
					"uId": "aea5f153-14a7-4e0c-861f-778770ac038c",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							}
						}
					]
				}
			},
			"RootMarketingActivities": {
				"59811f34-fb74-490d-9277-6d17aed1083c": {
					"uId": "59811f34-fb74-490d-9277-6d17aed1083c",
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
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "36e95a20-2b89-4665-ad08-1a673ca6e61b",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6373e961-bf4c-4b1a-93a4-b0d06301f26b",
								"dataValueType": 10
							}
						}
					]
				},
				"7d760d59-237d-4837-96fb-14dac504736f": {
					"uId": "7d760d59-237d-4837-96fb-14dac504736f",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "RootMarketingActivities2"
							},
							"rightExpression": {
								"type": 0,
								"value": false,
								"dataValueType": 12
							}
						}
					]
				},
				"c204ce1d-c0ec-4233-89e3-82ef4e67caa7": {
					"uId": "c204ce1d-c0ec-4233-89e3-82ef4e67caa7",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							}
						}
					]
				},
				"e17fa566-c128-45e7-b9e2-fa7da8779ced": {
					"uId": "e17fa566-c128-45e7-b9e2-fa7da8779ced",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 1,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "RootMarketingActivities2"
							},
							"rightExpression": {
								"type": 0,
								"value": true,
								"dataValueType": 12
							}
						}
					]
				},
				"2e9f2763-40aa-4a38-b7dc-de5441448f90": {
					"uId": "2e9f2763-40aa-4a38-b7dc-de5441448f90",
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
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"RootMarketingActivities2": {
				"c37f087c-dcaf-4fac-829f-43f3bededff1": {
					"uId": "c37f087c-dcaf-4fac-829f-43f3bededff1",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 1,
					"logical": 1,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
								"dataValueType": 10
							}
						},
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							}
						}
					]
				},
				"3a63f05c-c447-498b-9b99-9db689a439c3": {
					"uId": "3a63f05c-c447-498b-9b99-9db689a439c3",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 1,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 4,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
								"dataValueType": 10
							}
						}
					]
				},
				"734464f5-784e-4c5d-b2bf-c69fcf689b98": {
					"uId": "734464f5-784e-4c5d-b2bf-c69fcf689b98",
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
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "6e963c08-8ff1-4738-a9f7-912bfbbaa0b2",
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

                this.on("change:IsReels", function (value) {
                    this.onIsReelsChanged();
                    this.onInstumentSelected("IsReels", value)
                }, this);

                this.on("change:Reels", this.onIsReelsChanged, this);

                this.on("change:IsEvent", function (value) {
                    this.onInstumentSelected("IsEvent", value);
                }, this);

                this.on("change:IsYouTube", function (value) {
                    this.onInstumentSelected("IsYouTube", value);
                }, this);

                this.on("change:IsFacebook", function (value) {
                    this.onInstumentSelected("IsFacebook", value);
                }, this);

                this.on("change:IsSurvey", function (value) {
                    this.onInstumentSelected("IsSurvey", value);
                }, this);

                this.on("change:IsPost", function (value) {
                    this.onInstumentSelected("IsPost", value);
                }, this);

                this.on("change:IsSMS", function (value) {
                    this.onInstumentSelected("IsSMS", value);
                }, this);

                this.on("change:IsEmail", function (value) {
                    this.onInstumentSelected("IsEmail", value);
                }, this);

                this.on("change:Type", function (value) {
                    this.onTypeChanged(value);
                }, this);

                this.onIsReelsChanged();
            },

            onTypeChanged: function (value) {
                if (value.changed.Type?.value == constants.MarketingActivitiesType.OneTime ||
                    value.changed.Type?.value == constants.MarketingActivitiesType.Campaign) {
                    Terrasoft.each(this.enableFieldsArray, function (field) {
                        this.set(field, false);
                    }, this);
                }
            },

            onInstumentSelected: function (instrumentFieldName, value) {
                if (value.changed[instrumentFieldName] &&
                    (this.get("Type")?.value == constants.MarketingActivitiesType.OneTime ||
                    this.get("Type")?.value == constants.MarketingActivitiesType.Campaign)) {

                    Terrasoft.each(this.enableFieldsArray, function (field) {
                        if (field != instrumentFieldName) {
                            this.set(field, false);
                        }
                    }, this);
                }
            },

            onIsReelsChanged: function () {
                if (this.get("IsReels") &&
                    this.get("Reels")?.value) {
                    this.getRelatedEntityColumnValues(
                        "Reels",
                        this.get("Reels"),
                        this.instagramVirualFieldsMap);

                    this.getRelatedEntityColumnValues(
                        "Reels",
                        this.get("Reels"),
                        this.facebookVirualFieldsMap);
                }
                else {
                    Terrasoft.each(this.instagramVirualFieldsMap, function (column) {
                        this.set(column[1], 0);
                    }, this);

                    Terrasoft.each(this.facebookVirualFieldsMap, function (column) {
                        this.set(column[1], 0);
                    }, this);
                }
            },

            getRelatedEntityColumnValues: function (schemaName, recordId, columns) {
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: schemaName
                });

                Terrasoft.each(columns, function (column) {
                    esq.addColumn(column[0]);
                }, this);

                esq.getEntity(recordId, function (result) {
                    if (result.success) {
                        Terrasoft.each(columns, function (column) {
                            if (result?.entity?.values[column[0]]) {
                                this.set(column[1], result.entity.values[column[0]]);
                            }
                            else {
                                this.set(column[1], 0);
                            }
                        }, this);
                    }
                }, this);
            }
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
					"bindTo": "Name"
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
				"name": "MarketingPlan",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MarketingPlan"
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
				"name": "Channel",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Channel"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "OutOfBudget",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "OutOfBudget"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "AgreedPlan",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AgreedPlan"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Indicatorbe37a215-748c-478e-9b02-a0d7145eddb7",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 8,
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
				"name": "Indicatora49298da-e417-44c7-bb3e-55089ccb7fad",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 5,
						"column": 0,
						"row": 13,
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
				"name": "Description",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Description",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Notes",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Type92afb2d1-577c-4ca7-af0e-b86c42593155",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "Type",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUPae07b138-d5db-418e-a373-6d055f1ab65b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "CampaignActivityType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUPa21ea29a-031a-46ab-87f3-1c9ef3f3f356",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "RootMarketingActivities",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BOOLEANfb2472a8-b14f-4b4b-b556-32d59d8bbe87",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "RootMarketingActivities2",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "GeneralInformationTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GeneralInformationTabLabelTabCaption"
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
				"name": "MarketingActivityParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MarketingActivityParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MarketingActivityParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "MarketingActivityParametersTabLabelGroup",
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
						"layoutName": "MarketingActivityParametersTabLabelGridLayout"
					},
					"bindTo": "StartDate",
					"enabled": true
				},
				"parentName": "MarketingActivityParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DueDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "MarketingActivityParametersTabLabelGridLayout"
					},
					"bindTo": "DueDate",
					"enabled": true
				},
				"parentName": "MarketingActivityParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ReminderDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "MarketingActivityParametersTabLabelGridLayout"
					},
					"bindTo": "ReminderDate",
					"enabled": true
				},
				"parentName": "MarketingActivityParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Region",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "MarketingActivityParametersTabLabelGridLayout"
					},
					"bindTo": "Region",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "MarketingActivityParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ToolsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ToolsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ToolsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "ToolsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IsEmail",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsEmail",
					"enabled": {
						"bindTo": "IsEmailEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IsSMS",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 0,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsSMS",
					"enabled": {
						"bindTo": "IsSMSEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IsPost",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsPost",
					"enabled": {
						"bindTo": "IsPostEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "IsSurvey",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 0,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsSurvey",
					"enabled": {
						"bindTo": "IsSurveyEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "IsFacebook",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsFacebook",
					"enabled": {
						"bindTo": "IsFacebookEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "IsYouTube",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 1,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsYouTube",
					"enabled": {
						"bindTo": "IsYouTubeEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "IsReels",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 1,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "IsReels",
					"enabled": {
						"bindTo": "IsReelsEnabled"
					}
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "BOOLEAN90b7eabe-4b74-4e98-9f6b-dc1113a850ed",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 2,
						"layoutName": "ToolsTabLabelGridLayout"
					},
					"bindTo": "EventBoolean",
					"enabled": true
				},
				"parentName": "ToolsTabLabelGridLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesDetaildca571ff",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ExpectedCostsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ExpectedCostsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ExpectedCostsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "ExpectedCostsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PlannedBudget",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ExpectedCostsTabLabelGridLayout"
					},
					"bindTo": "PlannedBudgetOutVAT",
					"enabled": true
				},
				"parentName": "ExpectedCostsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PlannedBudgetWithVAT",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "ExpectedCostsTabLabelGridLayout"
					},
					"bindTo": "PlannedBudgetWithVAT",
					"enabled": true
				},
				"parentName": "ExpectedCostsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActualBudget",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ExpectedCostsTabLabelGridLayout"
					},
					"bindTo": "ActualBudgetWithVAT",
					"enabled": true
				},
				"parentName": "ExpectedCostsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ActualBudgetWithsVAT",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "ExpectedCostsTabLabelGridLayout"
					},
					"bindTo": "ActualBudgetWithsVAT",
					"enabled": true
				},
				"parentName": "ExpectedCostsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "CarryOverCostsWithoutVAT",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ExpectedCostsTabLabelGridLayout"
					},
					"bindTo": "CarryOverCostsWithoutVAT",
					"enabled": true
				},
				"parentName": "ExpectedCostsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "CarryOverCostsWithVAT",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "ExpectedCostsTabLabelGridLayout"
					},
					"bindTo": "CarryOverCostsWithVAT",
					"enabled": true
				},
				"parentName": "ExpectedCostsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ExpensesDetail4ff55a4e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BusinessTripsDetail6946a5a6",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LeadsDetail04986d44",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2884014d5",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab2e3b2041TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2e3b2041TabLabelTabCaption"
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
				"name": "Tab2e3b2041TabLabelGroup9c9c8545",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2e3b2041TabLabelGroup9c9c8545GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2e3b2041TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2e3b2041TabLabelGroup9c9c8545",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPd3156a2d-9cfe-435e-83c4-11f0d40c5786",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "Event",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP1ad9c2ac-3fd8-42f7-8ab5-f2c7be2ba47d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "Industry",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DATETIME8ac4891d-b179-4bac-a546-f817fc5d89f0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "EventStartDate",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DATETIMEa95bf5b6-a974-449e-93b2-42cd30dc754c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "EventEndDate",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING64c76676-44aa-45c3-b45c-6eee314d0243",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "Goal",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRINGd5ee6329-7a18-4760-862e-6682279f806e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "Territory2",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "STRINGb631f0c7-39ca-43cc-8374-d8770d8b8c04",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab2e3b2041TabLabelGridLayout080ff0b7"
					},
					"bindTo": "EventManual",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayout080ff0b7",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab2e3b2041TabLabelGroup840a7be5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2e3b2041TabLabelGroup840a7be5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2e3b2041TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab2e3b2041TabLabelGridLayoutcba90f6f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2e3b2041TabLabelGroup840a7be5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT66eb3215-53ee-4e30-9a7b-f0489c2a96f6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2e3b2041TabLabelGridLayoutcba90f6f"
					},
					"bindTo": "BaseCur",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayoutcba90f6f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT0571f097-d839-42d9-9e82-e00eaeea33dd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab2e3b2041TabLabelGridLayoutcba90f6f"
					},
					"bindTo": "ActBaseCurr",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayoutcba90f6f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FLOATa3bd503d-0340-4d14-8127-72cecf83509c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab2e3b2041TabLabelGridLayoutcba90f6f"
					},
					"bindTo": "ActualCost",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayoutcba90f6f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGc7766ac0-8b19-4b08-a635-baf51db795e2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab2e3b2041TabLabelGridLayoutcba90f6f"
					},
					"bindTo": "UtilityExpensesss",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayoutcba90f6f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "FLOAT0246152f-8a75-426d-b299-8cff197207d2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2e3b2041TabLabelGridLayoutcba90f6f"
					},
					"bindTo": "ExbaseCur",
					"enabled": true
				},
				"parentName": "Tab2e3b2041TabLabelGridLayoutcba90f6f",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "EventAudienceContactDetail350a1e4d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2e3b2041TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EmailMarketingTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.EmailMarketingTabLabelTabCaption"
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
				"name": "EmailMarketingParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.EmailMarketingParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "EmailMarketingTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EmailMarketingParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "EmailMarketingParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPb4411542-b493-4f4f-9b1a-dd0ac82af95b",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "EmailMarketingParametersTabLabelGridLayout"
					},
					"bindTo": "EmailMarketing2",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "EmailMarketingParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OwnerNewsletter",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 0,
						"layoutName": "EmailMarketingParametersTabLabelGridLayout"
					},
					"bindTo": "OwnerNewsletter",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "EmailMarketingParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "SendDate",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 0,
						"layoutName": "EmailMarketingParametersTabLabelGridLayout"
					},
					"bindTo": "SendDate",
					"enabled": true
				},
				"parentName": "EmailMarketingParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DeadlineApproval",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 1,
						"layoutName": "EmailMarketingParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApproval",
					"enabled": true
				},
				"parentName": "EmailMarketingParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "EmailNewsletterStatisticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.EmailNewsletterStatisticsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "EmailMarketingTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "EmailNewsletterStatisticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AllEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "AllEmailsQuantity",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TariffEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 0,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "TariffEmailsQuantity",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PaidEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "PaidEmailsQuantity",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DeliveredTimes",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 0,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "DeliveredTimes",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Sent",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "Sent",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Opening",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 1,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "Opening",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LinkRedirects",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "LinkRedirects",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Errors",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 1,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "Errors",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "OverdraftPrice",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "OverdraftPrice",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "CompanyPrice",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 2,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "CompanyPrice",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "IsViber",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 2,
						"layoutName": "EmailNewsletterStatisticsTabLabelGridLayout"
					},
					"bindTo": "IsViber",
					"enabled": true
				},
				"parentName": "EmailNewsletterStatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "AddressBookEmailDetailf4416581",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "EmailMarketingTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ReelsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ReelsTabLabelTabCaption"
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
				"name": "ReelsParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ReelsParametersTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "ReelsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ReelsParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "ReelsParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Reels",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ReelsParametersTabLabelGridLayout"
					},
					"bindTo": "Reels"
				},
				"parentName": "ReelsParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DeadlineApprovalReels",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ReelsParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApprovalReels"
				},
				"parentName": "ReelsParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ReelsOwner",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "ReelsParametersTabLabelGridLayout"
					},
					"bindTo": "ReelsOwner"
				},
				"parentName": "ReelsParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "InstagramReelsAnalyticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ReelsAnalyticsTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "ReelsTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InstagramReelsAnalyticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "InstagramReelsCommentsCountVirtual",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsCommentsCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsCommentsCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "InstagramReelsLikesCountVirtual",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 0,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsLikesCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsLikesCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InstagramReelsPlaysCountVirtual",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsPlaysCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsPlaysCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "InstagramReelsReachCountVirtual",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 0,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsReachCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsReachCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "InstagramReelsSavedCountVirtual",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsSavedCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsSavedCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "InstagramReelsSharesCountVirtual",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 1,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsSharesCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsSharesCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "InstagramReelsTotalInteractionsCountVirtual",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 1,
						"layoutName": "InstagramReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReelsTotalInteractionsCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.InstagramReelsTotalInteractionsCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "InstagramReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "FacebookReelsAnalyticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.FacebookReelsAnalyticsTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "ReelsTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FacebookReelsAnalyticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "FacebookReelsAnalyticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FacebookReelsUniqueClicksCountVirtual",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "FacebookReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookReelsUniqueClicksCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.FacebookReelsUniqueClicksCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "FacebookReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FacebookReelsCommentsCountVirtual",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 0,
						"layoutName": "FacebookReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookReelsCommentsCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.FacebookReelsCommentsCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "FacebookReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FacebookReelsLikesCountVirtual",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 0,
						"layoutName": "FacebookReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookReelsLikesCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.FacebookReelsLikesCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "FacebookReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FacebookReelsReactionsByTypeCountVirtual",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "FacebookReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookReelsReactionsByTypeCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.FacebookReelsReactionsByTypeCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "FacebookReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "FacebookReelsSharesCountVirtual",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "FacebookReelsAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookReelsSharesCountVirtual",
					"caption": {
						"bindTo": "Resources.Strings.FacebookReelsSharesCountVirtualCaption"
					},
					"enabled": false
				},
				"parentName": "FacebookReelsAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "SMSTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SMSTabLabelTabCaption"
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
				"name": "SMSParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SMSParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "SMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SMSParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "SMSParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SMSMarketing",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "SMSParametersTabLabelGridLayout"
					},
					"bindTo": "SMSMarketing",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "SMSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OwnerSMS",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "SMSParametersTabLabelGridLayout"
					},
					"bindTo": "OwnerSMS",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "SMSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "SendDateSMS",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "SMSParametersTabLabelGridLayout"
					},
					"bindTo": "SendDateSMS",
					"enabled": true
				},
				"parentName": "SMSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER0db47c19-48bf-473c-9f1a-83248240e262",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "SMSParametersTabLabelGridLayout"
					},
					"bindTo": "RealPrice2",
					"enabled": true
				},
				"parentName": "SMSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DeadlineApprovalSMS",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "SMSParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApprovalSMS",
					"enabled": true
				},
				"parentName": "SMSParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "SMSAnalyticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SMSAnalyticsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "SMSTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "SMSAnalyticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "SMSAnalyticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER7f15098a-535b-4df0-88bf-4e3386bbabaf",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "SMSAnalyticsTabLabelGridLayout"
					},
					"bindTo": "Sent2",
					"enabled": true
				},
				"parentName": "SMSAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER3201efc5-f893-4b25-8fea-1a86ca5c39ee",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "SMSAnalyticsTabLabelGridLayout"
					},
					"bindTo": "Undelivered",
					"enabled": true
				},
				"parentName": "SMSAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER0bcca90e-cc1d-460d-b745-84960828a1db",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "SMSAnalyticsTabLabelGridLayout"
					},
					"bindTo": "Delivered2",
					"enabled": true
				},
				"parentName": "SMSAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER78ae6bc9-206b-44f5-a79a-6a86f6c15f2a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "SMSAnalyticsTabLabelGridLayout"
					},
					"bindTo": "Rejected",
					"enabled": true
				},
				"parentName": "SMSAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERd675e69d-cfb9-4401-8ec6-5caec47df351",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "SMSAnalyticsTabLabelGridLayout"
					},
					"bindTo": "Failed",
					"enabled": true
				},
				"parentName": "SMSAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER0d07595c-0b9d-458d-9549-bac219b71130",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "SMSAnalyticsTabLabelGridLayout"
					},
					"bindTo": "Expired",
					"enabled": true
				},
				"parentName": "SMSAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "PostsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.PostsTabLabelTabCaption"
					},
					"items": [],
					"order": 5
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "PostParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.PostParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "PostsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PostParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "PostParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Post",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "PostParametersTabLabelGridLayout"
					},
					"bindTo": "Post",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "PostParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OwnerPost",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "PostParametersTabLabelGridLayout"
					},
					"bindTo": "OwnerPost",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "PostParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DeadlineApprovalPost",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "PostParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApprovalPost",
					"enabled": true
				},
				"parentName": "PostParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "InstagramAnalyticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.InstagramAnalyticsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "PostsTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InstagramAnalyticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "InstagramAnalyticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER56e98206-d821-4614-b230-39dc6c13ee2f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramCommentsCount",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER539d6072-5eaf-4f4a-9754-df6cb5eef6e2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "GKInstagramEngagementCount",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERa056e279-1c56-48a7-a318-9e1e029f0ca6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramSavesCount",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERa67d10b3-af19-4615-83c8-0dbef23c9075",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramReachCount",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERa2de5704-a2a7-4c26-a16a-586578c0fa63",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramLikesCount",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER7d01e9d4-c874-4b1d-b702-6abbfdfc8089",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramImpressionsCoint",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "STRINGd4f2a199-e947-47d7-b009-97c08f9f029b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "InstagramAnalyticsTabLabelGridLayout"
					},
					"bindTo": "InstagramUsername",
					"enabled": true
				},
				"parentName": "InstagramAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "FacebookAnalyticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.FacebookAnalyticsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "PostsTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FacebookAnalyticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "FacebookAnalyticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERa886e036-67dc-4b0c-84ae-f9cf4a64c372",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookCommentsCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERbc2f3dcf-4c7e-4105-bd9c-5846039b4bec",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookEngagedUsersCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER77b20609-d3c8-46c5-a80d-5e252d433620",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookLikesCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERf3459161-e43a-46f9-9039-4e9d0d2b703b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookNegativeFeedbackCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER10ca7050-4a06-4588-adf7-7a3642a7c104",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookReactionsTypeCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGERb46f591e-3c6b-4583-94dd-b49f8f8c22b8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookNegativeFeedbackUniqueCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "INTEGER40f88131-8b0c-4cde-9342-e9793138942f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookSharesCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "INTEGER892a2713-5a40-4148-ae21-9d5f9dd892d8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookUniqueClicksCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "INTEGER90115a9b-e8f3-4fd9-bdc8-f2652fbf43b7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookUniqueImpressionsCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "INTEGERc20ef87e-8553-4454-8d78-1e82e3a62037",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookVideoViewTime",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "INTEGER379a6f2e-0e6f-4462-835a-0a16aad4ffe9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookVideoViewsUniqueCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "INTEGER978ca5e4-6865-4cef-8da8-7192140b2b7a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "FacebookAnalyticsTabLabelGridLayout"
					},
					"bindTo": "FacebookVideoViewsCount",
					"enabled": true
				},
				"parentName": "FacebookAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "LinkedInAnalyticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.LinkedInAnalyticsTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "PostsTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LinkedInAnalyticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "LinkedInAnalyticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER43a85244-1717-4b5f-a2ca-4a062b8e9aa4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "LinkedInAnalyticsTabLabelGridLayout"
					},
					"bindTo": "LinkedInClicksCount",
					"enabled": true
				},
				"parentName": "LinkedInAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER6f5f76ce-a403-4434-bee8-312d3943f6d0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "LinkedInAnalyticsTabLabelGridLayout"
					},
					"bindTo": "LinkedInLikesCount",
					"enabled": true
				},
				"parentName": "LinkedInAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERd933c1bb-d6d8-4727-8a7e-6f016b8de191",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "LinkedInAnalyticsTabLabelGridLayout"
					},
					"bindTo": "LinkedInEngagementsCount",
					"enabled": true
				},
				"parentName": "LinkedInAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER38cc1fd0-c065-44ca-a35b-5f188fdfb040",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "LinkedInAnalyticsTabLabelGridLayout"
					},
					"bindTo": "LinkedInImpressionsCount",
					"enabled": true
				},
				"parentName": "LinkedInAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERa496a3f9-d56c-48d8-bc4a-4bd513ccdaac",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "LinkedInAnalyticsTabLabelGridLayout"
					},
					"bindTo": "LinkedInSharesCount",
					"enabled": true
				},
				"parentName": "LinkedInAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER71154ae0-8393-44a1-9667-a1aaa0c807df",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "LinkedInAnalyticsTabLabelGridLayout"
					},
					"bindTo": "LinkedInUniqueImpressionsCount",
					"enabled": true
				},
				"parentName": "LinkedInAnalyticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LeadsDetail761333f0",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "PostsTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "SurveyTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SurveyTabLabelTabCaption"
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
				"name": "SurveyParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SurveyParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "SurveyTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SurveyParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "SurveyParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Survey",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "Survey",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DeadlineApproval2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApproval2",
					"enabled": true
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TimeToComplete",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "TimeToComplete",
					"enabled": true
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TotalCompletionRate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "TotalCompletionRate",
					"enabled": true
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TotalResponses",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "TotalResponses",
					"enabled": true
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TotalViews",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "TotalViews",
					"enabled": true
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "SurveyStartsCount",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "SurveyParametersTabLabelGridLayout"
					},
					"bindTo": "SurveyStartsCount",
					"enabled": true
				},
				"parentName": "SurveyParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ResponseDetaila4e187cb",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "SurveyTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadsDetail97cf7286",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "SurveyTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FacebookTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.FacebookTabLabelTabCaption"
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
				"name": "FacebookParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.FacebookParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "FacebookTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FacebookParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "FacebookParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FacebookForm",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "FacebookForm",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FacebookPage",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "FacebookPage",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OwnerFacebook",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "OwnerFacebook",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FormStatus",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "FormStatus",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DeadlineApprovalFacebook",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApprovalFacebook",
					"enabled": true
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LeadsCount",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 2,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "LeadsCount",
					"enabled": true
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "CreationDate",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 2,
						"layoutName": "FacebookParametersTabLabelGridLayout"
					},
					"bindTo": "CreationDate",
					"enabled": true
				},
				"parentName": "FacebookParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "FacebookLeadDetail715ea246",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "FacebookTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "YouTubeTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.YouTubeTabLabelTabCaption"
					},
					"items": [],
					"order": 8
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "YouTubeParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.YouTubeParametersTabLabelGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "YouTubeTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "YouTubeParametersTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "YouTubeParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "YouTube",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "YouTubeParametersTabLabelGridLayout"
					},
					"bindTo": "YouTube",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "YouTubeParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OwnerYouTube",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "YouTubeParametersTabLabelGridLayout"
					},
					"bindTo": "OwnerYouTube",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "YouTubeParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DeadlineApprovalYouTube",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "YouTubeParametersTabLabelGridLayout"
					},
					"bindTo": "DeadlineApprovalYouTube",
					"enabled": true
				},
				"parentName": "YouTubeParametersTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "YouTubeTabLabelGroupb86a02a5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.YouTubeTabLabelGroupb86a02a5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "YouTubeTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "YouTubeTabLabelGridLayoutb3038cf4",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "YouTubeTabLabelGroupb86a02a5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING41c70557-a028-45d6-abc0-5ae3b0a88567",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "ChannelTitle",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIMEe7711700-17b3-49aa-9fbd-e28785cbda69",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "PostCreationDate",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER24f97f7f-af39-4229-8cc1-cddc56989997",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "Views",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER6c189415-a51c-4a91-a61a-21a247253916",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "Shares",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERab9121be-534a-4317-b701-cc61b8f76cff",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "Likes",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER86ad9ce3-383a-41b1-9670-4b9ebc9d5f78",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "Dislikes",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "INTEGER35115f65-a9cb-43d2-b751-6d715845147a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "Comments",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "INTEGER3b0f0afc-844b-4110-8bd7-764a33773dd9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "EstimatedMinutesWatched",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "INTEGER1f7b8536-2a2b-4d4f-9d5c-92f316d9644b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "AverageViewPercentage",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "INTEGER6274e75c-4e2f-4712-be78-6e52a2560882",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "AverageViewDuration",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "INTEGERe989e252-e06d-4588-a697-deb01e10baa6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "SubscribersGained",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "INTEGER199e050c-3bdd-4984-ae67-6f05f09b0611",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "SubscribersLost",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "INTEGER5b8a42be-8af9-43b5-bd64-ac2fa8ec0150",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "VideosAddedPlaylists",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "INTEGERcc76dac4-68c1-48d5-86d8-49ffe79a2be0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 6,
						"layoutName": "YouTubeTabLabelGridLayoutb3038cf4"
					},
					"bindTo": "VideosRemovedFrom",
					"enabled": true
				},
				"parentName": "YouTubeTabLabelGridLayoutb3038cf4",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Tabe9d24f49TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe9d24f49TabLabelTabCaption"
					},
					"items": [],
					"order": 9
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "KnowledgeBaseArticleDetailce8ad916",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe9d24f49TabLabel",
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
					"order": 10
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 10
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
					"order": 11
				}
			},
			{
				"operation": "insert",
				"name": "TabVisaTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabVisaCaption"
					},
					"items": [],
					"order": 12
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "VisaDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabVisaTabLabel",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_DIFF*/
    };
});
