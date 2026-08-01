define("TeamsPage", [], function() {
	return {
		entitySchemaName: "Teams",
		messages: {
			"UpdateEmployeeInTeamDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"Indicatord531f64d-96bd-4603-81aa-5f21ac99893c": {
				"moduleId": "Indicatord531f64d-96bd-4603-81aa-5f21ac99893c",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatord531f64d-96bd-4603-81aa-5f21ac99893c",
							"recordId": "f4fb17b0-11cb-4e09-9f4d-4c7c60c6ce29",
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
				"entitySchemaName": "TeamsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Teams"
				}
			},
			"EmployeeInTeamDetail": {
				"schemaName": "EmployeeInTeamDetail",
				"entitySchemaName": "EmployeeInTeam",
				"filter": {
					"detailColumn": "TeamsId",
					"masterColumn": "Id"
				}
			},
			"TeamHolidaysDetail": {
				"schemaName": "TeamHolidaysDetail",
				"entitySchemaName": "TeamHolidays",
				"filter": {
					"detailColumn": "TeamsId",
					"masterColumn": "Id"
				}
			},
			"TeamVacationDetail": {
				"schemaName": "TeamVacationDetail",
				"entitySchemaName": "TeamVacation",
				"filter": {
					"detailColumn": "TeamsId",
					"masterColumn": "Id"
				}
			},
			"TeamEventsDetail": {
				"schemaName": "TeamEventsDetail",
				"entitySchemaName": "TeamEvents",
				"filter": {
					"detailColumn": "TeamsId",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV27a3d70c0": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Team",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			// @override
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("UpdateEmployeeInTeamDetail", function () {
					this.updateDetail({ "detail": "EmployeeInTeamDetail" });
				}, this, ["UpdateEmployeeInTeamDetail"]);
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
					"bindTo": "Name"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Curator",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Curator"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Responsible",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Responsible"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Project81aab6da-7d0a-4118-b4ed-c41528dfc79f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Project"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUPb5da0084-a6c9-4087-bf39-f4cd74ca68b4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MarketingPlan",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Indicatord531f64d-96bd-4603-81aa-5f21ac99893c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 6,
						"column": 0,
						"row": 7,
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
				"name": "LOOKUP0ee85df0-acd8-4a0d-a21f-69919f32ec56",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Event",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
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
				"name": "Tab94071d76TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab94071d76TabLabelTabCaption"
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
				"name": "ActivityDetailV27a3d70c0",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab94071d76TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TeamHolidaysTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TeamHolidaysTabTabCaption"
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
				"name": "TeamHolidaysDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TeamHolidaysTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TeamEventsTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TeamEventsTabTabCaption"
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
				"name": "TeamEventsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TeamEventsTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CompoundTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.CompoundTabTabCaption"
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
				"name": "EmployeeInTeamDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "CompoundTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TeamVacationTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TeamVacationTabTabCaption"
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
				"name": "TeamVacationDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TeamVacationTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 6
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
