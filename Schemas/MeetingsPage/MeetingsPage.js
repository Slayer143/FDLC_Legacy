define("MeetingsPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "Meetings",
		attributes: {
			"QuestionsMultiLookup": {
				"caption": {
					"bindTo": "Resources.Strings.QuestionsMultiLookupCaption"
				},
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"multiLookupColumns": [
					"MeetingQuestOther",
					"MeetingQuestOffers",
					"MeetingQuestServices",
					"MeetingQuestProducts",
					"MeetingQuestProblems",
					"MeetingQuestAbout"
				],
			}
		},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "MeetingsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Meetings"
				}
			},
			"MeetingQuestionMultiLookupDetail": {
				"schemaName": "MeetingQuestionMultiLookupDetail",
				"entitySchemaName": "MeetingQuestionMultiLookup",
				"filter": {
					"detailColumn": "Meeting",
					"masterColumn": "Id"
				}
			},
			"MeetingQuestionMultiLookupDetail079a8129": {
				"schemaName": "MeetingQuestionMultiLookupDetail",
				"entitySchemaName": "MeetingQuestionMultiLookup",
				"filter": {
					"detailColumn": "Meeting",
					"masterColumn": "Id"
				}
			},
			"MeetingAudienceDetail": {
				"schemaName": "MeetingAudienceDetail",
				"entitySchemaName": "MeetingAudience",
				"filter": {
					"detailColumn": "Meeting",
					"masterColumn": "Id"
				}
			},
			"MeetingContactDetail": {
				"schemaName": "MeetingContactDetail",
				"entitySchemaName": "MeetingContact",
				"filter": {
					"detailColumn": "Meeting",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail38a6b82e": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Meeting",
					"masterColumn": "Id"
				}
			},
			"MeetingMemoDetail": {
				"schemaName": "MeetingMemoDetail",
				"entitySchemaName": "MeetingMemo",
				"filter": {
					"detailColumn": "Meetings",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2c21fa4be": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Meetings",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV2b653a985": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Meetings",
					"masterColumn": "Id"
				}
			},
			"ClientDetail5a101335": {
				"schemaName": "ClientDetail",
				"entitySchemaName": "Client",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Cleint"
				}
			},
			"OpportunitiesDetailacd45c27": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Opportunity"
				}
			},
			"EmployeeDetail6059ae73": {
				"schemaName": "EmployeeDetail",
				"entitySchemaName": "Employee",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Employee"
				}
			},
			"ClaimsDetail508bb316": {
				"schemaName": "ClaimsDetail",
				"entitySchemaName": "Claim",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Claims"
				}
			},
			"ProposalDetailab7cf568": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Proposal"
				}
			},
			"ContractDetailV1fd85ebbc": {
				"schemaName": "ContractDetailV1",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Contract"
				}
			},
			"LeadsDetailcb684086": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Subtype": {
				"29a25b86-01e0-47a7-a1c5-55eebf4d107f": {
					"uId": "29a25b86-01e0-47a7-a1c5-55eebf4d107f",
					"enabled": true,
					"removed": false,
					"ruleType": 1,
					"baseAttributePatch": "MeetingType",
					"comparisonType": 3,
					"autoClean": true,
					"autocomplete": true,
					"type": 1,
					"attribute": "Type"
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onPublishButtonClick: function () {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "MeetingMemo"
				});

				insert.setParameterValue("Meetings", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Commentary", this.get("Notes"), this.Terrasoft.DataValueType.TEXT);

				insert.execute(function (result) {
                    if (result.success)
						this.sandbox.publish("UpdateDetail", {
							reloadAll: true
						}, [this.getDetailId("MeetingMemoDetail")]);
                }, this);
            },

			onMeetingGoDiscussedButtonClick: function () {
				ServiceHelper.callService("MeetingManageAutoActionsService", "ManageAutoActions", function (result) {
					Terrasoft.showInformation(`${result.ManageAutoActionsResult}`);
					this.reloadEntity();
				}, { meetingId: this.get("Id") }, this);
            },

			getIsQuestionsMultiLookupSaveButtonVisible: function () {
				if (this.get("QuestionsMultiLookup"))
					return true;

				return false;
            },

			saveQuestionsMultiLookupRecord: function () {
				var question = this.get("QuestionsMultiLookup");

				if (question) {
					var insert = Ext.create("Terrasoft.InsertQuery", {
						rootSchemaName: "MeetingQuestionMultiLookup"
					});

					insert.setParameterValue(question.column, question.value, Terrasoft.DataValueType.GUID);
					insert.setParameterValue("Meeting", this.get("Id"), Terrasoft.DataValueType.GUID);

					this.save();
					insert.execute(this.reloadEntity(), this);
                }
			},

			save: function () {
				this.set("QuestionsMultiLookup", null);

				this.callParent(arguments);
            }
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name716ad0cd-2866-46c6-9cff-2eee392a0f29",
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
				"name": "Statusc31dad8b-36c0-451f-b725-912497e30618",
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
				"name": "Owner0ad11967-f82c-4149-b30c-78bfc1df91a4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DateStartPlan1075abd8-72d5-4502-a790-e8dc14d65b74",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DateStartPlan"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "EndPlanned554b1e8c-861d-42aa-971e-9317802c9a91",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "EndPlanned"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "StartFact1c22c2af-86c8-4f13-a46f-a968e2a4e4d4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "StartFact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "EndFact2aea3f1b-3b19-4f61-9f58-1678b13b71b2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "EndFact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabf92e2980TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf92e2980TabLabelTabCaption"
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
				"name": "MeetingAudienceDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabf92e2980TabLabelGroupaba08822",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf92e2980TabLabelGroupaba08822GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf92e2980TabLabelGroupaba08822",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Typed7afc427-c972-4739-b999-326ef6394b89",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "Type"
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Subtypee57e4787-786b-4342-b4ec-8cb5aa3a4de8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "Subtype"
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Topic",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "Topic",
					"enabled": true
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Ageenda",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "Ageenda",
					"enabled": true
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING0f2aadab-a27c-41b0-8821-f2f42817bf55",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "MeetingPoint",
					"enabled": true
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "Notes"
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "URLMeetingbf77bc7c-1d2f-41ae-b0db-df665e57c44c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tabf92e2980TabLabelGridLayout1dcae6ca"
					},
					"bindTo": "URLMeeting"
				},
				"parentName": "Tabf92e2980TabLabelGridLayout1dcae6ca",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabf92e2980TabLabelGroupcb99cb74",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf92e2980TabLabelGroupcb99cb74GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf92e2980TabLabelGroupcb99cb74",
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
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Opportunity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Opportunity",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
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
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Account",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Proposal",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Proposal",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Cleint",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Cleint",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Claims",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Claims",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Employee",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Employee",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Contract",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "Contract",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "LOOKUPa61dddf6-6c76-4d35-88e7-c0dcc748c8c5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tabf92e2980TabLabelGridLayoutf045cf0b"
					},
					"bindTo": "MeetingTemplate",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf92e2980TabLabelGridLayoutf045cf0b",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "MeetingContactDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail38a6b82e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2c21fa4be",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LeadsDetailcb684086",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf92e2980TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "MeetingQuestionsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MeetingQuestionsTabLabelTabCaption"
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
				"name": "MeetingQuestionsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MeetingQuestionsTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "MeetingQuestionsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingQuestionsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "MeetingQuestionsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "QuestionsMultiLookup",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "MeetingQuestionsTabLabelGridLayout"
					},
					"bindTo": "QuestionsMultiLookup",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "MeetingQuestionsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "QuestionsMultiLookupSaveButton",
				"values": {
					"itemType": 5,
					"style": "blue",
					"click": {
						"bindTo": "saveQuestionsMultiLookupRecord"
					},
					"caption": {
						"bindTo": "Resources.Strings.QuestionsMultiLookupSaveButtonCaption"
					},
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 9,
						"row": 0,
						"layoutName": "MeetingQuestionsTabLabelGridLayout"
					},
					"visible": {
						"bindTo": "getIsQuestionsMultiLookupSaveButtonVisible"
					}
				},
				"parentName": "MeetingQuestionsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MeetingQuestionMultiLookupDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "MeetingQuestionsTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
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
				"name": "MeetingQuestionMultiLookupDetail079a8129",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingMemoDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NotesControlGroup",
				"values": {
					"itemType": 15,
					"caption": {
						"bindTo": "Resources.Strings.NotesGroupCaption"
					},
					"items": [],
					"tools": []
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 2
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
				"name": "PublishButton",
				"values": {
					"itemType": 5,
					"style": "default",
					"caption": {
						"bindTo": "Resources.Strings.PublishButtonCaption"
					},
					"click": {
						"bindTo": "onPublishButtonClick"
					}
				},
				"parentName": "NotesControlGroup",
				"propertyName": "tools",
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
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabbad88cc6TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabbad88cc6TabLabelTabCaption"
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
				"name": "ActivityDetailV2b653a985",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientDetail5a101335",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetailacd45c27",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EmployeeDetail6059ae73",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ClaimsDetail508bb316",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ProposalDetailab7cf568",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContractDetailV1fd85ebbc",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbad88cc6TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 4
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
