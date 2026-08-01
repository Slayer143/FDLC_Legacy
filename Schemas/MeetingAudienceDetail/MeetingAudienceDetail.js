define("MeetingAudienceDetail", ["ServiceHelper"],
	function (ServiceHelper) {
		return {
			entitySchemaName: "MeetingAudience",
			details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
			attributes: {
				"IsCreateLeadButtonEnabled": {
					"dataValueType": this.Terrasoft.DataValueType.BOOLEAN,
					"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"value": false
				},
				"IsCreateLeadButtonVisible": {
					"dataValueType": this.Terrasoft.DataValueType.BOOLEAN,
					"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"value": false
				}
			},
			methods: {
				onCreateLeadButtonClick: function () {
					var config = {
						serviceName: "LeadsCreatorService",
						methodName: "CreateLeadFromMeetingAudience",
						data: {
							audienceIds: this.getSelectedItems()
						},
						callback: function (response) {
							if (response.CreateLeadFromMeetingAudienceResult.IsSuccess) {
								Terrasoft.showInformation(response.CreateLeadFromMeetingAudienceResult.Response)
								this.reloadGridData();
							}
							else {
								Terrasoft.showErrorMessage(response.CreateLeadFromMeetingAudienceResult.Response);
							}
						},
						scope: this
					}

					ServiceHelper.callService(config);
				},

				init: function () {
					this.callParent(arguments);

					this.set(
						"IsCreateLeadButtonVisible",
						this.sandbox.id.indexOf("_Meetings1Page_") != -1 ||
						this.sandbox.id.indexOf("_MeetingsSection_") != -1);
                },

				rowSelected: function (primaryColumnValue) {
					this.callParent(arguments);

					this.set("IsCreateLeadButtonEnabled", true);
				},

				addRecord: function () {
					this.openContactLookup();
				},

                openContactLookup: function () {
                    var existsCollection = [];

                    Terrasoft.each(this.get("Collection").collection.items, function (item) {
                        existsCollection.push(item.values.Contact.value);
                    }, this);

					var config = {
						entitySchemaName: "Contact",
						multiSelect: true,
						columns: ["Name", "Email", "Phone"]
					};

					if (existsCollection.length > 0) {
						var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id",
							existsCollection);
						existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
						existsFilter.Name = "existsFilter";
						config.filters = existsFilter;
					}
					this.openLookup(config, this.addCallBack, this);
                },

				addCallBack: function (args) {
					var bq = this.Ext.create("Terrasoft.BatchQuery");
					this.selectedRows = args.selectedRows.getItems();

					this.selectedRows.forEach(function (item) {
						bq.add(this.getMeetingAudienceInsertQuery(item));
					}, this);

					if (bq.queries.length) {
						this.showBodyMask.call(this);
						bq.execute(this.onMeetingAudienceInsert, this);
					}
				},

				getMeetingAudienceInsertQuery: function (item) {
					var insert = Ext.create("Terrasoft.InsertQuery", {
						rootSchemaName: this.entitySchemaName
					});
					insert.setParameterValue("Contact", item.Id, this.Terrasoft.DataValueType.GUID);
					insert.setParameterValue("Meeting", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);
					return insert;
				},

				onMeetingAudienceInsert: function (response) {
					this.hideBodyMask.call(this);
					this.beforeLoadGridData();
					var filterCollection = [];
					response.queryResults.forEach(function (item) {
						filterCollection.push(item.id);
					});
					var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: this.entitySchemaName
					});
					this.initQueryColumns(esq);
					esq.filters.add("recordId", Terrasoft.createColumnInFilterWithParameters("Id", filterCollection));
					esq.getEntityCollection(function (response) {
						this.afterLoadGridData();
						if (response.success) {
							var responseCollection = response.collection;
							this.prepareResponseCollection(responseCollection);
							this.getGridData().loadAll(responseCollection);
						}
					}, this);
				},

				deleteRecords: function () {
					var selectedRows = this.getSelectedItems();
					if (selectedRows.length > 0) {
						this.set("SelectedRows", selectedRows);
						this.callParent(arguments);
					}
				},

				getCopyRecordMenuItem: Terrasoft.emptyFn,
				getEditRecordMenuItem: Terrasoft.emptyFn,
				getDataImportMenuItem: Terrasoft.emptyFn,
			},
			diff: /**SCHEMA_DIFF*/[
				{
					"operation": "merge",
					"name": "AddRecordButton",
					"parentName": "Detail",
					"propertyName": "tools",
					"values": {
						"itemType": Terrasoft.ViewItemType.BUTTON,
						"visible": true,
						"enabled": true
					}
				},
				{
					"operation": "insert",
					"name": "CreateLeadButton",
					"parentName": "Detail",
					"propertyName": "tools",
					"values": {
						"itemType": Terrasoft.ViewItemType.BUTTON,
						"caption": {
							"bindTo": "Resources.Strings.CreateLeadButtonCaption"
						},
						"visible": {
							"bindTo": "IsCreateLeadButtonVisible"
						},
						"click": {
							"bindTo": "onCreateLeadButtonClick"
						},
						"enabled": {
							"bindTo": "IsCreateLeadButtonEnabled"
                        }
					},
					"index": 3
				},
			]/**SCHEMA_DIFF*/
		};
	});
