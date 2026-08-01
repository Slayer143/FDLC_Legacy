define("RetentionPlanPage", ["FDLCConstants"], function (FDLCConstants) {
	return {
		entitySchemaName: "RetentionPlan",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"Indicatorb59810d5-2e1a-48e2-addb-ed4132011592": {
				"moduleId": "Indicatorb59810d5-2e1a-48e2-addb-ed4132011592",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorb59810d5-2e1a-48e2-addb-ed4132011592",
							"recordId": "61af004d-7651-4b35-8923-5af81dc64cba",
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
				"entitySchemaName": "RetentionPlanFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "RetentionPlan"
				}
			},
			"TeamsDetail": {
				"schemaName": "TeamsDetail",
				"entitySchemaName": "Teams",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "RetentionPlan",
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
			"BusinessTripsDetail": {
				"schemaName": "BusinessTripsDetail",
				"entitySchemaName": "BusinessTrips",
				"filter": {
					"detailColumn": "City",
					"masterColumn": "Id"
				}
			},
			"ClientIndividualsDetail": {
				"schemaName": "ClientIndividualsDetail",
				"entitySchemaName": "Client",
				"filterMethod": "getClientIndividualsFilter"
			},
			"ClientLegalEntitiesDetail": {
				"schemaName": "ClientLegalEntitiesDetail",
				"entitySchemaName": "Client",
				"filterMethod": "getClientLegalEntitiesFilter"
			},
			"ClientsOnboardingDetail": {
				"schemaName": "ClientsOnboardingDetail",
				"entitySchemaName": "Client",
				"filterMethod": "filterClientOnboarding"
			},
			"ClientLostDetail": {
				"schemaName": "ClientLostDetail",
				"entitySchemaName": "Client",
				"filterMethod": "getClientLostFilter"
			},
			"ContactAnniversaryDetailV2337dc234": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV24b71bd85": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV29efbcfe5": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2350e92cb": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2148dcf1a": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2da0d2904": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2d3b5bfb7": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2c2620c9f": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2ed1433d9": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2a8c946d0": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV22713d313": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2554984de": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"ClientCheckDetailbeb25dc1": {
				"schemaName": "ClientCheckDetail",
				"entitySchemaName": "ClientCheck",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"UpcomingEventsDetail89ede00b": {
				"schemaName": "UpcomingEventsDetail",
				"entitySchemaName": "UpcomingEvents",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"ExpensesDetailc6c57edf": {
				"schemaName": "ExpensesDetail",
				"entitySchemaName": "Expenses",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail8b5fe73d": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail01741998": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			filterClientOnboarding: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnFilterWithParameter(
					"RetentionPlan",
					this.get("Id")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ClientStatus",
					FDLCConstants.ClientStatus.Onboarding
				));

				return filterGroup;
			},

			getClientIndividualsFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnFilterWithParameter(
					"RetentionPlan",
					this.get("Id")
				));

				filterGroup.add("ClientTypeIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ClientType",
					FDLCConstants.ClientType.Private
				));

				return filterGroup;
			},

			getClientLegalEntitiesFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnFilterWithParameter(
					"RetentionPlan",
					this.get("Id")
				));

				filterGroup.add("ClientTypeIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ClientType",
					FDLCConstants.ClientType.Entity
				));

				return filterGroup;
			},

			getClientLostFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnFilterWithParameter(
					"RetentionPlan",
					this.get("Id")
				));

				filterGroup.add("ClientStatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ClientStatus",
					FDLCConstants.ClientStatus.Lost
				));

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
				"name": "Type",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Type",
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
				"name": "Indicatorb59810d5-2e1a-48e2-addb-ed4132011592",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 5,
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
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Notes0d97355b-ddf1-4fb5-8f41-79a7d989ea26",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "Notes",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING23dfd719-9ec9-475a-a75f-1f8db0fe5ad2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Restriction",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab789ec8f8TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab789ec8f8TabLabelTabCaption"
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
				"name": "ClientIndividualsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab789ec8f8TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientLegalEntitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab789ec8f8TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientsOnboardingDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab789ec8f8TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ClientLostDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab789ec8f8TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4285e2acTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4285e2acTabLabelTabCaption"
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
				"name": "ContactAnniversaryDetailV2337dc234",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV24b71bd85",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV29efbcfe5",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2350e92cb",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2148dcf1a",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2da0d2904",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2d3b5bfb7",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2c2620c9f",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2ed1433d9",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2a8c946d0",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV22713d313",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2554984de",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4285e2acTabLabel",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Tab5011475cTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5011475cTabLabelTabCaption"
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
				"name": "ClientCheckDetailbeb25dc1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab5011475cTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab9ed3514aTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab9ed3514aTabLabelTabCaption"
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
				"name": "UpcomingEventsDetail89ede00b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab9ed3514aTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab0ee0bcd4TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0ee0bcd4TabLabelTabCaption"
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
				"name": "ExpensesDetailc6c57edf",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0ee0bcd4TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabde82a23dTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabde82a23dTabLabelTabCaption"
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
				"name": "OpportunitiesDetail8b5fe73d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabde82a23dTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail01741998",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabde82a23dTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab2df7a5b9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2df7a5b9TabLabelTabCaption"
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
				"name": "TeamsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2df7a5b9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2df7a5b9TabLabel",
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
				"parentName": "Tab2df7a5b9TabLabel",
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
				"parentName": "Tab2df7a5b9TabLabel",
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
					"order": 7
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 7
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
					"order": 8
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
