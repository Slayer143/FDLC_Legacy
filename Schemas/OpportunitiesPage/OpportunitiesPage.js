define("OpportunitiesPage", ["FDLCConstants", "BaseFiltersGenerateModule", "BusinessRuleModule", "ConfigurationConstants",
	"ProcessModuleUtilities", "GoogleTagManagerUtilities", "CompletenessMixin",
	"ConfigurationCompletenessIndicatorGenerator", "CompletenessIndicator", "TooltipUtilities",
	"ConfidenceLevelMixin", "css!CompletenessCSSV2"],
	function (FDLCConstants, BaseFiltersGenerateModule, BusinessRuleModule, ConfigurationConstants, ProcessModuleUtilities, GoogleTagManagerUtilities) {
	return {
		entitySchemaName: "Opportunities",
		attributes: {
			"AccountStatus": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"caption": { "bindTo": "Resources.Strings.AccountStatusCaption" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"referenceSchemaName": "AccountStatus"
            },

			"AccountType": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"caption": { "bindTo": "Resources.Strings.AccountTypeCaption" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"referenceSchemaName": "AccountType"
			},

			"AccountPrimaryContact": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"caption": { "bindTo": "Resources.Strings.AccountPrimaryContactCaption" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"referenceSchemaName": "Contact"
			},

			"AccountOwner": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"caption": { "bindTo": "Resources.Strings.AccountOwnerCaption" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"referenceSchemaName": "Contact"
			},

			"AccountOldId": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"caption": { "bindTo": "Resources.Strings.AccountOldIdCaption" },
				"dataValueType": this.Terrasoft.DataValueType.TEXT,
			},

			"CompletenessValue": {
				dataValueType: Terrasoft.DataValueType.INTEGER,
				value: 0
			},
			"CreatedOn": {
				dataValueType: Terrasoft.DataValueType.DATE
			},
			"DueDate": {
				dataValueType: Terrasoft.DataValueType.DATE,
				dependencies: [
					{
						columns: ["Stage"],
						methodName: "onStageChangedSetDueDate"
					}
				]
			},
			"Partner": {
				dependencies: [
					{
						columns: ["Stage"],
						methodName: "updatePartnerValue"
					}
				]
			},
			"Owner": {
				dataValueType: Terrasoft.DataValueType.LOOKUP,
				lookupListConfig: {
					filter: function () {
						return this.getOwnerFilter("Type");
					}
				},
				dependencies: [
					{
						columns: ["ResponsibleDepartment"],
						methodName: "setOpportunityByResponsibleDepartment"
					}
				]
			},
			"CloseReason": {
				dependencies: [
					{
						columns: ["Stage", "Probability"],
						methodName: "clearCloseReason"
					}
				]
			},
			"Stage": {
				lookupListConfig: {
					orders: [{ columnPath: "Number" }],
					columns: ["End", "MaxProbability"],
					filters: [
						function () {
							var filterGroup = Ext.create("Terrasoft.FilterGroup");

							var hiddenStagesFilter = Terrasoft.createColumnInFilterWithParameters("Id",
								[
									FDLCConstants.OpportunityStages.ProposalIndividualPrice,
									FDLCConstants.OpportunityStages.ProposalSpecialMaterials,
									FDLCConstants.OpportunityStages.ProposalFormingSalesTeam
								]);
							hiddenStagesFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
							hiddenStagesFilter.Name = "hiddenStagesFilter";
							filterGroup.add(hiddenStagesFilter);

							return filterGroup;
                        }
					]
				}
			},
			"Mood": {
				lookupListConfig: {
					orders: [{ columnPath: "Position" }]
				}
			},
			"Probability": {
				"dependencies": [
					{
						"columns": ["Stage"],
						"methodName": "setProbabilityByStage"
					}
				]
			},
			"ResponsibleDepartment": {
				lookupListConfig: {
					columns: ["SalesDirector"]
				}
			},
			"Client": {
				"caption": { "bindTo": "Resources.Strings.Client" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"multiLookupColumns": ["Contact", "Account"],
				"isRequired": false //true
			},
			"DecisionMaker": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"name": "DecisionMaker",
				"caption": { "bindTo": "Resources.Strings.DecisionMakerCaption" },
				"usageType": this.Terrasoft.EntitySchemaColumnUsageType.General,
				"isLookup": true,
				"referenceSchemaName": "Contact"
			},
			"ConfidenceLevelWidgetFeatureEnabled": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"value": Terrasoft.Features.getIsEnabled("ConfidenceLevelWidget")
			},
			"Mood": {
				lookupListConfig: {
					orders: [{ columnPath: "Percent" }],
					columns: ["Percent"]
				}
			},
			"MoodValue": {
				onChange: "onConfidenceWidgetColumnChanged",
			},

			"ConfidenceIcons": {
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": []
			},
			"DaysInFunnel": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"value": "0",
				onChange: "onConfidenceWidgetColumnChanged",
			}
		},
		mixins: {
			CompletenessMixin: "Terrasoft.CompletenessMixin",
			TooltipUtilitiesMixin: "Terrasoft.TooltipUtilities",
			confidenceLevelMixin: "Terrasoft.ConfidenceLevelMixin"
		},
		messages: {
			"GetConfidenceLevelWidgetConfig": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"SliderValueChanged": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"ConfidenceIconChanged": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateConfidenceLevelWidgetValues": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},
			"RefreshDecisionMaker": {
				"mode": Terrasoft.MessageMode.PTP,
				"direction": Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"ReloadDashboardItems": {
				"mode": Terrasoft.MessageMode.BROADCAST,
				"direction": Terrasoft.MessageDirectionType.PUBLISH
			},
			"GetMasterRecordClientId": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"CallReloadEntity": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			}
        },
		modules: /**SCHEMA_MODULES*/{
			"AccountProfile": {
				"config": {
					"schemaName": "AccountProfileSchema",
					"isSchemaConfigInitialized": true,
					"useHistoryState": false,
					"parameters": {
						"viewModelConfig": {
							"masterColumnName": "Account",
							"profileColumnName": "Account"
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"OpportunityContacts": {
				"schemaName": "OpportunityContactDetailV2",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Opportunity"
				}
			},
			"StageInOpportunity": {
				"schemaName": "StageInOpportunityDetailV2",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Opportunity"
				}
			},
			"OpportunityProduct": {
				"schemaName": "OpportunityProductDetailV2",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Opportunity"
				},
				"subscriber": {
					"methodName": "onOpportunityProductChanged"
				}
			},
			"OpportunityCompetitor": {
				"schemaName": "OpportunityCompetitorDetailV2",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Opportunity"
				}
			},
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "OpportunitiesFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Opportunities"
				}
			},
			"OpportunityTacticHistory": {
				"schemaName": "OpportunityTacticHistoryDetailV2",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Opportunity"
				}
			},
			"ContactsAccount": {
				"schemaName": "AccountContactsDetailV2",
				"filter": {
					"masterColumn": "Account",
					"detailColumn": "Account"
				},
				"defaultValues": {
					"Account": {
						"masterColumn": "Account"
					}
				},
				"useRelationship": true,
				"filterMethod": "contactAccountFilter",
				"captionName": "CustomerContacts"
			},
			"OpportunityAccount": {
				"schemaName": "OpportunityDetailV2",
				"filter": {
					"masterColumn": "Account",
					"detailColumn": "Account"
				},
				"defaultValues": {
					"Account": {
						"masterColumn": "Account"
					}
				},
				"useRelationship": true,
				"filterMethod": "opportunityAccountFilter",
				"captionName": "CustomerOpportunitiesCaption"
			},
			"ActivitiesAccount": {
				"schemaName": "AccountHistoryActivityDetail",
				"filter": {
					"masterColumn": "Account",
					"detailColumn": "Account"
				},
				"defaultValues": {
					"Account": {
						"masterColumn": "Account"
					}
				},
				"useRelationship": true,
				"captionName": "CustomerActivitiesCaption",
				"filterMethod": "contactAccountFilter"
			},
			"FilesAccount": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "AccountFile",
				"filter": {
					"masterColumn": "Account",
					"detailColumn": "Account"
				},
				"captionName": "CustomerFilesCaption",
				"filterMethod": "contactAccountFilter"
			},
			"OpportunityContact": {
				"schemaName": "OpportunityDetailV2",
				"filter": {
					"masterColumn": "Contact",
					"detailColumn": "Contact"
				},
				"defaultValues": {
					"Contact": {
						"masterColumn": "Contact"
					}
				},
				"useRelationship": false,
				"filterMethod": "opportunityAccountFilter",
				"captionName": "CustomerOpportunitiesCaption"
			},
			"ActivitiesContact": {
				"schemaName": "ContactHistoryActivityDetail",
				"filter": {
					"masterColumn": "Contact",
					"detailColumn": "Contact"
				},
				"defaultValues": {
					"Contact": {
						"masterColumn": "Contact"
					}
				},
				"useRelationship": false,
				"captionName": "CustomerActivitiesCaption",
				"filterMethod": "contactAccountFilter"
			},
			"FilesContact": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ContactFile",
				"filter": {
					"masterColumn": "Contact",
					"detailColumn": "Contact"
				},
				"captionName": "CustomerFilesCaption",
				"filterMethod": "contactAccountFilter"
			},
			"OpportunityInStageDetail": {
				"schemaName": "OpportunityInStageDetail",
				"entitySchemaName": "OpportunityInStage",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Opportunities",
					"masterColumn": "Id"
				}
			},
			"EventsDetail": {
				"schemaName": "EventsDetail",
				"entitySchemaName": "Events",
				"filter": {
					"detailColumn": "Opportunities",
					"masterColumn": "Id"
				}
			},
			"ClientGiftsDetail": {
				"schemaName": "ClientGiftsDetail",
				"entitySchemaName": "ClientGifts",
				"filter": {
					"detailColumn": "Opportunities",
					"masterColumn": "Id"
				}
			},
			"ProposalDetail": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "NewCustomer"
				},
				"filterMethod": "filterContactAnniversary"
			},
			"ProductsDetail": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			},
			"MeetingsDetail": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"DelayedOpportunitiesDetail": {
				"schemaName": "DelayedOpportunitiesDetail",
				"entitySchemaName": "DelayedOpportunities",
				"filter": {
					"detailColumn": "Opportunities",
					"masterColumn": "Id"
				}
			},
			"InvoicesDetail": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"OrdersDetail": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ContractDetailV1": {
				"schemaName": "ContractDetailV1",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			},
			"PlansDetailbd30dbdd": {
				"schemaName": "PlansDetail",
				"entitySchemaName": "Plans",
				"filter": {
					"detailColumn": "ActionPlans",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2eeb2d37d": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Opportunities",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetaild26b3daa": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"OrdersReady": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				},
				"filterMethod": "filterReadyOrders"
			},
			"ProposalReady": {
				"schemaName": "ProposalReadyDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				},
				"filterMethod": "filterReadyProposal"
			},
			"ProposalWin": {
				"schemaName": "ProposalWinDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				},
				"filterMethod": "filterWinProposal"
			},
			"ProposalLost": {
				"schemaName": "ProposalLostDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				},
				"filterMethod": "filterLostProposal"
			},
			"MailDetail": {
				"schemaName": "MailDetail",
				"entitySchemaName": "Mail",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ProposalDetail48192ae4": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ProposalReadyDetail11131fad": {
				"schemaName": "ProposalReadyDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ProposalWinDetailfa7c92d6": {
				"schemaName": "ProposalWinDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ProposalLostDetail21bca0b1": {
				"schemaName": "ProposalLostDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"OrdersDetail50f79301": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"OrdersDetail3db7cfa7": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ContractDetailV1d2f8baa0": {
				"schemaName": "ContractDetailV1",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Proposal",
					"masterColumn": "Id"
				}
			},
			"InvoicesDetail064fd521": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"ProductsDetail48b8b0ab": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Id"
				}
			},
			"PlansDetailbe301128": {
				"schemaName": "PlansDetail",
				"entitySchemaName": "Plans",
				"filter": {
					"detailColumn": "ActionPlans",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"DelayedOpportunitiesTabLabel": {
				"227a7ff6-6ba3-43b0-9d44-04b6dde3a039": {
					"uId": "227a7ff6-6ba3-43b0-9d44-04b6dde3a039",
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
								"attribute": "Stage"
							},
							"rightExpression": {
								"type": 0,
								"value": "bbacfe2e-0ff4-4a2e-8c01-be0c12c603e7",
								"dataValueType": 10
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			similarRecordsFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("opportunityTypeIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"OpportunityType",
					this.get("OpportunityType")
				));

				filterGroup.add("opportunityModelIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"OpportunityModel",
					this.get("OpportunityModel")
				));

				filterGroup.add("clientTypeIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ClientType",
					this.get("ClientType")
				));

				filterGroup.add("potentionalTypeIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"PotentionalType",
					this.get("PotentionalType")
				));

				filterGroup.add("salesChannelIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"SalesChannel",
					this.get("SalesChannel")
				));

				return filterGroup;
            },

			filterContract: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
				filterGroup.add("AccountIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Client.Account",
					this.get("Account")
				));

				return filterGroup;
			},

			filterOpportunities: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
				filterGroup.add("AccountIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Account",
					this.get("Account")
				));
				filterGroup.add("OpportunityTypeIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"OpportunityType",
					this.get("OpportunityType")
				));

				return filterGroup;
			},

			filterWinProposal: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("PrimaryContactIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Opportunity",
					this.get("Id")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.Win
				));

				return filterGroup;
			},

			filterReadyProposal: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("PrimaryContactIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Opportunity",
					this.get("Id")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.Ready
				));

				return filterGroup;
			},

			filterReadyOrders: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

				filterGroup.add("PrimaryContactIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Id",
					this.get("Opportunity")
				));

				filterGroup.add("StatusIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.OrderStatus.Shipped
				));

				return filterGroup;
			},

			filterLostProposal: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add("PrimaryContactIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Opportunity",
					this.get("Id")
				));

				filterGroup.add("StatustIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Status",
					FDLCConstants.ProposalStatus.Lost
				));

				return filterGroup;
			},

			filterContactAnniversary: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
				filterGroup.add("PrimaryContactIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Contact",
					this.get("Account.PrimaryContact")
				));

				return filterGroup;
            },

			_addGTMForConfidencaWidget: function () {
				var data = this._getGTMConfidencaWidgeData();
				GoogleTagManagerUtilities.actionModule(data);
			},
			_getGTMConfidencaWidgeData: function () {
				return {
					action: "ConfidanceWidgetMoodValueChanged",
					moduleName: "ConfidenceLevelWidgetModule",
					schemaName: "ConfidenceLevelWidgetModule"
				};
			},
			isMetricsContainerVisible: function () {
				return this.getIsFeatureEnabled("OpportunityMetrics") && !this.$ConfidenceLevelWidgetFeatureEnabled;
			},
			isLabelMetricsContainerVisible: function () {
				return this.get("DaysAtStageVisible");
			},
			getIsConfidenceLevelWidgetVisible: function () {
				return this.$ConfidenceLevelWidgetFeatureEnabled;
			},
			getProbabilityMetricValue: function () {
				return this.get("Probability");
			},
			getProbabilityMetricHint: function () {
				return this.get("Resources.Strings.ProbabilityMetricHint");
			},
			getProbabilityMetricCaption: function () {
				return this.get("Resources.Strings.ProbabilityCaption");
			},
			// @override
			onDetailChanged: function () {
				this.callParent(arguments);
				this.calculateCompleteness();
			},
			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				var actionDashboardModuleId = this.getModuleId("ActionsDashboardModule");
				const opportunityContactsDetailSandboxId = this.getDetailId("OpportunityContacts");

				this.sandbox.subscribe("ReloadCard", this.onReloadCard, this, [actionDashboardModuleId]);

				this.sandbox.subscribe("RefreshDecisionMaker", this.refreshDecisionMaker, this,
					[opportunityContactsDetailSandboxId]);

				this.sandbox.subscribe("GetMasterRecordClientId", function () {
					return this.get("Client");
				}, this, ["GetMasterRecordClientId"]);

				this.sandbox.subscribe("CallReloadEntity", function () {
					this.reloadEntity();
				}, this, ["CallReloadEntity"]);

				if (this.$ConfidenceLevelWidgetFeatureEnabled) {
					this.sandbox.subscribe("GetConfidenceLevelWidgetConfig",
						this.getConfidenceLevelConfig, this, [this._getConfidenceLevelWidgetSandboxId()]);
					this.sandbox.subscribe("SliderValueChanged", this.onSliderValueChanged, this,
						[this._getConfidenceLevelWidgetSandboxId()]);
					this.sandbox.subscribe("ConfidenceIconChanged", this.onConfidenceIconChanged, this,
						[this._getConfidenceLevelWidgetSandboxId()]);
				}
			},

			fillAccountVirtualColumns: function () {
                if (this.get("Account")) {
					var accountESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: "Account"
					});

					accountESQ.addColumn("Status");
					accountESQ.addColumn("Type");
					accountESQ.addColumn("PrimaryContact");
					accountESQ.addColumn("Owner");
					accountESQ.addColumn("OldId");

					accountESQ.getEntity(this.get("Account"), function (result) {
                        if (result.success) {
							this.set("AccountStatus", result.entity.values.Status);
							this.set("AccountType", result.entity.values.Type);
							this.set("AccountPrimaryContact", result.entity.values.PrimaryContact);
							this.set("AccountOwner", result.entity.values.Owner);
							this.set("AccountOldId", result.entity.values.OldId);
                        }
                    }, this);
                }
            },

			// @override
			onEntityInitialized: function () {
				this.callParent(arguments);

				this.fillAccountVirtualColumns();

				var stage = this.get("Stage") ? this.get("Stage").value : null;
				if (!stage) {
					this.loadLookupDisplayValue("Stage", "a708e319-0e38-4a41-88d1-c42beffc63b4"); // Qualification
					this.set("Stage", { value: "a708e319-0e38-4a41-88d1-c42beffc63b4" }); // Qualification
				}
				if (this.isEditMode()) {
					var collection = this.get("MissingParametersCollection");
					collection.clear();
					this.set("CompletenessValue", 0);
					this.calculateCompleteness();
				}
				this.updateOpportunityDaysValues();
				this.loadOpportunityMoodValues(function () {
					this._loadConfidenceLevelWidgetModule();
				}, this);	
			},
			// @override
			init: function () {
				this.set("MissingParametersCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.callParent(arguments);
				this.on("change:Client", this.updateDetailsOnChange, this);
			},
			// @override
			save: function () {
				this.callParent(arguments);
				if (this.changedValues && this.changedValues.MoodValue) {
					this._addGTMForConfidencaWidget();
				}
			},
			// @override
			onSaved: function () {
				this.callParent(arguments);
				if (!this.isNewMode() && !this.get("IsProcessMode")) {
					this.calculateCompleteness();
				}
				this.updateOpportunityDaysValues();
				this.updateDetail({ detail: "OpportunityTacticHistory" });
				var stage = this.get("Stage");
				this.set("isStageEnabled", !stage || !stage.End);
				if (this.getIsFeatureDisabled("ChangeEntityActivitiesAndProcessOwner")) {
					this.tryChangeActivitiesOwner();
				}

				this.reloadEntity();
			},
			refreshDecisionMaker: function () {
				var decisionMakerEsq = this.getDecisionMakerEsq();
				decisionMakerEsq.getEntityCollection(function (response) {
					var row;
					if (response && response.success) {
						var collection = response.collection;
						if (collection.getCount() > 0) {
							row = collection.getByIndex(0);
						}
					}
					this.onDecisionMakerEsqComplete(row);
				}, this);
			},
			updateDaysInFunnelValue: function (dueDate) {
				dueDate = dueDate || new Date();
				var createdOnValue = this.get("CreatedOn") || new Date();
				var dateNow = Terrasoft.clearTime(dueDate);
				createdOnValue = Terrasoft.clearTime(createdOnValue);
				var days = Terrasoft.dateDiffDays(createdOnValue, dateNow);
				days = Terrasoft.getFormattedNumberValue(days,
					{
						type: Terrasoft.DataValueType.INTEGER,
						useThousandSeparator: false
					});
				this.set("DaysInFunnel", days > 0 ? days : "0");
			},
			updateOpportunityDaysValues: function () {
				this.set("DaysAtStage", "");
				this.set("DaysAtStageVisible", false);
				var esq = this.createOpportunityInStageEsq();
				esq.getEntityCollection(function (result) {
					var oppHasStages = result.success && !result.collection.isEmpty();
					if (oppHasStages) {
						var oppInStageEntity = result.collection.getByIndex(0);
						this.setOpportunityDaysValues({
							startDate: oppInStageEntity.get("StartDate"),
							dueDate: oppInStageEntity.get("DueDate")
						});
					} else {
						this.updateDaysInFunnelValue();
					}
				}, this);
			},
			getStageEndStatusEsq: function () {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "OpportunityStage"
				});
				esq.addColumn("End");
				return esq;
			},
			onStageChangedSetDueDate: function () {
				var stage = this.get("Stage");
				if (stage && stage.value && stage.End === undefined) {
					var esq = this.getStageEndStatusEsq();
					esq.getEntity(stage.value, function (response) {
						var stageItem = response.entity;
						if (!(response.success && stageItem)) {
							return;
						}
						stage.End = Boolean(stageItem.get("End"));
						this.set("Stage", stage);
						this.setCurrentDate();
					}, this);
				} else {
					this.setCurrentDate();
				}
			},
			setCurrentDate: function () {
				var stage = this.get("Stage");
				if (stage && stage.End) {
					var currentDateTime = this.getSysDefaultValue(Terrasoft.SystemValueType.CURRENT_DATE_TIME);
					this.set("DueDate", currentDateTime);
				}
			},
			updatePartnerValue: function () {
			},
			createOpportunityInStageEsq: function () {
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "OpportunityInStage"
				});
				var stage = this.get("Stage");
				var stageIdValue = stage.value;
				esq.addColumn("StartDate");
				esq.addColumn("DueDate");
				esq.filters.add("Opportunity", esq.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "Opportunity", this.get("Id")));
				esq.filters.add("Stage", esq.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "Stage", stageIdValue));
				esq.filters.add("Historical", esq.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "Historical", false));
				return esq;
			},
			clearCloseReason: function () {
				var stage = this.get("Stage");
				if (stage && !Terrasoft.isEmptyGUID(stage.value) && !stage.End && this.get("Probability") !== 0) {
					this.set("CloseReason", null);
				}
			},
			setProbabilityByStage: function () {
				var stage = this.get("Stage");
				var stageId;
				if (stage) {
					stageId = stage.value;
				} else {
					return;
				}
				if (stageId === ConfigurationConstants.Opportunity.Stage.RejectedByUs ||
					stageId === ConfigurationConstants.Opportunity.Stage.TranslationIntoAnotherProcess ||
					stageId === ConfigurationConstants.Opportunity.Stage.FinishedWithLoss) {
					this.set("Probability", 0);
				}
			},
			setOpportunityDaysValues: function (dates) {
				dates = dates || {};
				this.updateDaysInFunnelValue(dates.dueDate);
				var stage = this.get("Stage");
				var showLabel = !stage.End && this.Ext.isDefined(dates.startDate);
				if (!showLabel) {
					return;
				}
				var dateNow = Terrasoft.clearTime(new Date());
				var days = Terrasoft.dateDiffDays(dates.startDate, dateNow);
				this.set("DaysAtStageVisible", showLabel);
				days = Terrasoft.getFormattedNumberValue(days,
					{
						type: Terrasoft.DataValueType.INTEGER,
						useThousandSeparator: false
					});
				this.set("DaysAtStage", days > 0 ? days : "0");
			},
			calculateCompleteness: function () {
				var config = {
					recordId: this.get("Id"),
					schemaName: this.entitySchemaName
				};
				this.mixins.CompletenessMixin.getCompleteness.call(this, config, this.calculateCompletenessResponce, this);
			},
			calculateCompletenessResponce: function (completenessResponce) {
				if (this.Ext.isEmpty(completenessResponce)) {
					return;
				}
				var missingParametersCollection = completenessResponce.missingParametersCollection;
				var completeness = completenessResponce.completenessValue;
				var scale = completenessResponce.scale;
				if (!this.Ext.isEmpty(missingParametersCollection)) {
					var collection = this.get("MissingParametersCollection");
					collection.clear();
					collection.loadAll(missingParametersCollection);
				}
				if (this.Ext.isObject(scale) && this.Ext.isArray(scale.sectorsBounds)) {
					this.set("CompletenessSectorsBounds", scale.sectorsBounds);
				}
				if (this.Ext.isNumber(completeness)) {
					this.set("CompletenessValue", completeness);
				}
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "ConfidenceLevelWidgetContainer",
				"values": {
					"id": "ConfidenceLevelWidgetContainer",
					"selectors": {
						"wrapEl": "#ConfidenceLevelWidgetContainer"
					},
					"itemType": 0,
					"classes": {
						"wrapClassName": [
							"confidencelevel-widget-wrap-container"
						]
					},
					"items": [],
					"markerValue": "ConfidenceLevelWidgetContainer",
					"collapseEmptyRow": true,
					"visible": {
						"bindTo": "getIsConfidenceLevelWidgetVisible"
					}
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Name09ec0eb1-94c9-4445-8b7d-009c51e58d9b",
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
				"name": "Stage",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Stage",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NewCustomer",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "NewCustomer",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Client",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "SalesPlan",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "SalesPlan"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "MetricsContainer",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6
					},
					"itemType": 7,
					"classes": {
						"wrapClassName": [
							"ts-metrics-container"
						]
					},
					"items": [],
					"visible": {
						"bindTo": "isMetricsContainerVisible"
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "MoodContainer",
				"values": {
					"items": [],
					"itemType": 7,
					"classes": {
						"wrapClassName": [
							"ts-metric-item",
							"ts-mood-container"
						]
					}
				},
				"parentName": "MetricsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OpportunityMood",
				"values": {
					"generator": "ImageListGenerator.generateImageList",
					"bindTo": "Mood",
					"id": "MoodImageList",
					"schemaName": "OpportunityMood",
					"schemaColumn": "Image",
					"caption": {
						"bindTo": "Resources.Strings.MoodListCaption"
					},
					"controlConfig": {
						"wrapClasses": [
							"opportunity-mood-image-list image-list"
						],
						"modalBoxClasses": [
							"opportunity-mood-image-list"
						]
					},
					"markerValue": "OpportunityMood",
					"tips": []
				},
				"parentName": "MoodContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MoodTip",
				"values": {
					"content": {
						"bindTo": "Resources.Strings.MoodTip"
					}
				},
				"parentName": "OpportunityMood",
				"propertyName": "tips",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MoodCaption",
				"values": {
					"itemType": 6,
					"caption": {
						"bindTo": "Resources.Strings.MoodCaption"
					},
					"classes": {
						"labelClass": [
							"ts-metric-item-caption"
						]
					}
				},
				"parentName": "MoodContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProbabilityContainer",
				"values": {
					"items": [],
					"itemType": 7,
					"classes": {
						"wrapClassName": [
							"ts-metric-item",
							"ts-probability-container"
						]
					},
					"tips": []
				},
				"parentName": "MetricsContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProbabilityValue",
				"values": {
					"generator": "ConfigurationRoundProgressBarGenerator.generateProgressBar",
					"controlConfig": {
						"value": {
							"bindTo": "getProbabilityMetricValue"
						},
						"size": 78,
						"borderWidth": 2,
						"clockwise": true,
						"classes": [
							"ts-font-light"
						]
					}
				},
				"parentName": "ProbabilityContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProbabilityCaption",
				"values": {
					"caption": {
						"bindTo": "getProbabilityMetricCaption"
					},
					"classes": {
						"labelClass": [
							"ts-metric-item-caption"
						]
					},
					"itemType": 6
				},
				"parentName": "ProbabilityContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProbabilityMetricHint",
				"values": {
					"content": {
						"bindTo": "getProbabilityMetricHint"
					},
					"markerValue": {
						"bindTo": "getProbabilityMetricHint"
					}
				},
				"parentName": "ProbabilityContainer",
				"propertyName": "tips",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DaysInFunnelContainer",
				"values": {
					"items": [],
					"itemType": 7,
					"classes": {
						"wrapClassName": [
							"ts-metric-item",
							"ts-days-in-funnel-container"
						]
					}
				},
				"parentName": "MetricsContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DaysInFunnelValue",
				"values": {
					"generator": "ConfigurationRoundProgressBarGenerator.generateProgressBar",
					"controlConfig": {
						"caption": {
							"bindTo": "DaysInFunnel"
						},
						"captionSuffix": "",
						"value": 100,
						"size": 78,
						"borderWidth": 2,
						"classes": [
							"ts-font-light"
						]
					}
				},
				"parentName": "DaysInFunnelContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DaysInFunnelCaption",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.DaysInFunnelCaption"
					},
					"classes": {
						"labelClass": [
							"ts-metric-item-caption"
						]
					},
					"itemType": 6
				},
				"parentName": "DaysInFunnelContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LablelMetricsContainer",
				"values": {
					"itemType": 7,
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7
					},
					"classes": {
						"wrapClassName": [
							"period-items-container"
						]
					},
					"visible": {
						"bindTo": "isLabelMetricsContainerVisible"
					},
					"items": []
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "DaysAtStageMetricContainer",
				"values": {
					"itemType": 7,
					"visible": {
						"bindTo": "DaysAtStageVisible"
					},
					"classes": {
						"wrapClassName": [
							"control-width-15"
						]
					},
					"items": []
				},
				"parentName": "LablelMetricsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DaysAtStageCaption",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.DaysAtStageCaption"
					},
					"itemType": 6,
					"classes": {
						"labelClass": [
							"period-item-caption"
						]
					}
				},
				"parentName": "DaysAtStageMetricContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DaysAtStageValue",
				"values": {
					"caption": {
						"bindTo": "DaysAtStage"
					},
					"itemType": 6,
					"classes": {
						"labelClass": [
							"period-item-value"
						]
					}
				},
				"parentName": "DaysAtStageMetricContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActionPlanb8203911-3ba7-4721-bfb1-f3e5c36ad976",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ActionPlan"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Eventc6ae09a4-f074-4823-a01f-e49ef038445b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Event"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Lead2047906a-2a63-436c-81e7-0e4c1b643b75",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 10,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Lead"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 11,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "AccountProfile",
				"values": {
					"itemType": 4
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AccountVirtualFieldsContainer",
				"values": {
					"items": [],
					"itemType": 7
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AccountStatus",
				"values": {
					"bindTo": "AccountStatus",
					"enabled": false
				},
				"parentName": "AccountVirtualFieldsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AccountType",
				"values": {
					"bindTo": "AccountType",
					"enabled": false
				},
				"parentName": "AccountVirtualFieldsContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AccountPrimaryContact",
				"values": {
					"bindTo": "AccountPrimaryContact",
					"enabled": false
				},
				"parentName": "AccountVirtualFieldsContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AccountOwner",
				"values": {
					"bindTo": "AccountOwner",
					"enabled": false
				},
				"parentName": "AccountVirtualFieldsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AccountOldId",
				"values": {
					"bindTo": "AccountOldId",
					"enabled": false
				},
				"parentName": "AccountVirtualFieldsContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "SalesChannel",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "SalesChannel"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OpportunityDelayedStatus",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "OpportunityDelayedStatus"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Source",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "Source"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabc46a8d72TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc46a8d72TabLabelTabCaption"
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
				"name": "Tabc46a8d72TabLabelGroup3722d662",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc46a8d72TabLabelGroup3722d662GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc46a8d72TabLabelGroup3722d662",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SellerMemo4623f4d5-5b5b-46ea-8661-f5aad90b6e87",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "SellerMemo"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "InternalHelpc19b8ffd-ac58-47b6-a437-7f584035badc",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "InternalHelp"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Sector33980176-d536-4ea8-808a-6d9be53780f2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "Sector"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProposalType90b9a48a-f508-472f-ba7f-a285775f9d5d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "ProposalType"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OpportunityTypeb2761415-49a2-4b19-966c-175fafbcd456",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "OpportunityType"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "StartDatee9559e70-1dc9-4221-b738-838a528f3662",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "StartDate"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OpportunityModelfe390078-8346-467b-b8d0-064e8a560f8d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "OpportunityModel"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ClosedDate5ba08039-79a3-40be-8646-4f9608a20045",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tabc46a8d72TabLabelGridLayout2b4e52e5"
					},
					"bindTo": "ClosedDate"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout2b4e52e5",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tabc46a8d72TabLabelGroupa3e38567",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc46a8d72TabLabelGroupa3e38567GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc46a8d72TabLabelGroupa3e38567",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PotentiaPremium3d75c4e5-df12-48e4-a531-250c6aacd44f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc46a8d72TabLabelGridLayout831aa9f1"
					},
					"bindTo": "PotentiaPremium"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Budgetf3204bd1-843b-407e-9c37-2e1535cf40a2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc46a8d72TabLabelGridLayout831aa9f1"
					},
					"bindTo": "Budget"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PotentionalTypea3cb4501-3c3c-44b9-a7d1-0bb928c67742",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabc46a8d72TabLabelGridLayout831aa9f1"
					},
					"bindTo": "PotentionalType"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Potentiald2006307-f9bf-44fb-ba55-633932b9d18b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabc46a8d72TabLabelGridLayout831aa9f1"
					},
					"bindTo": "Potential"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "NeedContract1132e189-5d32-41ce-be5b-9e8e4b348cc6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tabc46a8d72TabLabelGridLayout831aa9f1"
					},
					"bindTo": "NeedContract"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "NeedInvoicedd1fb368-68cb-4d76-9d9f-500f391435c4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tabc46a8d72TabLabelGridLayout831aa9f1"
					},
					"bindTo": "NeedInvoice"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayout831aa9f1",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabc46a8d72TabLabelGroup022a76af",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc46a8d72TabLabelGroup022a76afGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabc46a8d72TabLabelGridLayouteb7ed55b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc46a8d72TabLabelGroup022a76af",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Moodc3a732b2-a1fc-4727-b1f5-5403cec1c63e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc46a8d72TabLabelGridLayouteb7ed55b"
					},
					"bindTo": "Mood"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayouteb7ed55b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "VerifiedOnef431515-9c1a-460f-9e0e-5eb13b6e2881",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc46a8d72TabLabelGridLayouteb7ed55b"
					},
					"bindTo": "VerifiedOn"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayouteb7ed55b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientTypeed365cf8-243b-4fde-8907-c81759222d9e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc46a8d72TabLabelGridLayouteb7ed55b"
					},
					"bindTo": "ClientType"
				},
				"parentName": "Tabc46a8d72TabLabelGridLayouteb7ed55b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProductsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "PlansDetailbd30dbdd",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ProposalDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "DelayedOpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ContractDetailV1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "OrdersDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "OrdersReady",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "ProposalReady",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "ProposalWin",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "ProposalLost",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc46a8d72TabLabel",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "Tab152b2076TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab152b2076TabLabelTabCaption"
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
				"name": "ProposalDetail48192ae4",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProposalReadyDetail11131fad",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProposalWinDetailfa7c92d6",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProposalLostDetail21bca0b1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OrdersDetail50f79301",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "OrdersDetail3db7cfa7",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContractDetailV1d2f8baa0",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail064fd521",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ProductsDetail48b8b0ab",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "PlansDetailbe301128",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab152b2076TabLabel",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "DelayedOpportunitiesTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.DelayedOpportunitiesTabLabelTabCaption"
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
				"name": "DelayedOpportunitiesTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.DelayedOpportunitiesTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "DelayedOpportunitiesTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DelayedOpportunitiesTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "DelayedOpportunitiesTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TheDateUntilWhichItIsDelayed",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "DelayedOpportunitiesTabLabelGridLayout"
					},
					"bindTo": "TheDateUntilWhichItIsDelayed"
				},
				"parentName": "DelayedOpportunitiesTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Responsable",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "DelayedOpportunitiesTabLabelGridLayout"
					},
					"bindTo": "Responsable"
				},
				"parentName": "DelayedOpportunitiesTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ReportTo",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "DelayedOpportunitiesTabLabelGridLayout"
					},
					"bindTo": "ReportTo"
				},
				"parentName": "DelayedOpportunitiesTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab99e8a5b3TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab99e8a5b3TabLabelTabCaption"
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
				"name": "Tab99e8a5b3TabLabelGroupb75af071",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab99e8a5b3TabLabelGroupb75af071GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab99e8a5b3TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab99e8a5b3TabLabelGroupb75af071",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING9ad966be-7eee-4dd7-9cfe-3112f49c648c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "Goals",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING92fc9fe3-60d9-4ba7-ae2c-e3108007be1c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "Intermediateoutput",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRINGe974c72e-ec33-44eb-9f6e-3faa41c46422",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "Plans",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGbcd8a76b-de3a-4c1f-b334-ab18a210a5e5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "BudgetGPCTBA",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING5268b434-f9af-4692-9f09-42090a041e03",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "Challenges",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRINGcda510f8-c000-40d2-9bc6-c27673a77b3b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "Authority",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "STRING2e8a8be3-7c5c-4695-b2e8-a52c7a348ed6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout28c08b07"
					},
					"bindTo": "Time",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout28c08b07",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab99e8a5b3TabLabelGroupe09d9440",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab99e8a5b3TabLabelGroupe09d9440GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab99e8a5b3TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab99e8a5b3TabLabelGridLayout36b3e192",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab99e8a5b3TabLabelGroupe09d9440",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING7812f910-a9a6-442c-8562-0beafbbce0ac",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout36b3e192"
					},
					"bindTo": "AuthorityBANT",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout36b3e192",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGea89532c-2be9-49df-9c3d-3f924347c071",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout36b3e192"
					},
					"bindTo": "NeedsBANT",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout36b3e192",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRINGf4b48b47-28c8-4ff1-af59-4dd81afa2238",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout36b3e192"
					},
					"bindTo": "BudgetBANT",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout36b3e192",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING79e502af-96f2-4c1c-b4be-2c0e024eaad6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout36b3e192"
					},
					"bindTo": "TimeBANT",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout36b3e192",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab99e8a5b3TabLabelGroup248dd653",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab99e8a5b3TabLabelGroup248dd653GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab99e8a5b3TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab99e8a5b3TabLabelGroup248dd653",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING81bf95f2-7746-4313-ac2d-838ffb1f1b09",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout73b108ae"
					},
					"bindTo": "AuthorityANUM",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING2f6c139e-c27b-430c-a6d4-c6b626f29c7d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout73b108ae"
					},
					"bindTo": "TimeANUM",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING826b934a-002f-4bc6-91dd-4721606b5e71",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout73b108ae"
					},
					"bindTo": "NeedsANUM",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING7e8dd57f-9377-488f-aeff-4e338f7b73c2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout73b108ae"
					},
					"bindTo": "TimeA2ANUM",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRINGc502e4c6-77fa-47f2-9dc9-6a93cc82a7f7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout73b108ae"
					},
					"bindTo": "BudgetANUM",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRINGbd18416c-473d-46d7-bd5a-38ef3397d4b0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab99e8a5b3TabLabelGridLayout73b108ae"
					},
					"bindTo": "BudgetA2ANUM",
					"enabled": true
				},
				"parentName": "Tab99e8a5b3TabLabelGridLayout73b108ae",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab66f4dea9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab66f4dea9TabLabelTabCaption"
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
				"name": "ActivityDetailV2eeb2d37d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab66f4dea9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingsDetaild26b3daa",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab66f4dea9TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab42f5812fTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab42f5812fTabLabelTabCaption"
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
				"name": "MailDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab42f5812fTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab42f5812fTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab42f5812fTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EventsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab42f5812fTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ClientGiftsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab42f5812fTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab42f5812fTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 6
				}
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
			}
		]/**SCHEMA_DIFF*/
	};
});
