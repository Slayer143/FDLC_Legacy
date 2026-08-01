define("EmployeeInTeamModalPage", ["EmployeeInTeamModalPageResources", "FDLCConstants", "BaseModalBoxMiniPage"],
	function (resources, FDLCConstants) {
		return {
			entitySchemaName: "EmployeeInTeam",
			attributes: {
				"Contact": {
					"dataValueType": Terrasoft.DataValueType.ENUM,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"isCollection": true
				}
			},
			messages: {
				"UpdateEmployeeInTeamDetail": {
					mode: Terrasoft.MessageMode.PTP,
					direction: Terrasoft.MessageDirectionType.PUBLISH
				}
			},
			methods: {
				// @override
				// #region Employee filter
				init: function (callback, scope) {
					this.callParent(arguments);
					if (!this.get("Contact")) {
						this.set("Contact", this.Ext.create("Terrasoft.Collection"));
						var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
							rootSchemaName: "Contact"
						});
						esq.addColumn("Type");
						esq.addColumn("Name");

						var filterGroup = new this.Terrasoft.createFilterGroup();
						filterGroup.add("F1", Terrasoft.createColumnFilterWithParameter(
							Terrasoft.ComparisonType.EQUAL, "Type", FDLCConstants.ContactType.Employee))
						esq.filters.addItem(filterGroup);

						var collection = this.get("Contact");
						collection.clear();
						esq.getEntityCollection(function (response) {
							collection.loadAll(response.collection.collection);
						}, this);
					}
					if (callback) {
						callback.call(scope || this);
					}
				},

				prepareContact: function (filter, list) {
					let columns = {};
					const entities = list.collection; 

					if (!entities?.items[0]?.displayValue) {
						for (var i = 0; i < entities.items.length; ++i) {
							columns[i] = {
								displayValue: entities.items[i].values.Name,
								value: entities.items[i].values.Id
							}
						}
						list.clear();
						list.loadAll(columns);
					}
					else {
						list.loadAll(list);
                    }
				},

				onMyValueChange: function (val) {
					this.set("Employee", {
						displayValue: val?.displayValue,
						value: val?.value
                    });
				},
				// #endregion Employee filter

				getInsertColumns: function () {
					let array = ["Employee", "RoleTeam"];
					return array;
				},

				insertExecute: function (response) {
					if (response.success) {
						this.sandbox.publish("UpdateEmployeeInTeamDetail", {}, ["UpdateEmployeeInTeamDetail"]);
                    }
				},

				insertBody: function (insert) {
					this.callParent(arguments);
					insert.setParameterValue("TeamsId", this.get("TeamsId"), Terrasoft.DataValueType.GUID);
				},

				getEmployeeFilter: function () {
					var filterGroup = Terrasoft.createFilterGroup();
					filterGroup.add(Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL, "Type", FDLCConstants.ContactType.Employee));
					return filterGroup;
				}
			},
			diff: [
				{
					"operation": "remove",
					"name": "OpenCurrentEntityPage"
                },
				{
					"operation": "insert",
					"parentName": "MainContainer",
					"propertyName": "items",
					"name": "Employee",
					"values": {
						"controlConfig": {
							"className": "Terrasoft.ComboBoxEdit",
							"list": {
								"bindTo": "Contact"
							},
							"change": {
								"bindTo": "onMyValueChange"
							},
							"prepareList": {
								"bindTo": "prepareContact"
							}
						},
						"contentType": Terrasoft.ContentType.ENUM,
						"bindTo": "Employee"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainer",
					"propertyName": "items",
					"name": "RoleTeam",
					"values": {
						"bindTo": "RoleTeam"
					}
				}
			]
		};
	});

