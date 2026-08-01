define("BrokerageRateMatrixDetail", ["RightUtilities", "ConfigurationGrid", "ConfigurationGridGenerator", "ConfigurationGridUtilitiesV2", "LookupMultiAddMixin"],
	function (RightUtilities) {
	return {
		entitySchemaName: "BrokerageRateMatrix",
		attributes: {
			"IsEditable": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": true
			},
			"BrokerageMatrixVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"InsuranceCompany": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "InsuranceCompany"
			},
			"PeriodStart": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
			},
			"PeriodEnd": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
			}
		},
		messages: {
			"BrokerageMatrixRenderMsg": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},
			"BrokerageMatrixVisibleMsg": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		mixins: {
			ConfigurationGridUtilities: "Terrasoft.ConfigurationGridUtilitiesV2",
			LookupMultiAddMixin: "Terrasoft.LookupMultiAddMixin"
		},
		methods: {
			// @override:
			init: function () {
				this.callParent(arguments);
				this.mixins.LookupMultiAddMixin.init.call(this);
			},

			// @override:
			onRender: function () {
				this.callParent(arguments);
				this.sandbox.publish("BrokerageMatrixRenderMsg", {}, ["BrokerageMatrixRenderMsg"]);
            },

			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("BrokerageMatrixVisibleMsg", function (arg) {
					this.set("BrokerageMatrixVisible", arg.isVisible);
					if (arg.isVisible) {
						this.set("InsuranceCompany", arg.InsuranceCompany)
						this.set("PeriodStart", arg.PeriodStart)
						this.set("PeriodEnd", arg.PeriodEnd)
                    }
				}, this, ["BrokerageMatrixVisibleMsg"]);
			},

			// @override:
			getInsertQueryForSelectedItems: function (config) {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.getLookupSchemaName()
				});
				insert.setParameterValue(this.get("LookupRootColumnName"),
					config.rootId, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue(this.get("LookupRelatedColumnName"),
					config.relatedId, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("InsuranceCompany", this.get("InsuranceCompany"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("PeriodStart", this.get("PeriodStart"), this.Terrasoft.DataValueType.DATE);
				insert.setParameterValue("PeriodEnd", this.get("PeriodEnd"), this.Terrasoft.DataValueType.DATE);
				return insert;
            },

			// @override: 
			getAddRecordButtonVisible: function () {
				return this.getToolsVisible();
			},

			// @override: 
			onCardSaved: function () {
				this.openLookupWithMultiSelect();
			},

			// @override: 
			addRecord: function () {
				this.openLookupWithMultiSelect(true);
			},

			// @override: 
			getMultiSelectLookupConfig: function () {
				return {
					rootEntitySchemaName: "BrokerageRateMatrix",
					rootColumnName: "BrokerageRate",
					relatedEntitySchemaName: "Sector",
					relatedColumnName: "Sector"
				};
			},

			// @override: все для фильтров, да это ужасно
			openLookupWithMultiSelect: function (isNeedCheckOfNew) {
				if (isNeedCheckOfNew) {
					var isNewRecord = this.saveCard();
					if (isNewRecord) {
						return;
					}
				}
				if (this.Ext.isEmpty(this.getMasterRecordId())) {
					return;
				}
				RightUtilities.getSchemaEditRights({
					schemaName: this.getLookupSchemaName()
				}, function (result) {
					if (this.Ext.isEmpty(result)) {
						Terrasoft.chain(
							function (next, sector, filters) {
								this.getUsedSectors(next, this, sector, filters);
							},
							function (next, sector, filters) {
								this.getFilter(next, this, sector, filters);
							},
							function (next, sector, filters) {
								const config = this.getLookupConfig();
								const filtersConfig = this.createAlreadyAddedRecordsFilter();
								config.filters = filters;
								this.set("LookupFilters", config.filters);
								this.openLookup(config, this.addSelectedItems, this);
							},
							this)
					}
					else {
						this.showInformationDialog(Resources.localizableStrings.DontHaveRightsToAdd);
                    }
				}, this);
			},

			getFilter: function (callback, scope, sector, filters) {
				const self = this;
				var filters = this.Terrasoft.createFilterGroup();
				sector.each(function (item, i) {
					filters.add("F" + i, self.Terrasoft.createColumnFilterWithParameter(
						self.Terrasoft.ComparisonType.NOT_EQUAL, "Id", item.values.Sector.value));
				})
				callback.call(scope || this, sector, filters);
				
			},

			getUsedSectors: function (callback, scope, sector, filters) {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "BrokerageRateMatrix"
				});
				esq.addColumn("BrokerageRate");
				esq.addColumn("PeriodEnd");
				esq.addColumn("PeriodStart");
				esq.addColumn("InsuranceCompany");
				esq.addColumn("Sector");

				var filterGroup = new this.Terrasoft.createFilterGroup();
				filterGroup.add("F1", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "BrokerageRate", this.get("MasterRecordId")));
				filterGroup.add("F2", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "PeriodEnd", this.get("PeriodEnd")));
				filterGroup.add("F3", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "PeriodStart", this.get("PeriodStart")));
				filterGroup.add("F4", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "InsuranceCompany", this.get("InsuranceCompany")));
				esq.filters.addItem(filterGroup);

				esq.getEntityCollection(function (response) {
					var entities = response.collection.collection;
					callback.call(scope || this, entities, filters);
				}, this);
            }
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "AddRecordButton",
				"values": {
					"visible": {
						"bindTo": "BrokerageMatrixVisible"
					}
                }
			},
			{
				"operation": "merge",
				"name": "DataGrid",
				"values": {
					"className": "Terrasoft.ConfigurationGrid",
					"generator": "ConfigurationGridGenerator.generatePartial",
					"generateControlsConfig": { "bindTo": "generateActiveRowControlsConfig" },
					"changeRow": { "bindTo": "changeRow" },
					"unSelectRow": { "bindTo": "unSelectRow" },
					"onGridClick": { "bindTo": "onGridClick" },
					"activeRowActions": [
						{
							"className": "Terrasoft.Button",
							"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
							"tag": "save",
							"markerValue": "save",
							"imageConfig": { "bindTo": "Resources.Images.SaveIcon" }
						},
						{
							"className": "Terrasoft.Button",
							"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
							"tag": "cancel",
							"markerValue": "cancel",
							"imageConfig": { "bindTo": "Resources.Images.CancelIcon" }
						},
						{
							"className": "Terrasoft.Button",
							"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
							"tag": "card",
							"markerValue": "card",
							"imageConfig": { "bindTo": "Resources.Images.CardIcon" }
						},
						{
							"className": "Terrasoft.Button",
							"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
							"tag": "copy",
							"markerValue": "copy",
							"imageConfig": { "bindTo": "Resources.Images.CopyIcon" }
						},
						{
							"className": "Terrasoft.Button",
							"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
							"tag": "remove",
							"markerValue": "remove",
							"imageConfig": { "bindTo": "Resources.Images.RemoveIcon" }
						}
					],
					"initActiveRowKeyMap": { "bindTo": "initActiveRowKeyMap" },
					"activeRowAction": { "bindTo": "onActiveRowAction" },
					"multiSelect": { "bindTo": "MultiSelect" }
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
