define("ProjectsPage", [], function() {
	return {
		entitySchemaName: "Projects",
		messages: {
			"UpdateBusinessPurposesDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateResultsDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
            }
		},
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"Indicator111bad6c-9648-48f6-8fdf-dbda7cb6a604": {
				"moduleId": "Indicator111bad6c-9648-48f6-8fdf-dbda7cb6a604",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator111bad6c-9648-48f6-8fdf-dbda7cb6a604",
							"recordId": "fa6781fa-3204-4987-bd78-47c140f1c391",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator2559d670-b12d-4b24-9ee3-f9efe4dc7bb8": {
				"moduleId": "Indicator2559d670-b12d-4b24-9ee3-f9efe4dc7bb8",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator2559d670-b12d-4b24-9ee3-f9efe4dc7bb8",
							"recordId": "fa6781fa-3204-4987-bd78-47c140f1c391",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator0ed71f38-b941-4473-8ef2-43bdd134dd87": {
				"moduleId": "Indicator0ed71f38-b941-4473-8ef2-43bdd134dd87",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator0ed71f38-b941-4473-8ef2-43bdd134dd87",
							"recordId": "fa6781fa-3204-4987-bd78-47c140f1c391",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator52d69135-76fe-43fd-bbd6-9f9b579ed2ab": {
				"moduleId": "Indicator52d69135-76fe-43fd-bbd6-9f9b579ed2ab",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator52d69135-76fe-43fd-bbd6-9f9b579ed2ab",
							"recordId": "fa6781fa-3204-4987-bd78-47c140f1c391",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore2d41259-6c5d-46b4-b103-643caa10d23d": {
				"moduleId": "Indicatore2d41259-6c5d-46b4-b103-643caa10d23d",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore2d41259-6c5d-46b4-b103-643caa10d23d",
							"recordId": "fa6781fa-3204-4987-bd78-47c140f1c391",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator3cc46741-ff88-4191-8e22-64bcf888aa51": {
				"moduleId": "Indicator3cc46741-ff88-4191-8e22-64bcf888aa51",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator3cc46741-ff88-4191-8e22-64bcf888aa51",
							"recordId": "fa6781fa-3204-4987-bd78-47c140f1c391",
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
				"entitySchemaName": "ProjectsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Projects"
				}
			},
			"ResultsDetail": {
				"schemaName": "ResultsDetail",
				"entitySchemaName": "Results",
				"filter": {
					"detailColumn": "ProjectId",
					"masterColumn": "Id"
				}
			},
			"BusinessPurposesDetail": {
				"schemaName": "BusinessPurposesDetail",
				"entitySchemaName": "BusinessPurposes",
				"filter": {
					"detailColumn": "ProjectId",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Projects",
					"masterColumn": "Id"
				}
			},
			"DocumentsDetail": {
				"schemaName": "DocumentsDetail",
				"entitySchemaName": "Documents",
				"filter": {
					"detailColumn": "Projects",
					"masterColumn": "Id"
				}
			},
			"EventsDetail": {
				"schemaName": "EventsDetail",
				"entitySchemaName": "Events",
				"filter": {
					"detailColumn": "Projects",
					"masterColumn": "Id"
				}
			},
			"InvoicesDetail": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Projects",
					"masterColumn": "Id"
				}
			},
			"TeamsDetail": {
				"schemaName": "TeamsDetail",
				"entitySchemaName": "Teams",
				"filter": {
					"detailColumn": "Project",
					"masterColumn": "Id"
				}
			},
			"StreamsDetail": {
				"schemaName": "StreamsDetail",
				"entitySchemaName": "Streams",
				"filter": {
					"detailColumn": "Project",
					"masterColumn": "Id"
				}
			},
			"ActivitiesTask": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Projects",
					"masterColumn": "Id"
				}
			},
			"ProjectsStructureDetail": {
				"schemaName": "ProjectsStructureDetail",
				"entitySchemaName": "Projects",
				"filter": {
					"detailColumn": "ParentProject",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("UpdateBusinessPurposesDetail", function (arg) {
					this.updateDetail({ "detail": "BusinessPurposesDetail" });
				}, this, ["UpdateBusinessPurposesDetail"]);
				this.sandbox.subscribe("UpdateResultsDetail", function (arg) {
					this.updateDetail({ "detail": "ResultsDetail" });
				}, this, ["UpdateResultsDetail"]);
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
				"name": "TotalBudget",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "TotalBudget",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DeadlineContainer",
				"values": {
					"id": "DeadlineContainer",
					"selectors": {
						"wrapEl": "#DeadlineContainer"
					},
					"itemType": 0,
					"classes": {
						"wrapClassName": [
							"profile-container"
						]
					},
					"items": [],
					"markerValue": "DeadlineContainer",
					"collapseEmptyRow": true
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "StartDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "DeadlineContainer"
					},
					"bindTo": "StartDate"
				},
				"parentName": "DeadlineContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EndDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "DeadlineContainer"
					},
					"bindTo": "EndDate"
				},
				"parentName": "DeadlineContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Deadline",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "DeadlineContainer"
					},
					"bindTo": "Deadline"
				},
				"parentName": "DeadlineContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProjectContainer",
				"values": {
					"id": "ProjectContainer",
					"selectors": {
						"wrapEl": "#ProjectContainer"
					},
					"itemType": 0,
					"classes": {
						"wrapClassName": [
							"profile-container"
						]
					},
					"items": [],
					"markerValue": "ProjectContainer",
					"collapseEmptyRow": true
				},
				"parentName": "LeftModulesContainer",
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
						"row": 0,
						"layoutName": "ProjectContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProjectContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProjectCurator",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProjectContainer"
					},
					"bindTo": "ProjectCurator"
				},
				"parentName": "ProjectContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProjectManager",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProjectContainer"
					},
					"bindTo": "ProjectManager"
				},
				"parentName": "ProjectContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ToWhomContacts",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomContacts",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ToWhomClients",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomClients",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ToWhomAccounts",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomAccounts",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ToWhomPartners",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "ToWhomPartners",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab3a5b1895TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3a5b1895TabLabelTabCaption"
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
				"name": "Tab3a5b1895TabLabelGroupd4e1a2ac",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3a5b1895TabLabelGroupd4e1a2acGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3a5b1895TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3a5b1895TabLabelGroupd4e1a2ac",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Indicator2559d670-b12d-4b24-9ee3-f9efe4dc7bb8",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Indicator111bad6c-9648-48f6-8fdf-dbda7cb6a604",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 8,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Indicator0ed71f38-b941-4473-8ef2-43bdd134dd87",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 16,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "Tab3a5b1895TabLabelGridLayouta6f9aca3",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab3a5b1895TabLabelGroup436a26b5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3a5b1895TabLabelGroup436a26b5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3a5b1895TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3a5b1895TabLabelGroup436a26b5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CostInternalWorks",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayout63fc415b"
					},
					"bindTo": "CostInternalWorks",
					"enabled": true
				},
				"parentName": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CostFixedAssets",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayout63fc415b"
					},
					"bindTo": "CostFixedAssets",
					"enabled": true
				},
				"parentName": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CostExternalWorks",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3a5b1895TabLabelGridLayout63fc415b"
					},
					"bindTo": "CostExternalWorks",
					"enabled": true
				},
				"parentName": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "CostSpecifics",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3a5b1895TabLabelGridLayout63fc415b"
					},
					"bindTo": "CostSpecifics",
					"enabled": true
				},
				"parentName": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "CostProjectSupport",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab3a5b1895TabLabelGridLayout63fc415b"
					},
					"bindTo": "CostProjectSupport",
					"enabled": true
				},
				"parentName": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "PaybackPeriodInvestment",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab3a5b1895TabLabelGridLayout63fc415b"
					},
					"bindTo": "PaybackPeriodInvestment",
					"enabled": true
				},
				"parentName": "Tab3a5b1895TabLabelGridLayout63fc415b",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab3a5b1895TabLabelGroup48a50a8b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3a5b1895TabLabelGroup48a50a8bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3a5b1895TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab3a5b1895TabLabelGridLayoutdc190710",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3a5b1895TabLabelGroup48a50a8b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayoutdc190710"
					},
					"bindTo": "Contact"
				},
				"parentName": "Tab3a5b1895TabLabelGridLayoutdc190710",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Supplier",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3a5b1895TabLabelGridLayoutdc190710"
					},
					"bindTo": "Supplier",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3a5b1895TabLabelGridLayoutdc190710",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3a5b1895TabLabelGridLayoutdc190710"
					},
					"bindTo": "Account"
				},
				"parentName": "Tab3a5b1895TabLabelGridLayoutdc190710",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Opportunity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3a5b1895TabLabelGridLayoutdc190710"
					},
					"bindTo": "Opportunity",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3a5b1895TabLabelGridLayoutdc190710",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ResultsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3a5b1895TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BusinessPurposesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3a5b1895TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TasksTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TasksTabTabCaption"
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
				"name": "TasksTabGroupa587346b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TasksTabGroupa587346bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TasksTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TasksTabGridLayout89ddd894",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TasksTabGroupa587346b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Indicator52d69135-76fe-43fd-bbd6-9f9b579ed2ab",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 0,
						"row": 0,
						"layoutName": "TasksTabGridLayout89ddd894",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "TasksTabGridLayout89ddd894",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Indicatore2d41259-6c5d-46b4-b103-643caa10d23d",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 8,
						"row": 0,
						"layoutName": "TasksTabGridLayout89ddd894",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "TasksTabGridLayout89ddd894",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Indicator3cc46741-ff88-4191-8e22-64bcf888aa51",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 4,
						"column": 16,
						"row": 0,
						"layoutName": "TasksTabGridLayout89ddd894",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "TasksTabGridLayout89ddd894",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ActivitiesTask",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TasksTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "StreamsTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.StreamsTabTabCaption"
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
				"name": "StreamsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "StreamsTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TeamsTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TeamsTabTabCaption"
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
				"name": "TeamsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TeamsTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "HistoryTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.HistoryTabTabCaption"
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
				"name": "ActivityDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DocumentsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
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
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TabStructureTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabStructureTabLabelTabCaption"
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
				"name": "ProjectsStructureDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabStructureTabLabel",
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
					"order": 6
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 6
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
					"order": 7
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
