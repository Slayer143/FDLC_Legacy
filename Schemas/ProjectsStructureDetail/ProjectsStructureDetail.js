define("ProjectsStructureDetail", [], function () {
	return {
		entitySchemaName: "Projects",
		attributes: {
			"RowsCount": {
				dataValueType: this.Terrasoft.DataValueType.INTEGER,
				value: 0
			},
		},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			init: function () {
				this.callParent(arguments);
				this.getAddButtonMenu();
				this.getRowCount();
            },

			onRootMenuClick: function () {
				this.addRecord();
			},

			onSubordinateMenuClick: function () {
				this.addRecord();
			},

			changePosition: function () {
				var selectedItems = this.getSelectedItems();
				console.log(selectedItems);
			},

			getRowCount: function () {
				var self = this;
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Projects"
				});
				var filter = Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ParentProject",
					this.get("MasterRecordId")
				);
				esq.filters.addItem(filter);
				esq.getEntityCollection(function (response) {
					if (response && response.success) {
						const itemsCount = response.collection.collection.items.length;
						if (itemsCount > 0) {
							self.set("RowsCount", itemsCount);
                        }
					}
				})
            },

			/*
			* @override: sort
			*/
			initQuerySorting: function (esq) {
				const sortedColumn = esq.columns.find("StructurePosition");
				if (!sortedColumn) {
					return;
				}
				sortedColumn.orderPosition = 0;
				sortedColumn.orderDirection = Terrasoft.OrderDirection.ASC;
			},

			/*
			* @override: autofilling card
			*/
			_updateOrCreateDefaultValue: function (defaultValues, typeColumnName, typeColumnValue) {
				this.callParent(arguments);
				defaultValues.push({
					name: "ParentProjectId",
					value: this.get("MasterRecordId")
				});
				defaultValues.push({
					name: "Id",
					value: Terrasoft.generateGUID()
				});
			},

			getAddButtonMenu: function () {
				var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");
				addMenuItems.add("RootProject", this.Ext.create("Terrasoft.BaseViewModel", {
					values: {
						"Caption": { "bindTo": "Resources.Strings.RootProjectCaption" },
						"Click": { "bindTo": "onRootMenuClick" },
						"Tag": "root"
					}
				}));
				addMenuItems.add("SubordinateProject", this.Ext.create("Terrasoft.BaseViewModel", {
					values: {
						"Caption": { "bindTo": "Resources.Strings.SubordinateProjectCaption" },
						"Click": { "bindTo": "onSubordinateMenuClick" },
						"Tag": "subordinate"
					}
				}));
				this.set("addMenuItems", addMenuItems);
			},
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "AddRecordButton",
				"values": {
					"visible": false
                }
			},
			{
				"operation": "merge",
				"name": "AddTypedRecordButton",
				"values": {
					"menu": { "items": { "bindTo": "addMenuItems" } },
					"visible": true
				}
			},
			{
				"operation": "insert",
				"name": "UpButton",
				"parentName": "Detail",
				"propertyName": "tools",
				"index": 0,
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"tag": -1,
					"imageConfig": {
						"bindTo": "Resources.Images.UpImage"
					},
					"click": { "bindTo": "changePosition" },
					"visible": true,
					"enabled": true
				}
			},
			{
				"operation": "insert",
				"name": "DownButton",
				"parentName": "Detail",
				"propertyName": "tools",
				"index": 1,
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"tag": 1,
					"imageConfig": {
						"bindTo": "Resources.Images.DownImage"
					},
					"click": { "bindTo": "changePosition" },
					"visible": true,
					"enabled": true
				}
			},
			{
				"operation": "remove",
				"name": "ViewSortMenu",
				"parentName": "ViewButton",
				"propertyName": "menu"
			}
		]/**SCHEMA_DIFF*/
	};
});
