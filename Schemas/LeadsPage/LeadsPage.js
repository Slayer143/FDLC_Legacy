define("LeadsPage", ["FDLCConstants"], function(constants) {
	return {
		entitySchemaName: "Leads",
		attributes: {},
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "LeadsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Leads"
				}
			},
			"AddressBookDetail": {
				"schemaName": "AddressBookDetail",
				"entitySchemaName": "AddressBook",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Contact"
				}
			},
			"TargetListDetail": {
				"schemaName": "TargetListDetail",
				"entitySchemaName": "AudienceContact",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"ResponseDetail": {
				"schemaName": "ResponseDetail",
				"entitySchemaName": "Response",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"AnalyticDataDetail": {
				"schemaName": "AnalyticDataDetail",
				"entitySchemaName": "AnalyticData",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"RecipientListDetail": {
				"schemaName": "RecipientListDetail",
				"entitySchemaName": "RecipientList",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Contact"
				}
			},
			"PostCommentaryDetail": {
				"schemaName": "PostCommentaryDetail",
				"entitySchemaName": "PostCommentary",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"LeadQualifyAnswerAuthorityDetail": {
				"schemaName": "LeadQualifyAnswerAuthorityDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyAuthorityFilter",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerNeedDetail": {
				"schemaName": "LeadQualifyAnswerNeedDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyNeedFilter",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerUrgencyDetail": {
				"schemaName": "LeadQualifyAnswerUrgencyDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyUrgencyFilter",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerMoneyDetail": {
				"schemaName": "LeadQualifyAnswerMoneyDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyMoneyFilter",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail4e19dd8d8": {
				"schemaName": "LeadActionPlanDetail4",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail8c3f4852c": {
				"schemaName": "LeadActionPlanDetail8",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail5fb071e37": {
				"schemaName": "LeadActionPlanDetail5",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail690cb0c4b": {
				"schemaName": "LeadActionPlanDetail6",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"Schema16936b18Detail62347160": {
				"schemaName": "Schema16936b18Detail",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail44dbd34c": {
				"schemaName": "LeadActionPlanDetail",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail3c1bb29ee": {
				"schemaName": "LeadActionPlanDetail3",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail9b85b6282": {
				"schemaName": "LeadActionPlanDetail9",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail74d7d5dbc": {
				"schemaName": "LeadActionPlanDetail7",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"LeadActionPlanDetail24076d4c8": {
				"schemaName": "LeadActionPlanDetail2",
				"entitySchemaName": "LeadActionPlan",
				"filter": {
					"detailColumn": "Lead",
					"masterColumn": "Id"
				}
			},
			"AddressBookDetailbbb58b6e": {
				"schemaName": "AddressBookDetail",
				"entitySchemaName": "AddressBook",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"RecipientListInBroadcastDetail6bd98e3b": {
				"schemaName": "RecipientListInBroadcastDetail",
				"entitySchemaName": "RecipientListInBroadcast",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"PostCommentaryDetail2befc67a0": {
				"schemaName": "PostCommentaryDetail2",
				"entitySchemaName": "PostCommentary",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"TargetListDetail6ad5f2e5": {
				"schemaName": "TargetListDetail",
				"entitySchemaName": "AudienceContact",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"AnalyticDataDetailfd117f51": {
				"schemaName": "AnalyticDataDetail",
				"entitySchemaName": "AnalyticData",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"MailDetail3aa26e5d": {
				"schemaName": "MailDetail",
				"entitySchemaName": "Mail",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2af7e0fda": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Leads",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetailcff9ae05": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"DealOwner": {
				"fe3f89da-756c-4f41-a735-6e207d6e7b8c": {
					"uId": "fe3f89da-756c-4f41-a735-6e207d6e7b8c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Opportunity",
							"attributePath": "Owner"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Opportunity"
							}
						}
					]
				}
			},
			"DateHandoffSales": {
				"73248c71-1b1e-42f5-8869-af8be4047392": {
					"uId": "73248c71-1b1e-42f5-8869-af8be4047392",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Opportunity",
							"attributePath": "CreatedOn"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Opportunity"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			getLeadQualifyAuthorityFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Authority)
				);

				return filterGroup;
			},

			getLeadQualifyNeedFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Needs)
				);

				return filterGroup;
			},

			getLeadQualifyUrgencyFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Time)
				);

				return filterGroup;
			},

			getLeadQualifyMoneyFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Budget)
				);

				return filterGroup;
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
				"name": "RegistrationMethod",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "RegistrationMethod",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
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
					"bindTo": "CreatedOn"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "LOOKUP158d62b7-73d4-4fc8-8f30-495a0731acd4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Survey",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "FLOAT4415ed81-7556-4e92-b862-1c2c98cc74e0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "BudgetInLead",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "CustomerNeed22",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "CustomerNeed22",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CommunicationOptions",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "CommunicationOptions",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PreferableCommunicationChannel",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "PreferableCommunicationChannel",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "SalesChannel",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "SalesChannel22"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Event",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "Event"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUPcf55c525-f8b5-432c-81f3-554208b483c3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Header"
					},
					"bindTo": "Post",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUP097a2035-a9dc-4d34-abad-3bd52827bbc5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "Header"
					},
					"bindTo": "MarketingActivities",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabaf4f1994TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabaf4f1994TabLabelTabCaption"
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
				"name": "Tabaf4f1994TabLabelGroup7ff2d1db",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabaf4f1994TabLabelGroup7ff2d1dbGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabaf4f1994TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabaf4f1994TabLabelGridLayout1a42860e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabaf4f1994TabLabelGroup7ff2d1db",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadContactName",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabaf4f1994TabLabelGridLayout1a42860e"
					},
					"bindTo": "LeadContactName",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayout1a42860e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadAccountName",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabaf4f1994TabLabelGridLayout1a42860e"
					},
					"bindTo": "LeadAccountName",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayout1a42860e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "JobTitle",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabaf4f1994TabLabelGridLayout1a42860e"
					},
					"bindTo": "JobTitle",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabaf4f1994TabLabelGridLayout1a42860e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NoOfEmployees",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabaf4f1994TabLabelGridLayout1a42860e"
					},
					"bindTo": "NoOfEmployees",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabaf4f1994TabLabelGridLayout1a42860e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Country",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabaf4f1994TabLabelGridLayout1a42860e"
					},
					"bindTo": "Country",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabaf4f1994TabLabelGridLayout1a42860e",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabaf4f1994TabLabelGroup7295604c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabaf4f1994TabLabelGroup7295604cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabaf4f1994TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabaf4f1994TabLabelGridLayoutab592fa4",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabaf4f1994TabLabelGroup7295604c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabaf4f1994TabLabelGroup7474a03e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabaf4f1994TabLabelGroup7474a03eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabaf4f1994TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabaf4f1994TabLabelGroup7474a03e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Emailc45988a7-ff1b-462f-b76d-7c08ebf4243f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "Email"
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING44ccfe04-d05b-46b2-917b-f75bb1cb39ec",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "AdditionalEmail",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING4643b789-cbd8-4e34-912a-6357e1de2cc3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "InstagramAcc",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGcfd84b20-4280-45e8-b638-9206cdb28766",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "LinkedinAcc",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "MobilePhoneb1dce861-7d69-4090-a585-f0ac71b2653b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "MobilePhone",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING69fd01e4-af2a-487b-80d7-b8b7234b45ec",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "BusinessPhone",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "STRINGe0411022-eb93-46be-90c6-174ee67e0c40",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "HomePhone",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "STRINGd97c9e49-88e2-4177-9631-dbde264d1f9f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b"
					},
					"bindTo": "OtherPhone",
					"enabled": true
				},
				"parentName": "Tabaf4f1994TabLabelGridLayoutdcf2c43b",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12786464TabLabelTabCaption"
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
				"name": "LeadQualifyAnswerAuthorityDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGroupe7269201",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12786464TabLabelGroupe7269201GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGridLayoutceaa8b11",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12786464TabLabelGroupe7269201",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Authority",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12786464TabLabelGridLayoutceaa8b11"
					},
					"bindTo": "Authority",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayoutceaa8b11",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerNeedDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGroup37814ca4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12786464TabLabelGroup37814ca4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGridLayout9eff4c7c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12786464TabLabelGroup37814ca4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Needs",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12786464TabLabelGridLayout9eff4c7c"
					},
					"bindTo": "Needs",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayout9eff4c7c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerUrgencyDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGroup32fc35da",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12786464TabLabelGroup32fc35daGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGridLayoutd1868ae3",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12786464TabLabelGroup32fc35da",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Time",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12786464TabLabelGridLayoutd1868ae3"
					},
					"bindTo": "Time",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayoutd1868ae3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TimeA2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 3,
						"layoutName": "Tab12786464TabLabelGridLayoutd1868ae3"
					},
					"bindTo": "TimeA2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayoutd1868ae3",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerMoneyDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGroup8072d968",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12786464TabLabelGroup8072d968GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGridLayoutb9cb2252",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12786464TabLabelGroup8072d968",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Budget1",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12786464TabLabelGridLayoutb9cb2252"
					},
					"bindTo": "Budget1",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayoutb9cb2252",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BudgetA2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 3,
						"layoutName": "Tab12786464TabLabelGridLayoutb9cb2252"
					},
					"bindTo": "BudgetA2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayoutb9cb2252",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGroup459deb7d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12786464TabLabelGroup459deb7dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12786464TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab12786464TabLabelGridLayoutd6319ef2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12786464TabLabelGroup459deb7d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NextSteps",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12786464TabLabelGridLayoutd6319ef2"
					},
					"bindTo": "NextSteps",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab12786464TabLabelGridLayoutd6319ef2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DDateExecution",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab12786464TabLabelGridLayoutd6319ef2"
					},
					"bindTo": "DDateExecution",
					"enabled": true
				},
				"parentName": "Tab12786464TabLabelGridLayoutd6319ef2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelTabCaption"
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
				"name": "LeadActionPlanDetail4e19dd8d8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroupaf4e04f4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroupaf4e04f4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayout38cf0eec",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroupaf4e04f4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Goals",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout38cf0eec"
					},
					"bindTo": "Goals",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout38cf0eec",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail8c3f4852c",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroup90575391",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroup90575391GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayoute1756dfe",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroup90575391",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Plans",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayoute1756dfe"
					},
					"bindTo": "Plans",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayoute1756dfe",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail5fb071e37",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroup110124c4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroup110124c4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayout037f83d6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroup110124c4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Challenges",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout037f83d6"
					},
					"bindTo": "Challenges",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout037f83d6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail690cb0c4b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroupe5a840d5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroupe5a840d5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayoutcac1af98",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroupe5a840d5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Time1",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayoutcac1af98"
					},
					"bindTo": "Time1",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayoutcac1af98",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroupafff663c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroupafff663cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayout38b48ca7",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroupafff663c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GKIintermediateOutput",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout38b48ca7"
					},
					"bindTo": "GKIintermediateOutput",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout38b48ca7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Schema16936b18Detail62347160",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroupfb602e99",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroupfb602e99GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayout6fa1b2a7",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroupfb602e99",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Budget12",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout6fa1b2a7"
					},
					"bindTo": "Budget12",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout6fa1b2a7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail44dbd34c",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroup4c328bb1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroup4c328bb1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayout2569194b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroup4c328bb1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SNegativeConsPositiveImplications",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout2569194b"
					},
					"bindTo": "SNegativeConsPositiveImplications",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout2569194b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGroupa19dbd67",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4ebf40b1TabLabelGroupa19dbd67GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabel",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Tab4ebf40b1TabLabelGridLayout833a77b8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4ebf40b1TabLabelGroupa19dbd67",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Nextsteps2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout833a77b8"
					},
					"bindTo": "Nextsteps2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout833a77b8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DateEexecution2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4ebf40b1TabLabelGridLayout833a77b8"
					},
					"bindTo": "DateEexecution2",
					"enabled": true
				},
				"parentName": "Tab4ebf40b1TabLabelGridLayout833a77b8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab140be9e2TabLabelTabCaption"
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
				"name": "LeadActionPlanDetail9b85b6282",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGroup93c21e55",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab140be9e2TabLabelGroup93c21e55GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGridLayouta8d5b239",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab140be9e2TabLabelGroup93c21e55",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Budget2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab140be9e2TabLabelGridLayouta8d5b239"
					},
					"bindTo": "Budget2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab140be9e2TabLabelGridLayouta8d5b239",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail24076d4c8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGroupf159e9f5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab140be9e2TabLabelGroupf159e9f5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGridLayout7289629b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab140be9e2TabLabelGroupf159e9f5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Authority2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab140be9e2TabLabelGridLayout7289629b"
					},
					"bindTo": "Authority2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab140be9e2TabLabelGridLayout7289629b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail3c1bb29ee",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGroup6adb2388",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab140be9e2TabLabelGroup6adb2388GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGridLayoutfbd5076a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab140be9e2TabLabelGroup6adb2388",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Needs2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab140be9e2TabLabelGridLayoutfbd5076a"
					},
					"bindTo": "Needs2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab140be9e2TabLabelGridLayoutfbd5076a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanDetail74d7d5dbc",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGroupd638dc22",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab140be9e2TabLabelGroupd638dc22GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGridLayoutbf666a6d",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab140be9e2TabLabelGroupd638dc22",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Time2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab140be9e2TabLabelGridLayoutbf666a6d"
					},
					"bindTo": "Time2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab140be9e2TabLabelGridLayoutbf666a6d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGroup942a7864",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab140be9e2TabLabelGroup942a7864GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab140be9e2TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab140be9e2TabLabelGridLayout1accdebc",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab140be9e2TabLabelGroup942a7864",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Nextsteps3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab140be9e2TabLabelGridLayout1accdebc"
					},
					"bindTo": "Nextsteps3",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab140be9e2TabLabelGridLayout1accdebc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DateEexecution",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab140be9e2TabLabelGridLayout1accdebc"
					},
					"bindTo": "DateEexecution",
					"enabled": true
				},
				"parentName": "Tab140be9e2TabLabelGridLayout1accdebc",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab8c56dab9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8c56dab9TabLabelTabCaption"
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
				"name": "AddressBookDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8c56dab9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TargetListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8c56dab9TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ResponseDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8c56dab9TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AnalyticDataDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8c56dab9TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "RecipientListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8c56dab9TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "PostCommentaryDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8c56dab9TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab17db88e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab17db88e9TabLabelTabCaption"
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
				"name": "Tab17db88e9TabLabelGroup8ca612de",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab17db88e9TabLabelGroup8ca612deGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab17db88e9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab17db88e9TabLabelGridLayout260f094b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab17db88e9TabLabelGroup8ca612de",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NeedMaturity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab17db88e9TabLabelGridLayout260f094b"
					},
					"bindTo": "NeedMaturity",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab17db88e9TabLabelGridLayout260f094b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab47bcfa04TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab47bcfa04TabLabelTabCaption"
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
				"name": "Tab47bcfa04TabLabelGroupa71c1816",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab47bcfa04TabLabelGroupa71c1816GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab47bcfa04TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab47bcfa04TabLabelGridLayout8b7fa647",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab47bcfa04TabLabelGroupa71c1816",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Channel",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab47bcfa04TabLabelGridLayout8b7fa647"
					},
					"bindTo": "Channel",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab47bcfa04TabLabelGridLayout8b7fa647",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Source",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab47bcfa04TabLabelGridLayout8b7fa647"
					},
					"bindTo": "Source",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab47bcfa04TabLabelGridLayout8b7fa647",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "RegistrationMethod",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab47bcfa04TabLabelGridLayout8b7fa647"
					},
					"bindTo": "RegistrationMethod"
				},
				"parentName": "Tab47bcfa04TabLabelGridLayout8b7fa647",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AddressBookDetailbbb58b6e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab47bcfa04TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "RecipientListInBroadcastDetail6bd98e3b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab47bcfa04TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PostCommentaryDetail2befc67a0",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab47bcfa04TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TargetListDetail6ad5f2e5",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab47bcfa04TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "AnalyticDataDetailfd117f51",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab47bcfa04TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabf5d238e1TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5d238e1TabLabelTabCaption"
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
				"name": "Tabf5d238e1TabLabelGroupce4e2cc1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5d238e1TabLabelGroupce4e2cc1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf5d238e1TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabf5d238e1TabLabelGridLayoutd014264a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf5d238e1TabLabelGroupce4e2cc1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CreatedOne387787d-9fb1-4c3b-b6fa-a9277428cd14",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf5d238e1TabLabelGridLayoutd014264a"
					},
					"bindTo": "CreatedOn",
					"labelConfig": {
						"caption": {
							"bindTo": "Resources.Strings.CreatedOne387787d9fb14c3bb6faa9277428cd14LabelCaption"
						}
					},
					"enabled": true
				},
				"parentName": "Tabf5d238e1TabLabelGridLayoutd014264a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DateHandoffSales",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabf5d238e1TabLabelGridLayoutd014264a"
					},
					"bindTo": "DateHandoffSales",
					"enabled": true
				},
				"parentName": "Tabf5d238e1TabLabelGridLayoutd014264a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Opportunity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabf5d238e1TabLabelGridLayoutd014264a"
					},
					"bindTo": "Opportunity"
				},
				"parentName": "Tabf5d238e1TabLabelGridLayoutd014264a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NumberDaysMQL",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabf5d238e1TabLabelGridLayoutd014264a"
					},
					"bindTo": "NumberDaysMQL",
					"enabled": true
				},
				"parentName": "Tabf5d238e1TabLabelGridLayoutd014264a",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DealOwner",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabf5d238e1TabLabelGridLayoutd014264a"
					},
					"bindTo": "DealOwner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf5d238e1TabLabelGridLayoutd014264a",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab36775479TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab36775479TabLabelTabCaption"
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
				"name": "MailDetail3aa26e5d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab36775479TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2af7e0fda",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab36775479TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MeetingsDetailcff9ae05",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab36775479TabLabel",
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
					"order": 9
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 9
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
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 10
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
