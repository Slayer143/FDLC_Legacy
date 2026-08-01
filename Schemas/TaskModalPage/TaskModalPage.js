define("TaskModalPage", ["TaskModalPageResources", "FDLCConstants", "ModalBox", "sandbox", "BaseModalBoxMiniPage"],
	function (resources, FDLCConstants, ModalBox, Sandbox) {
	return {
		entitySchemaName: "Activity",
		attributes: {
			"ShowInScheduler": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"value": true
            },
			"Contact_Temp": {
				"dataValueType": Terrasoft.DataValueType.ENUM,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"isCollection": true
			},
			"TodayDue": {
				"value": true
			},
			"StartDate": {
				"value": new Date
			},
			"DueDate": {
				"value": new Date
			},
			"Participant": {
				"dataValueType": Terrasoft.DataValueType.ENUM,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"isCollection": true
			}
		},
		messages: {
		},
		methods: {
			getInsertColumns: function () {
				let array = [
					"Title",
					"StartDate",
					"DueDate",
					"ActivityCategory",
					"OwnerRole",
					"Owner",
					"TodayDue",
					"TommorowDue",
					"ShowInScheduler",
					"TaskSendEmail",
					"Participant",
					"RemindDate"
				];
				return array;
			},

			// @override
			init: function (callback, scope) {
				this.callParent(arguments);
				this.fillingMini();

				if (!this.get("Contact_Temp")) {
					this.contactFilter();
				}
				if (callback) {
					callback.call(scope || this);
				}
			},

			// Filling modal from Participans Lookup
			fillingMini: function () {
				var dataFromTaskModal = this.get("DataFromTaskModal") ? this.get("DataFromTaskModal") : null;
				if (dataFromTaskModal) {
					for (var i = 0; i < dataFromTaskModal.length; i += 2) {
						let columnName = dataFromTaskModal[i];
						let columnValue = dataFromTaskModal[i + 1];
						if (this.get(columnName)?.value) {
							this.loadLookupDisplayValue(columnName, columnValue.value);
						} else {
							this.set(columnName, columnValue);
						}
					}
				}
			},

			// #region Boolean Click
			onDueTodayClick: function () {
				this.set("TommorowDue", false);
				let date = new Date;
				this.set("StartDate", date);
				this.set("DueDate", date);
			},

			onDueTommorowClick: function () {
				this.set("TodayDue", false);
				let date = new Date;
				date.setDate(date.getDate() + 1);
				this.set("StartDate", date);
				this.set("DueDate", date);
			},

			onCurrentOwnerClick: function () {
				this.set("Owner", {
					value: Terrasoft.SysValue.CURRENT_USER_CONTACT.value,
					displayValue: Terrasoft.SysValue.CURRENT_USER_CONTACT.displayValue
				});
            },
			// #endregion Boolean Click

			// #region Owner enum filter
			contactFilter: function () {
				this.set("Contact_Temp", this.Ext.create("Terrasoft.Collection"));
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});
				esq.addColumn("Type");
				esq.addColumn("Name");

				var filterGroup = new this.Terrasoft.createFilterGroup();
				filterGroup.add("F1", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "Type", FDLCConstants.ContactType.Employee))
				esq.filters.addItem(filterGroup);

				var collection = this.get("Contact_Temp");
				collection.clear();
				esq.getEntityCollection(function (response) {
					collection.loadAll(response.collection.collection);
				}, this);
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

			onOwnerValueChange: function (val) {
				this.set("Owner", {
					displayValue: val?.displayValue,
					value: val?.value
				});
			},
			// #endregion Owner filter
		},
		diff: [
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "ActivityCategory",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "ActivityCategory"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Title",
				"values": {
					"bindTo": "Title"
				},
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "StartDate",
				"values": {
					"bindTo": "StartDate"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "DueDate",
				"values": {
					"bindTo": "DueDate"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "RemindDate",
				"values": {
					"bindTo": "RemindDate"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "OwnerRole",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "OwnerRole"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Owner",
				"values": {
					"controlConfig": {
						"className": "Terrasoft.ComboBoxEdit",
						"list": {
							"bindTo": "Contact_Temp"
						},
						"change": {
							"bindTo": "onOwnerValueChange"
						},
						"prepareList": {
							"bindTo": "prepareContact"
						}
					},
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Owner"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Participant",
				"values": {
					"click": "test",
					"isRequired": true,
					"bindTo": "Participant"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "ShowBoolContainer",
				"values": {
					"wrapClass": ["bool-container"],
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"items": []
				}
			},
			{
				"operation": "insert",
				"parentName": "ShowBoolContainer",
				"propertyName": "items",
				"name": "ShowInScheduler",
				"values": {
					"bindTo": "ShowInScheduler"
				}
			},
			{
				"operation": "insert",
				"parentName": "ShowBoolContainer",
				"propertyName": "items",
				"name": "TaskSendEmail",
				"values": {
					"bindTo": "TaskSendEmail"
				}
			},
			{
				"operation": "remove",
				"name": "OpenCurrentEntityPage"
            }
		]
	};
});