define("SalesPlanPage", ["FDLCConstants"], function (FDLCConstants) {
	return {
		entitySchemaName: "SalesPlan",
		attributes: {
			"OpportunitiesCollection": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"dataValueType": this.Terrasoft.DataValueType.COLLECTION,
				"value": []
            }
		},
		modules: /**SCHEMA_MODULES*/{
			"Indicatord334354d-df18-442f-8476-507925ef5605": {
				"moduleId": "Indicatord334354d-df18-442f-8476-507925ef5605",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatord334354d-df18-442f-8476-507925ef5605",
							"recordId": "cad7be49-77f6-462e-a6b2-1901f7437aa5",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore7f2343e-eca5-4b6e-9eda-7eed86177954": {
				"moduleId": "Indicatore7f2343e-eca5-4b6e-9eda-7eed86177954",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore7f2343e-eca5-4b6e-9eda-7eed86177954",
							"recordId": "cad7be49-77f6-462e-a6b2-1901f7437aa5",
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
				"entitySchemaName": "SalesPlanFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "SalesPlan"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "SalesPlan",
					"masterColumn": "Id"
				}
			},
			"TeamsDetail": {
				"schemaName": "TeamsDetail",
				"entitySchemaName": "Teams",
				"filter": {
					"detailColumn": "Curator",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "SalesPlan",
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
			"BusinessTripsDetail": {
				"schemaName": "BusinessTripsDetail",
				"entitySchemaName": "BusinessTrips",
				"filter": {
					"detailColumn": "ModifiedBy",
					"masterColumn": "Id"
				}
			},
			"EmployeeDetailb4d872b1": {
				"schemaName": "EmployeeDetail",
				"entitySchemaName": "Employee",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ExpensesDetail2c856ceb": {
				"schemaName": "ExpensesDetail",
				"entitySchemaName": "Expenses",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ProposalPreparationDetail": {
				"schemaName": "ProposalPreparationDetail",
				"entitySchemaName": "Proposal",
				"filterMethod": "filterProposalPreparation"
			},
			"ProposalReadyDetail": {
				"schemaName": "ProposalReadyDetail",
				"entitySchemaName": "Proposal",
				"filterMethod": "filterProposalReady"
			},
			"ProposalContractIssueDetail": {
				"schemaName": "ProposalContractIssueDetail",
				"filterMethod": "filterProposalContractIssue"
			},
			"ProposalOrderIssueDetail": {
				"schemaName": "ProposalOrderIssueDetail",
				"entitySchemaName": "Proposal",
				"filterMethod": "filterProposalOrderIssue"
			},
			"ProposalInvoiceIssueDetail": {
				"schemaName": "ProposalInvoiceIssueDetail",
				"entitySchemaName": "Proposal",
				"filterMethod": "filterProposalInvoiceIssue"
			},
			"OrdersDetail680de137": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"InvoicesDetailc051b15b": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"ClientOnboardingDetail": {
				"schemaName": "ClientsOnboardingDetail",
				"entitySchemaName": "Client",
				"filterMethod": "filterClientOnboarding"
			},
			"OrdersProcessingDetail": {
				"schemaName": "OrdersProcessingDetail",
				"entitySchemaName": "Order",
				"filterMethod": "filterOrdersProcessing"
			},
			"OrdersDeliveredDetail": {
				"schemaName": "OrdersDeliveredDetail",
				"entitySchemaName": "Order",
				"filterMethod": "filterOrdersDelivered"
			},
			"OrdersShippedDetail": {
				"schemaName": "OrdersShippedDetail",
				"entitySchemaName": "Order",
				"filterMethod": "filterOrdersShipped"
			},
			"LeadsDetailf29bfedc": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"LeadsDetaild6e72aea": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"LeadsDetaila21d1262": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"LeadsDetaile8ec3ac4": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"ProposalLostDetail": {
				"schemaName": "ProposalLostDetail",
				"entitySchemaName": "Proposal",
				"filterMethod": "filterProposalLost"
			},
			"OpportunitiesDetail92ab040b": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filterMethod": "getDelayedOpportunitiesFilter"
			},
			"ProposalWinDetail": {
				"schemaName": "ProposalWinDetail",
				"entitySchemaName": "Proposal",
				"filterMethod": "getProposalWinFilter"
			},
			"OpportunitiesDetailfba819d9": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "SalesPlan",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetailaf00a327": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "SalesPlan",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetaila32a8ed8": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "SalesPlan",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			init: function () {
				this.callParent(arguments);

				var opportunitiesCollection = this.get("OpportunitiesCollection");

				const select = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Opportunities"
				});
				
				select.addColumn(this.folderColumnName, "SalesPlan");

				select.filters.add("salesPlanFilter", this.Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"SalesPlan",
					this.get("PrimaryColumnValue")));

				select.execute(function (response) {
					if (response &&
						response.success &&
						response?.collection?.collection?.items?.length > 0) {
						response.collection.each(function (opportunity) {
							opportunitiesCollection.push(opportunity.values.Id);
						}, this);

						this.set("OpportunitiesCollection", opportunitiesCollection);
					}
				}, this);
			},

			getDelayedOpportunitiesFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnFilterWithParameter(
					"SalesPlan",
					this.get("Id")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Stage",
					FDLCConstants.OpportunityStages.ClosedDelayed
				));

				return filterGroup;
			},

			filterOrdersShipped: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.OrderStatus.Shipped
				));

				return filterGroup;
			},

			filterOrdersDelivered: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.OrderStatus.Delivered
				));

				return filterGroup;
			},

			filterOrdersProcessing: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.OrderStatus.Processing
				));

				return filterGroup;
			},

			filterClientOnboarding: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"[Opportunities:Client].Id",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ClientStatus",
					FDLCConstants.ClientStatus.Onboarding
				));

				return filterGroup;
			},

			filterProposalInvoiceIssue: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.InvoiseIssue
				));

				return filterGroup;
			},

			filterProposalLost: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.Lost
				));

				return filterGroup;
			},

			getProposalWinFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.Win
				));

				return filterGroup;
			},

			filterProposalOrderIssue: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.OrderIssue
				));

				return filterGroup;
			},

			filterProposalContractIssue: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.ContractIssue
				));

				return filterGroup;
			},

			filterProposalReady: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.Ready
				));

				return filterGroup;
            },

			filterProposalPreparation: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("idFilter", Terrasoft.createColumnInFilterWithParameters(
					"Opportunity",
					this.get("OpportunitiesCollection")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.ProposalPreparation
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
					"contentType": 5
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
				"name": "LOOKUP303436af-23b7-4ae7-b7fd-249443160c58",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Opportunity",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Indicatord334354d-df18-442f-8476-507925ef5605",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 6,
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
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Indicatore7f2343e-eca5-4b6e-9eda-7eed86177954",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 11,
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
				"index": 6
			},
			{
				"operation": "insert",
				"name": "MainGoal",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "MainGoal",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TargetContract",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "TargetContracts",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CampaignDescription",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "CampaignDescription",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabb1d596d2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb1d596d2TabLabelTabCaption"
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
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabb1d596d2TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabb1d596d2TabLabelGroup868905f6",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb1d596d2TabLabelGroup868905f6GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabb1d596d2TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabb1d596d2TabLabelGridLayout3ff400dd",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabb1d596d2TabLabelGroup868905f6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING96fb81dc-e59e-4c62-8773-a18dd93e9b3d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tabb1d596d2TabLabelGridLayout3ff400dd"
					},
					"bindTo": "Restriction",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayout3ff400dd",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Notesda225274-7bde-486a-87d9-acde4cf9fb67",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 4,
						"layoutName": "Tabb1d596d2TabLabelGridLayout3ff400dd"
					},
					"bindTo": "Notes",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayout3ff400dd",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabb1d596d2TabLabelGroup523ade1b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb1d596d2TabLabelGroup523ade1bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabb1d596d2TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabb1d596d2TabLabelGroup523ade1b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING6ac5d407-e105-46a6-9a66-2dc044a80d97",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Tabb1d596d2TabLabelGridLayoutedc199b4"
					},
					"bindTo": "KPI1",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING86976ba6-0f62-4c4b-9f10-562503bbdee0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 12,
						"row": 0,
						"layoutName": "Tabb1d596d2TabLabelGridLayoutedc199b4"
					},
					"bindTo": "KPI4",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING2f241569-ee4e-467f-94de-3d6ba6cf575e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 0,
						"row": 2,
						"layoutName": "Tabb1d596d2TabLabelGridLayoutedc199b4"
					},
					"bindTo": "KPI2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING347d5486-a8d7-4678-a254-ea3d9d134910",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 12,
						"row": 2,
						"layoutName": "Tabb1d596d2TabLabelGridLayoutedc199b4"
					},
					"bindTo": "KPI5",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING7a1ca2ac-9235-4660-baa3-b0fa9cf0364c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 0,
						"row": 4,
						"layoutName": "Tabb1d596d2TabLabelGridLayoutedc199b4"
					},
					"bindTo": "KPI3",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING74085ff0-b409-4e7e-9f2f-ddba51c91448",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 2,
						"column": 12,
						"row": 4,
						"layoutName": "Tabb1d596d2TabLabelGridLayoutedc199b4"
					},
					"bindTo": "KPI6",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb1d596d2TabLabelGridLayoutedc199b4",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe0f6530eTabLabelTabCaption"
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
				"name": "Tabe0f6530eTabLabelGroupf9d10034",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe0f6530eTabLabelGroupf9d10034GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGridLayout8ccce4fa",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabelGroupf9d10034",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATc3cc0a0f-fcf9-42e7-9c2c-2070e4015d0b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout8ccce4fa"
					},
					"bindTo": "OppoQuantityQ",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout8ccce4fa",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATabb2c790-ff55-4995-ab72-9ff0fc352ee6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout8ccce4fa"
					},
					"bindTo": "OppoBudgetQ",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout8ccce4fa",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail92ab040b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGroup0c2663f7",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe0f6530eTabLabelGroup0c2663f7GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGridLayout9ce8b5f0",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabelGroup0c2663f7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATdbd098fe-bf9f-434d-b10e-13ddb7200db8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout9ce8b5f0"
					},
					"bindTo": "OppoQuantityP",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout9ce8b5f0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT06ada36f-188a-40f8-b794-5e17ef4f9a3e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout9ce8b5f0"
					},
					"bindTo": "OppoBudgetP",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout9ce8b5f0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetailfba819d9",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGroupa95f251d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe0f6530eTabLabelGroupa95f251dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGridLayout92bb3c2f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabelGroupa95f251d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT5fb8dbf0-222c-446a-864f-7d6fdaa03749",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout92bb3c2f"
					},
					"bindTo": "OppoQuantityPD",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout92bb3c2f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT329d034a-3bfa-434c-8726-d7544080522a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout92bb3c2f"
					},
					"bindTo": "OppoBudgetPD",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout92bb3c2f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetailaf00a327",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGroupc6de6e40",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe0f6530eTabLabelGroupc6de6e40GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabe0f6530eTabLabelGridLayout19094618",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabe0f6530eTabLabelGroupc6de6e40",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT63e29714-150d-44f0-a117-4577aceb6e68",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout19094618"
					},
					"bindTo": "OppoQuantityDev",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout19094618",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATc5275aff-9a52-49ab-a495-ca0d70db823b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabe0f6530eTabLabelGridLayout19094618"
					},
					"bindTo": "OppoBudgetDev",
					"enabled": true
				},
				"parentName": "Tabe0f6530eTabLabelGridLayout19094618",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetaila32a8ed8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe0f6530eTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab0d82e779TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0d82e779TabLabelTabCaption"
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
				"name": "ProposalPreparationDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProposalReadyDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProposalContractIssueDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProposalOrderIssueDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ProposalInvoiceIssueDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ProposalLostDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ProposalWinDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "OrdersDetail680de137",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "InvoicesDetailc051b15b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0d82e779TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tabd974edb5TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd974edb5TabLabelTabCaption"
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
				"name": "ClientOnboardingDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabd974edb5TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab20a1e531TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20a1e531TabLabelTabCaption"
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
				"name": "OrdersProcessingDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab20a1e531TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OrdersDeliveredDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab20a1e531TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OrdersShippedDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab20a1e531TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab19faf513TabLabelTabCaption"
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
				"name": "Tab19faf513TabLabelGroupf53f740b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab19faf513TabLabelGroupf53f740bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGridLayoutfebc7480",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab19faf513TabLabelGroupf53f740b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATa23e0627-59f9-44a8-ba81-21c19025a04d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayoutfebc7480"
					},
					"bindTo": "LeadsQuantityNQ",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayoutfebc7480",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATb3052709-bcb5-4a9d-ad53-b2a685673f78",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayoutfebc7480"
					},
					"bindTo": "LeadsBudgetNQ",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayoutfebc7480",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadsDetailf29bfedc",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGroupf5eed34a",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab19faf513TabLabelGroupf5eed34aGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGridLayout329c9dc2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab19faf513TabLabelGroupf5eed34a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT3459c8ff-f3be-4509-857c-95f7de2940c8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayout329c9dc2"
					},
					"bindTo": "LeadsQuantityQ",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayout329c9dc2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT48888d55-ed79-489b-9218-0c60ee3c7ae7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayout329c9dc2"
					},
					"bindTo": "LeadsBudgetQ",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayout329c9dc2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadsDetaild6e72aea",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGroup0633d442",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab19faf513TabLabelGroup0633d442GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGridLayoutf527fc2e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab19faf513TabLabelGroup0633d442",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT408e2608-4e43-4968-8bb4-4e386acc7404",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayoutf527fc2e"
					},
					"bindTo": "LeadsQuantityMQL",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayoutf527fc2e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT96879b72-d053-4371-9be0-3f3a10d9e6a1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayoutf527fc2e"
					},
					"bindTo": "LeadsBudgetMQL",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayoutf527fc2e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadsDetaila21d1262",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGroup7affec4a",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab19faf513TabLabelGroup7affec4aGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab19faf513TabLabelGridLayout49c8c02b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab19faf513TabLabelGroup7affec4a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATeb51947d-8c08-4519-84d9-fa342fc70a57",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayout49c8c02b"
					},
					"bindTo": "LeadsQuantityHS",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayout49c8c02b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT0bf51aad-fc9e-4c61-adc4-38ed65924bb2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab19faf513TabLabelGridLayout49c8c02b"
					},
					"bindTo": "LeadsBudgetHS",
					"enabled": true
				},
				"parentName": "Tab19faf513TabLabelGridLayout49c8c02b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadsDetaile8ec3ac4",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab19faf513TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab20716396TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20716396TabLabelTabCaption"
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
				"name": "EmployeeDetailb4d872b1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab20716396TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4fe2251dTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fe2251dTabLabelTabCaption"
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
				"name": "ExpensesDetail2c856ceb",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4fe2251dTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab272392dbTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab272392dbTabLabelTabCaption"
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
				"name": "TeamsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab272392dbTabLabel",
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
				"parentName": "Tab272392dbTabLabel",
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
				"parentName": "Tab272392dbTabLabel",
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
				"parentName": "Tab272392dbTabLabel",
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
					"order": 10
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
