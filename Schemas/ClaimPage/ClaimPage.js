define("ClaimPage", [], function() {
	return {
		entitySchemaName: "Claim",
		messages: {
			"RerenderPublisherModule": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},
			"GetListenerRecordInfo": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"GetRecordInfo": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"GetPropertiesByName": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
		},
		attributes: {},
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
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ClaimFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Claim"
				}
			},
			"ContractDetailV1a8fc13f8": {
				"schemaName": "ContractDetailV1",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Account": {
				"ee7050ba-1374-4961-bf43-db3d687b29ae": {
					"uId": "ee7050ba-1374-4961-bf43-db3d687b29ae",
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
								"attribute": "TypeClaim"
							},
							"rightExpression": {
								"type": 0,
								"value": "5682a7bb-c94b-4abd-9c13-a10a2a740f2e",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Status": {
				"f883f0ad-88cd-4af6-aeda-3e8f90ead0d8": {
					"uId": "f883f0ad-88cd-4af6-aeda-3e8f90ead0d8",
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
								"attribute": "TypeClaim"
							},
							"rightExpression": {
								"type": 0,
								"value": "5682a7bb-c94b-4abd-9c13-a10a2a740f2e",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"TypeClaim": {
				"7de45b7e-5bbe-41f6-b5d9-906552987a98": {
					"uId": "7de45b7e-5bbe-41f6-b5d9-906552987a98",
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
								"attribute": "TypeClaim"
							},
							"rightExpression": {
								"type": 0,
								"value": "5682a7bb-c94b-4abd-9c13-a10a2a740f2e",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"ClientOwner": {
				"6c7adcfc-3163-4027-b814-74b0668e7554": {
					"uId": "6c7adcfc-3163-4027-b814-74b0668e7554",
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
								"attribute": "TypeClaim"
							},
							"rightExpression": {
								"type": 0,
								"value": "5682a7bb-c94b-4abd-9c13-a10a2a740f2e",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"ContactType": {
				"b7fe36f3-163c-4f4e-8606-a4086a567eee": {
					"uId": "b7fe36f3-163c-4f4e-8606-a4086a567eee",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "Type"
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
			"ContactStatus": {
				"a489f4fe-f64a-4737-8b24-b6486de580e0": {
					"uId": "a489f4fe-f64a-4737-8b24-b6486de580e0",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "ContactStatus"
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
			"ClientStatus": {
				"814e4633-d2c6-4eee-bfdc-5ab3c24ce6fb": {
					"uId": "814e4633-d2c6-4eee-bfdc-5ab3c24ce6fb",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Client",
							"attributePath": "ClientStatus"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Client"
							}
						}
					]
				}
			},
			"ClientType": {
				"86e2cce2-2b09-4028-afdc-cba33c3d1d0e": {
					"uId": "86e2cce2-2b09-4028-afdc-cba33c3d1d0e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Client",
							"attributePath": "ClientType"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Client"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			subscribeSandboxEvents: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("GetListenerRecordInfo", this.onGetRecordInfoForPublisher, this, [this.sandbox.id]);
				this.sandbox.subscribe("GetRecordInfo", this.onGetRecordInfoForHistory,
					this, [this.sandbox.id + "_MessageHistoryModule"]);
			},

			onMessageModuleRendered: function () {
				const messageType = "Portal";
				if (!messageType) {
					return;
				}
				const messagePublisherModule = messageType + "MessagePublisherModule";
				const moduleId = this.sandbox.id + "_" + messagePublisherModule;
				const moduleContainerId = messageType + "MessageModule";
				const rendered = this.sandbox.publish("RerenderPublisherModule", {
					renderTo: moduleContainerId
				}, [moduleId]);
				if (!rendered) {
					this.subscribePublisher(moduleId);
					const messagePublishersModuleConfig = {
						renderTo: moduleContainerId
					};
					this.sandbox.loadModule(messagePublisherModule, messagePublishersModuleConfig);
				}
			},

			subscribePublisher: function (moduleId) {
				this.sandbox.subscribe("GetPropertiesByName", this.onGetPropertiesByName, this, [moduleId]);
			},

			onGetPropertiesByName: function (columnNames) {
				const columnValues = {};
				Terrasoft.each(columnNames, function (columnName) {
					columnValues[columnName] = this.get(columnName);
				}, this);
				return columnValues;
			},

			onGetRecordInfoForPublisher: function () {
				var relationColumnName = this.entitySchema.name;
				var relationSchemaName = this.entitySchema.name;
				var relationSchemaUId = this.Terrasoft.configuration.ModuleStructure[relationSchemaName].entitySchemaUId;
				var relationSchemaRecordId = this.get("Id");
				var relationSchemaOperation = "edit";
				return {
					relationColumnName: relationColumnName,
					relationSchemaName: relationSchemaName,
					relationSchemaUId: relationSchemaUId,
					relationSchemaRecordId: relationSchemaRecordId,
					relationSchemaOperation: relationSchemaOperation,
					additionalInfo: {}
				};
			},

			onGetRecordInfoForHistory: function () {
				var entitySchemaName = this.entitySchema.name;
				var historySchemaName = entitySchemaName + "MessageHistory";
				var primaryColumnValue = this.get("PrimaryColumnValue") || this.get(this.entitySchema.primaryColumnName);
				if (this.isCopyMode()) {
					primaryColumnValue = null;
				}
				var moduleConfig = this.Terrasoft.configuration.ModuleStructure[entitySchemaName];
				return {
					relationEntityId: primaryColumnValue,
					historySchemaName: historySchemaName,
					historyRelationColumn: entitySchemaName,
				};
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
					"bindTo": "Number",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ContactType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ContactType",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ContactStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ContactStatus",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Client4fed9c98-15c0-4206-97cc-68846b10c11e",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ClientStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ClientStatus",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ClientType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ClientType",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Policy",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Policy",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "OldID",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "OldID",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 10,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 10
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
				"name": "Tab5b7408deTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5b7408deTabLabelTabCaption"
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
				"name": "Tab5b7408deTabLabelGroupe8aa7ff8",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5b7408deTabLabelGroupe8aa7ff8GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab5b7408deTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab5b7408deTabLabelGridLayout92f9c370",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab5b7408deTabLabelGroupe8aa7ff8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CreatedOnd6aafa14-e43d-4a56-a94f-9ba94765dbb2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab5b7408deTabLabelGridLayout92f9c370"
					},
					"bindTo": "CreatedOn",
					"enabled": true
				},
				"parentName": "Tab5b7408deTabLabelGridLayout92f9c370",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME1a7c157a-e8cf-4ebc-ba34-8a012d35738e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab5b7408deTabLabelGridLayout92f9c370"
					},
					"bindTo": "ResolutionDate",
					"enabled": true
				},
				"parentName": "Tab5b7408deTabLabelGridLayout92f9c370",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DateHappening6a1cd22d-edeb-4db9-896e-edea9163b355",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab5b7408deTabLabelGridLayout92f9c370"
					},
					"bindTo": "DateHappening",
					"enabled": true
				},
				"parentName": "Tab5b7408deTabLabelGridLayout92f9c370",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ContractDetailV1a8fc13f8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab5b7408deTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab5b7408deTabLabelGroupfe2085b6",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5b7408deTabLabelGroupfe2085b6GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab5b7408deTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab5b7408deTabLabelGridLayoute6d2e695",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab5b7408deTabLabelGroupfe2085b6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DescriptionSituation",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab5b7408deTabLabelGridLayoute6d2e695"
					},
					"bindTo": "DescriptionSituation",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab5b7408deTabLabelGridLayoute6d2e695",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab5b7408deTabLabelGroup1e363477",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5b7408deTabLabelGroup1e363477GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab5b7408deTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab5b7408deTabLabelGridLayout3f6e609f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab5b7408deTabLabelGroup1e363477",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DescriptionResolution",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Tab5b7408deTabLabelGridLayout3f6e609f"
					},
					"bindTo": "DescriptionResolution",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab5b7408deTabLabelGridLayout3f6e609f",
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
					"order": 1
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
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
					"order": 2
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
