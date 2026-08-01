define("ClientNPSPage", [], function() {
	return {
		entitySchemaName: "ClientNPS",
		attributes: {
			"VirutalClientStatus": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "ClientStatus"
			},
			"ClientCheckExecutive": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Employee"
			},
			"ClientCheckDate": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
			},
			"ClientCheckInfo": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
			},
			"ClientCheckPlan": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
			}
		},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ClientNPSFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "ClientNPS"
				}
			},
			"ClientCheckDetail": {
				"schemaName": "ClientCheckDetail",
				"entitySchemaName": "ClientCheck",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Client"
				});
				esq.addColumn("ClientStatus");

				esq.getEntity(this.get("Client")?.value, function (response) {
					if (response.success)
						this.set("VirutalClientStatus", response?.entity?.values?.ClientStatus);
				}, this);
			},

			getIsClientCheckPublishButtonVisible: function () {
				return this.get("ClientCheckInfo")?.length > 0 &&
					this.get("ClientCheckPlan")?.length > 0 &&
					this.get("ClientCheckExecutive")?.value &&
					this.get("ClientCheckDate") &&
					!this.isAddMode();
			},

			onClientCheckPublishClick: function () {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ClientCheck"
				});

				insert.setParameterValue("Info", this.get("ClientCheckInfo"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Plan", this.get("ClientCheckPlan"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Date", this.get("ClientCheckDate"), this.Terrasoft.DataValueType.DATE);
				insert.setParameterValue("Executive", this.get("ClientCheckExecutive")?.value, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Client", this.get("Client")?.value, this.Terrasoft.DataValueType.GUID);

				insert.execute(function (result) {
					this.set("ClientCheckInfo", undefined);
					this.set("ClientCheckPlan", undefined);
					this.set("ClientCheckDate", undefined);
					this.set("ClientCheckExecutive", undefined);

					this.reloadEntity();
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
				"name": "CreatedOn",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CreatedOn"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NPSCheckType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "NPSCheckType"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NPSPointDecim",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "NPSPointDecim",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VirutalClientStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"enabled": false,
					"caption": {
						"bindTo": "Resources.Strings.VirutalClientStatusCaption"
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Client",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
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
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ClientCheckTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckTabLabelTabCaption"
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
				"name": "ClientCheckParametersTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckParametersTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": [],
					"tools": []
				},
				"parentName": "ClientCheckTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "ClientCheckParametersTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckExecutive",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ClientCheckTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckExecutiveCaption"
					}
				},
				"parentName": "ClientCheckTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ClientCheckTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckDateCaption"
					}
				},
				"parentName": "ClientCheckTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientCheckInfo",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ClientCheckTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckInfoCaption"
					}
				},
				"parentName": "ClientCheckTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ClientCheckPlan",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ClientCheckTabLabelGridLayout"
					},
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckPlanCaption"
					}
				},
				"parentName": "ClientCheckTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ClientCheckPublishButton",
				"values": {
					"itemType": 5,
					"style": "blue",
					"click": {
						"bindTo": "onClientCheckPublishClick"
					},
					"visible": {
						"bindTo": "getIsClientCheckPublishButtonVisible"
					},
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckPublishButtonCaption"
					}
				},
				"parentName": "ClientCheckParametersTabLabelGroup",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ClientCheckTabLabel",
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
