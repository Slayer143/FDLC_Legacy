define("MarketingPlanPage", [], function() {
	return {
		entitySchemaName: "MarketingPlan",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"Indicator7eaef91f-5c42-453e-a170-3d68cc68e103": {
				"moduleId": "Indicator7eaef91f-5c42-453e-a170-3d68cc68e103",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator7eaef91f-5c42-453e-a170-3d68cc68e103",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator0001a422-6001-42f8-a3c7-22ff33cf2df1": {
				"moduleId": "Indicator0001a422-6001-42f8-a3c7-22ff33cf2df1",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator0001a422-6001-42f8-a3c7-22ff33cf2df1",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator9f81eda3-a5b6-43a4-8780-169958de47fb": {
				"moduleId": "Indicator9f81eda3-a5b6-43a4-8780-169958de47fb",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator9f81eda3-a5b6-43a4-8780-169958de47fb",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatoraec948a7-8276-4937-9210-8f8b728000b6": {
				"moduleId": "Indicatoraec948a7-8276-4937-9210-8f8b728000b6",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatoraec948a7-8276-4937-9210-8f8b728000b6",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator9cde3e33-aeba-42a1-b3f4-62dbe7f0ddac": {
				"moduleId": "Indicator9cde3e33-aeba-42a1-b3f4-62dbe7f0ddac",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator9cde3e33-aeba-42a1-b3f4-62dbe7f0ddac",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator6a9d4f8f-c817-4168-9adc-c7e16a96b49f": {
				"moduleId": "Indicator6a9d4f8f-c817-4168-9adc-c7e16a96b49f",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator6a9d4f8f-c817-4168-9adc-c7e16a96b49f",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatora2adf2fe-7d98-48ab-8adb-edee306c81be": {
				"moduleId": "Indicatora2adf2fe-7d98-48ab-8adb-edee306c81be",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatora2adf2fe-7d98-48ab-8adb-edee306c81be",
							"recordId": "ad12d0f7-ebf3-434c-974e-0363d5fe3607",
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
				"entitySchemaName": "MarketingPlanFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "MarketingPlan"
				}
			},
			"MarketingActivitiesDetail": {
				"schemaName": "MarketingActivitiesDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"TeamsDetail": {
				"schemaName": "TeamsDetail",
				"entitySchemaName": "Teams",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"BusinessTripsDetail": {
				"schemaName": "BusinessTripsDetail",
				"entitySchemaName": "BusinessTrips",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"ExpensesDetail": {
				"schemaName": "ExpensesDetail",
				"entitySchemaName": "Expenses",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"ActivityDetail1V2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"MarketingActivitiesPostsDetail": {
				"schemaName": "MarketingActivitiesPostsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				},
				"filterMethod": "getMarketingActivitiesPostsDetailFilter"
			},
			"MarketingActivitiesYouTubeDetail": {
				"schemaName": "MarketingActivitiesYouTubeDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				},
				"filterMethod": "getMarketingActivitiesYouTubeDetailFilter"
			},
			"MarketingActivitiesReelsDetail": {
				"schemaName": "MarketingActivitiesReelsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				},
				"filterMethod": "getMarketingActivitiesReelsDetailFilter"
			},
			"FacebookFormDetail": {
				"schemaName": "FacebookFormDetail",
				"entitySchemaName": "FacebookForm",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "FBForms"
				}
			},
			"EmailNewsletterDetail": {
				"schemaName": "EmailNewsletterDetail",
				"entitySchemaName": "EmailNewsletter",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "EmailMarketing"
				}
			},
			"FacebookPageDetail": {
				"schemaName": "FacebookPageDetail",
				"entitySchemaName": "FacebookPage",
				"filter": {
					"detailColumn": "FacebookBusiness",
					"masterColumn": "Id"
				}
			},
			"FacebookGroupsImageDetail": {
				"schemaName": "FacebookGroupsImageDetail",
				"entitySchemaName": "FacebookGroupsImage",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Id"
				}
			},
			"MailDetail": {
				"schemaName": "MailDetail",
				"entitySchemaName": "Mail",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"EventsDetail": {
				"schemaName": "EventsDetail",
				"entitySchemaName": "Events",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"MarketingActivitiesEmailMarketingDetail": {
				"schemaName": "MarketingActivitiesEmailMarketingDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				},
				"filterMethod": "getMarketingActivitiesEmailMarketingDetailFilter"
			},
			"MarketingActivitiesFacebookFormsDetail": {
				"schemaName": "MarketingActivitiesFacebookFormsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				},
				"filterMethod": "getMarketingActivitiesFacebookFormsDetailFilter"
			},
			"LeadsDetail": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"MarketingActivitiesSMSDetail": {
				"schemaName": "MarketingActivitiesDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				},
				"filterMethod": "getMarketingActivitiesSMSDetailFilter"
			},
			"MarketingActivitiesPostsDetailf27737fd": {
				"schemaName": "MarketingActivitiesPostsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			},
			"MarketingActivitiesPostsDetail1fcb7920": {
				"schemaName": "MarketingActivitiesPostsDetail",
				"entitySchemaName": "MarketingActivities",
				"filter": {
					"detailColumn": "MarketingPlan",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"TotalCompletionRate": {
				"6b46e1fa-2c29-4b01-ba80-918607913c8b": {
					"uId": "6b46e1fa-2c29-4b01-ba80-918607913c8b",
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
				"16e8f65a-bc07-4acc-8325-80cdbb1f5e48": {
					"uId": "16e8f65a-bc07-4acc-8325-80cdbb1f5e48",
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
				"086d60e4-4d0f-4f0c-af63-877dfd72ffc8": {
					"uId": "086d60e4-4d0f-4f0c-af63-877dfd72ffc8",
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
				"d8549ffe-f773-438c-9595-7bb65c9e817a": {
					"uId": "d8549ffe-f773-438c-9595-7bb65c9e817a",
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
				"990e4d9a-a39a-4adc-94b3-e76ab3272c74": {
					"uId": "990e4d9a-a39a-4adc-94b3-e76ab3272c74",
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
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			getMarketingActivitiesSMSDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"MarketingPlanIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MarketingPlan",
						this.get("Id"))
				);

				filterGroup.add(
					"IsSMSFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsSMS",
						true)
				);

				return filterGroup;
            },

			getMarketingActivitiesPostsDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"MarketingPlanIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MarketingPlan",
						this.get("Id"))
				);

				filterGroup.add(
					"IsPostFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsPost",
						true)
				);

				return filterGroup;
			},

			getMarketingActivitiesYouTubeDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"MarketingPlanIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MarketingPlan",
						this.get("Id"))
				);

				filterGroup.add(
					"IsYouTubeFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsYouTube",
						true)
				);

				return filterGroup;
			},

			getMarketingActivitiesFacebookFormsDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"MarketingPlanIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MarketingPlan",
						this.get("Id"))
				);

				filterGroup.add(
					"IsFacebookFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsFacebook",
						true)
				);

				return filterGroup;
            },

			getMarketingActivitiesEmailMarketingDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"MarketingPlanIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MarketingPlan",
						this.get("Id"))
				);

				filterGroup.add(
					"IsEmailFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsEmail",
						true)
				);

				return filterGroup;
            },

			getMarketingActivitiesReelsDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"MarketingPlanIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"MarketingPlan",
						this.get("Id"))
				);

				filterGroup.add(
					"IsReelsFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"IsReels",
						true)
				);

				return filterGroup;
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
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP9f7cc2ce-bdf9-4fb5-97ea-ac8d54a14525",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MarketingPlanPeriodicity",
					"enabled": true,
					"contentType": 3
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
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Owner",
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
				"name": "StartDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "StartDate"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "DueDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DueDate"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "FLOAT3e9a64a2-4050-4014-9218-f92a96a1e2a3",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "PlannedAmountLeads",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Indicator7eaef91f-5c42-453e-a170-3d68cc68e103",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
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
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Indicator0001a422-6001-42f8-a3c7-22ff33cf2df1",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 14,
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
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Indicator9f81eda3-a5b6-43a4-8780-169958de47fb",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 19,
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
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Indicator6a9d4f8f-c817-4168-9adc-c7e16a96b49f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 24,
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
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Indicatora2adf2fe-7d98-48ab-8adb-edee306c81be",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 29,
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
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Goals",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Goals",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpectedResult",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "ExpectedResult",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc765ccceTabLabelTabCaption"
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
				"name": "Tabc765ccceTabLabelGroupadf3e338",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc765ccceTabLabelGroupadf3e338GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc765ccceTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGridLayout535847da",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc765ccceTabLabelGroupadf3e338",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Restriction",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayout535847da"
					},
					"bindTo": "Restriction",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayout535847da",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGroup86523126",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc765ccceTabLabelGroup86523126GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc765ccceTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGridLayout39ed298c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc765ccceTabLabelGroup86523126",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayout39ed298c"
					},
					"bindTo": "Notes",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayout39ed298c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGroupb7280867",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc765ccceTabLabelGroupb7280867GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc765ccceTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGridLayoutf3f382ee",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc765ccceTabLabelGroupb7280867",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING5938f2b4-05c8-4cc2-b969-d17fd21b58ba",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayoutf3f382ee"
					},
					"bindTo": "Age",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutf3f382ee",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING7fa03370-1a7d-4f2a-a68b-628aa51e0f6c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayoutf3f382ee"
					},
					"bindTo": "Income",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutf3f382ee",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING46a0874c-3f04-4b23-b5b7-d02530a5471f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc765ccceTabLabelGridLayoutf3f382ee"
					},
					"bindTo": "Gender",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutf3f382ee",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING282de555-f0cc-48d7-8e46-c75b45fcc7e7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabc765ccceTabLabelGridLayoutf3f382ee"
					},
					"bindTo": "Location",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutf3f382ee",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGroupe19bb3e7",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc765ccceTabLabelGroupe19bb3e7GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc765ccceTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc765ccceTabLabelGroupe19bb3e7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING66b6c615-fddd-4d02-a7a0-59b435b55ec0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayoutcfb8b369"
					},
					"bindTo": "KPI1Text",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGba457697-d1ee-4071-afd5-cde03c62db3c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayoutcfb8b369"
					},
					"bindTo": "KPI4Text",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING6fdbaa19-3823-4eb6-9874-9abff98e6497",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 3,
						"layoutName": "Tabc765ccceTabLabelGridLayoutcfb8b369"
					},
					"bindTo": "KPI2Text",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING1b27065e-fc5c-456c-a878-a9119d3c57e5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 12,
						"row": 3,
						"layoutName": "Tabc765ccceTabLabelGridLayoutcfb8b369"
					},
					"bindTo": "KPI5Text",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING1a96c10e-2570-4da5-a234-4276df80bcdd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 6,
						"layoutName": "Tabc765ccceTabLabelGridLayoutcfb8b369"
					},
					"bindTo": "KPI3Text",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING091ddb56-48b5-43a8-bb03-9fce3df29822",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 12,
						"row": 6,
						"layoutName": "Tabc765ccceTabLabelGridLayoutcfb8b369"
					},
					"bindTo": "KPI6Text",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc765ccceTabLabelGridLayoutcfb8b369",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGroup71f2f07b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc765ccceTabLabelGroup71f2f07bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc765ccceTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabc765ccceTabLabelGridLayout4f2aa22e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc765ccceTabLabelGroup71f2f07b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT5566c0c7-f9dc-459f-a513-ebdadd3416a1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayout4f2aa22e"
					},
					"bindTo": "PerCustomer",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayout4f2aa22e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATf7155a0c-3945-4290-827c-f67c076ea56d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc765ccceTabLabelGridLayout4f2aa22e"
					},
					"bindTo": "AvgFrstDealCustomer",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayout4f2aa22e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FLOAT484c8f7f-ff48-4068-8c6c-0cc6fb69066b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc765ccceTabLabelGridLayout4f2aa22e"
					},
					"bindTo": "AvgUpsalePerCustomer",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayout4f2aa22e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FLOAT7ff91c24-ef33-41a1-9b89-fd67598a0f7b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabc765ccceTabLabelGridLayout4f2aa22e"
					},
					"bindTo": "CustomerAcquisitionCost",
					"enabled": true
				},
				"parentName": "Tabc765ccceTabLabelGridLayout4f2aa22e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc765ccceTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Taba9a3eec1TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba9a3eec1TabLabelTabCaption"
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
				"name": "Tab8a23979eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8a23979eTabLabelTabCaption"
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
				"name": "LeadsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a23979eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabdf0c32dcTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdf0c32dcTabLabelTabCaption"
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
				"name": "Tabdf0c32dcTabLabelGroupde01e86d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdf0c32dcTabLabelGroupde01e86dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabdf0c32dcTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabdf0c32dcTabLabelGridLayout67a77cd1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabdf0c32dcTabLabelGroupde01e86d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PlannedBudget19935307-0962-4dac-a633-d7064d06b9c8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabdf0c32dcTabLabelGridLayout67a77cd1"
					},
					"bindTo": "PlannedBudget"
				},
				"parentName": "Tabdf0c32dcTabLabelGridLayout67a77cd1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActualBudgetf5c11543-85d6-4389-8890-7fb92be4a604",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabdf0c32dcTabLabelGridLayout67a77cd1"
					},
					"bindTo": "ActualBudget"
				},
				"parentName": "Tabdf0c32dcTabLabelGridLayout67a77cd1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PlannedBudgetByDownc07033bd-9e78-436d-8036-33562ddc1539",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabdf0c32dcTabLabelGridLayout67a77cd1"
					},
					"bindTo": "PlannedBudgetByDown"
				},
				"parentName": "Tabdf0c32dcTabLabelGridLayout67a77cd1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BudgetReste82da075-dc8b-4d24-95c8-6174b3c2f198",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabdf0c32dcTabLabelGridLayout67a77cd1"
					},
					"bindTo": "BudgetRest"
				},
				"parentName": "Tabdf0c32dcTabLabelGridLayout67a77cd1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "PlannedBudgetRest3351318e-df77-46b0-b72d-e08514a5398a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabdf0c32dcTabLabelGridLayout67a77cd1"
					},
					"bindTo": "PlannedBudgetRest"
				},
				"parentName": "Tabdf0c32dcTabLabelGridLayout67a77cd1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BulkEmailsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkEmailsTabLabelTabCaption"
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
				"name": "MarketingActivitiesEmailMarketingDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkEmailsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab5d2efc8bTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5d2efc8bTabLabelTabCaption"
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
				"name": "SocialSellingTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SocialSellingTabLabelTabCaption"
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
				"name": "MarketingActivitiesFacebookFormsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "SocialSellingTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab0266399aTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0266399aTabLabelTabCaption"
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
				"name": "Tab0266399aTabLabelGroup8eb3fbbb",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0266399aTabLabelGroup8eb3fbbbGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab0266399aTabLabelGridLayoutfd144ee6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab0266399aTabLabelGroup8eb3fbbb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP7565f4e0-ad37-4a88-a284-65ab6080b203",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab0266399aTabLabelGridLayoutfd144ee6"
					},
					"bindTo": "Post",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab0266399aTabLabelGridLayoutfd144ee6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPd6e5e70b-1f9e-4560-9a5e-728521ef96fd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab0266399aTabLabelGridLayoutfd144ee6"
					},
					"bindTo": "YouTube",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab0266399aTabLabelGridLayoutfd144ee6",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP23f5dc03-c6d9-4086-bd53-e430c651d4ed",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab0266399aTabLabelGridLayoutfd144ee6"
					},
					"bindTo": "Reels",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab0266399aTabLabelGridLayoutfd144ee6",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUPfed6c297-e56f-40ee-817c-8bac3eb77d3d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab0266399aTabLabelGridLayoutfd144ee6"
					},
					"bindTo": "FBForms",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab0266399aTabLabelGridLayoutfd144ee6",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP9c0e2e1f-ee0e-4ecb-8270-042e97f617a4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab0266399aTabLabelGridLayoutfd144ee6"
					},
					"bindTo": "EmailMarketing",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab0266399aTabLabelGridLayoutfd144ee6",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesPostsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesPostsDetail1fcb7920",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesPostsDetailf27737fd",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesYouTubeDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesReelsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "FacebookFormDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "EmailNewsletterDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "FacebookPageDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "FacebookGroupsImageDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "MailDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0266399aTabLabel",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Tab3bf144a4TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3bf144a4TabLabelTabCaption"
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
				"name": "Tab23ab15aaTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab23ab15aaTabLabelTabCaption"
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
				"name": "Tabb00c3866TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb00c3866TabLabelTabCaption"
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
				"name": "Tab537cc10aTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab537cc10aTabLabelTabCaption"
					},
					"items": [],
					"order": 11
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Tabfbf540f2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab537cc10aTabLabelTabCaption"
					},
					"items": [],
					"order": 11
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Tabfbf540f2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfbf540f2TabLabelTabCaption"
					},
					"items": [],
					"order": 12
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "TeamsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabfbf540f2TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetail1V2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabfbf540f2TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ExpensesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabfbf540f2TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BusinessTripsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabfbf540f2TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BulkSMSTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 13
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BulkSMSTabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "MarketingActivitiesSMSDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BulkSMSTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab7c3a77e9TabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabelGroupfc43ab34",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab7c3a77e9TabLabelGroupfc43ab34GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab7c3a77e9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabelGridLayout45466412",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab7c3a77e9TabLabelGroupfc43ab34",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING05f43a02-8f09-4e00-b393-ad4ca9864d69",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab7c3a77e9TabLabelGridLayout45466412"
					},
					"bindTo": "Strenghts",
					"enabled": false,
					"contentType": 0
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayout45466412",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Weaknesses782f0232-d36e-4991-b464-94c5f5a2f851",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 12,
						"row": 0,
						"layoutName": "Tab7c3a77e9TabLabelGridLayout45466412"
					},
					"bindTo": "Weaknesses",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayout45466412",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRINGcaf18709-d0c8-44af-804f-c41b8a3a6459",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab7c3a77e9TabLabelGridLayout45466412"
					},
					"bindTo": "EnterStrenghtsHere",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayout45466412",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EnterWeaknessesHerebdda1813-a0e5-4e89-b44b-7ce3c8915192",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab7c3a77e9TabLabelGridLayout45466412"
					},
					"bindTo": "EnterWeaknessesHere"
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayout45466412",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabelGroupc6c766ba",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab7c3a77e9TabLabelGroupc6c766baGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab7c3a77e9TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab7c3a77e9TabLabelGroupc6c766ba",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING8a320c4a-9cf9-4cb7-a961-880b2771dd3b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c"
					},
					"bindTo": "OpportunitiesText",
					"enabled": false,
					"contentType": 0
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Threats28c9499d-fd3b-4283-a526-d84f3e20659f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 12,
						"row": 0,
						"layoutName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c"
					},
					"bindTo": "Threats",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING8adb95da-c654-4302-8a7d-1ffa7847c747",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c"
					},
					"bindTo": "EnterOpportunitiesHere",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EnterThreatsHeree7ec192d-4c61-425f-a13f-c920b8282099",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c"
					},
					"bindTo": "EnterThreatsHere"
				},
				"parentName": "Tab7c3a77e9TabLabelGridLayoutd52e3c8c",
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
					"order": 15
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 15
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
				"operation": "insert",
				"name": "Tabca739d24TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabca739d24TabLabelTabCaption"
					},
					"items": [],
					"order": 17
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "EventsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabca739d24TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 16
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
