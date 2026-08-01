define("EntityConnectionsDetailV2", ["css!EntityConnectionsDetailV2Css"], function() {
	return {
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		attributes: {
			"PeopleCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"OpportunitiesCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"ClientsCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"OperationsCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"GiftsCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"ManagementCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"InsuranceCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"RisksCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
			"SMSCollection": {
				dataValueType: Terrasoft.DataValueType.COLLECTION
			},
        },
		methods: {
			loadEntityConnectionsByESQ: function (esq, collection, callback, scope) {
				esq.getEntityCollection(function (response) {
					if (response.success) {
						var peopleCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var oppoCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var clientsCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var operationsCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var giftsCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var managementCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var insuranceCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var risksCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");
						var smsCollection = this.Ext.create("Terrasoft.BaseViewModelCollection");

						response.collection.each(function (item) {
							if (item.get("ReferenceSchema").name == "Account" ||
								item.get("ReferenceSchema").name == "Contact" ||
								item.get("ReferenceSchema").name == "Employee") {
								peopleCollection.collection.items.push(item);
								peopleCollection.collection.keys.push(item.values.Id);
								peopleCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "Opportunities" ||
								item.get("ReferenceSchema").name == "Proposal" ||
								item.get("ReferenceSchema").name == "Order" ||
								item.get("ReferenceSchema").name == "MarketingActivities" ||
								item.get("ReferenceSchema").name == "Leads" ||
								item.get("ReferenceSchema").name == "FacebookLead" ||
								item.get("ReferenceSchema").name == "Events" ||
								item.get("ReferenceSchema").name == "Surveys" ||
								item.get("ReferenceSchema").name == "TargetCampaign" ||
								item.get("ReferenceSchema").name == "TargetList" ||
								item.get("ReferenceSchema").name == "AddressBook" ||
								item.get("ReferenceSchema").name == "Campaign") {
								oppoCollection.collection.items.push(item);
								oppoCollection.collection.keys.push(item.values.Id);
								oppoCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "Client" ||
								item.get("ReferenceSchema").name == "Contract" ||
								item.get("ReferenceSchema").name == "Claim" ||
								item.get("ReferenceSchema").name == "ContactAnniversary" ||
								item.get("ReferenceSchema").name == "UpcomingEvents" ||
								item.get("ReferenceSchema").name == "LoyaltyCard" ||
								item.get("ReferenceSchema").name == "MandateContract" ||
								item.get("ReferenceSchema").name == "ClientNPS" ||
								item.get("ReferenceSchema").name == "Pets") {
								clientsCollection.collection.items.push(item);
								clientsCollection.collection.keys.push(item.values.Id);
								clientsCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "Meetings" ||
								item.get("ReferenceSchema").name == "CallList" ||
								item.get("ReferenceSchema").name == "ChatMessage" ||
								item.get("ReferenceSchema").name == "Expenses" ||
								item.get("ReferenceSchema").name == "Invoices" ||
								item.get("ReferenceSchema").name == "BusinessTrips" ||
								item.get("ReferenceSchema").name == "LetterTemplate" ||
								item.get("ReferenceSchema").name == "MeetingTemplates" ||
								item.get("ReferenceSchema").name == "Documents" ||
								item.get("ReferenceSchema").name == "TimeSheets") {
								operationsCollection.collection.items.push(item);
								operationsCollection.collection.keys.push(item.values.Id);
								operationsCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "ClientGifts" ||
								item.get("ReferenceSchema").name == "ContactInGiftList" ||
								item.get("ReferenceSchema").name == "GiftStorage") {
								giftsCollection.collection.items.push(item);
								giftsCollection.collection.keys.push(item.values.Id);
								giftsCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "SalesPlan" ||
								item.get("ReferenceSchema").name == "MarketingPlan" ||
								item.get("ReferenceSchema").name == "RetentionPlan" ||
								item.get("ReferenceSchema").name == "Products" ||
								item.get("ReferenceSchema").name == "Projects" ||
								item.get("ReferenceSchema").name == "Region" ||
								item.get("ReferenceSchema").name == "Competitor") {
								managementCollection.collection.items.push(item);
								managementCollection.collection.keys.push(item.values.Id);
								managementCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "MedicineInsurance" ||
								item.get("ReferenceSchema").name == "InsuranceCompany" ||
								item.get("ReferenceSchema").name == "CarContract" ||
								item.get("ReferenceSchema").name == "InsuredEstate") {
								insuranceCollection.collection.items.push(item);
								insuranceCollection.collection.keys.push(item.values.Id);
								insuranceCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "Control" ||
								item.get("ReferenceSchema").name == "RiskAudit" ||
								item.get("ReferenceSchema").name == "RiskFactor" ||
								item.get("ReferenceSchema").name == "RiskInventory") {
								risksCollection.collection.items.push(item);
								risksCollection.collection.keys.push(item.values.Id);
								risksCollection.collection.length++;
							}
							if (item.get("ReferenceSchema").name == "Campaign" ||
								item.get("ReferenceSchema").name == "Broadcast" ||
								item.get("ReferenceSchema").name == "SmsMessages") {
								smsCollection.collection.items.push(item);
								smsCollection.collection.keys.push(item.values.Id);
								smsCollection.collection.length++;
							}
                        }, this);

						this.processResponseForCollection(this.get("PeopleCollection"), peopleCollection, "PeopleCollection");
						this.processResponseForCollection(this.get("OpportunitiesCollection"), oppoCollection, "OpportunitiesCollection");
						this.processResponseForCollection(this.get("ClientsCollection"), clientsCollection, "ClientsCollection");
						this.processResponseForCollection(this.get("OperationsCollection"), operationsCollection, "OperationsCollection");
						this.processResponseForCollection(this.get("GiftsCollection"), giftsCollection, "GiftsCollection");
						this.processResponseForCollection(this.get("ManagementCollection"), managementCollection, "ManagementCollection");
						this.processResponseForCollection(this.get("InsuranceCollection"), insuranceCollection, "InsuranceCollection");
						this.processResponseForCollection(this.get("RisksCollection"), risksCollection, "RisksCollection");
						this.processResponseForCollection(this.get("SMSCollection"), smsCollection, "SMSCollection");
					}
					this.Ext.callback(callback, scope);
				}, this);
			},

			processResponseForCollection: function (rootCollection, entityCollection, collectionName) {
				this.processEntityConnectionsResponse(entityCollection, collectionName);
				this.get(collectionName);
				rootCollection.loadAll(entityCollection);
				this.set("IsDataLoaded", true);
			},

			processEntityConnectionsResponse: function (collection, collectionName) {
				this.set(collectionName, collection);
				this.loadColumnValues(collection);
				var sortDirection = this.get("SortDirection");
				collection.sort(null, sortDirection, this.sortEntityConnections);
				return collection;
			},

			_initCollections: function () {
				this.set("Collection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("PeopleCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("OpportunitiesCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("ClientsCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("OperationsCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("GiftsCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("ManagementCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("InsuranceCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("RisksCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.set("SMSCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
			},

			onDetailCollapsedChanged: function (isCollapsed) {
				if (!isCollapsed && !this.get("IsDataLoaded") && this.get("EntityInfo")) {
					var collection = this.Ext.create("Terrasoft.BaseViewModelCollection");
					this.loadEntityConnections(collection);
				}
			},

			onEntityColumnChanged: function (changed) {
				this.onEntityColumnChangedLogic(changed, "PeopleCollection");
				this.onEntityColumnChangedLogic(changed, "OpportunitiesCollection");
				this.onEntityColumnChangedLogic(changed, "ClientsCollection");
				this.onEntityColumnChangedLogic(changed, "OperationsCollection");
				this.onEntityColumnChangedLogic(changed, "GiftsCollection");
				this.onEntityColumnChangedLogic(changed, "ManagementCollection");
				this.onEntityColumnChangedLogic(changed, "InsuranceCollection");
				this.onEntityColumnChangedLogic(changed, "RisksCollection");
				this.onEntityColumnChangedLogic(changed, "SMSCollection");
			},

			onEntityColumnChangedLogic: function (changed, collectionName) {
				var gridData = this.get(collectionName);
				var filterResult = gridData.filterByFn(function (item) {
					return item.get("ColumnName") === changed.columnName;
				}, this);
				filterResult.each(function (item) {
					item.set("Value", changed.columnValue);
				}, this);
            },

			loadColumnValues: function (inputCollection) {
				var collection = inputCollection;
				var columnValues = this.getColumnValues(inputCollection);
				collection.each(function (item) {
					var columnName = item.get("ColumnName");
					var columnValue = columnValues[columnName];
					item.set("Value", columnValue);
				}, this);
			},

			getColumnValues: function (inputCollection) {
				var sandbox = this.sandbox;
				var gridData = inputCollection;
				var linkColumnNames = [];
				gridData.each(function (gridItem) {
					var columnName = gridItem.get("ColumnName");
					linkColumnNames.push(columnName);
				}, this);
				return sandbox.publish("GetColumnsValues", linkColumnNames, [sandbox.id]);
			},
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "remove",
				"name": "CommunicationsContainer"
            },
			{
				"operation": "insert",
				"name": "GroupsContainer",
				"parentName": "Detail",
				"propertyName": "items",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"items": [],
					"wrapClass": ["general-entity-connections-container"],
				}
			},
			{
				"operation": "insert",
				"name": "LeftGroupsContainer",
				"parentName": "GroupsContainer",
				"propertyName": "items",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"items": [],
					"wrapClass": ["entity-connections-groups-container"],
				}
			},
			{
				"operation": "insert",
				"name": "RightGroupsContainer",
				"parentName": "GroupsContainer",
				"propertyName": "items",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"items": [],
					"wrapClass": ["entity-connections-groups-container"],
				}
			},
			{
				"operation": "insert",
				"name": "PeopleGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.PeopleGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "LeftGroupsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PeopleGroupFieldsContainer",
				"parentName": "PeopleGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "PeopleCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "OpportunitiesGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.OpportunitiesGroupCaption"
                    },
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "RightGroupsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OpportunitiesGroupFieldsContainer",
				"parentName": "OpportunitiesGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "OpportunitiesCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "ClientsGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ClientsGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "LeftGroupsContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientsGroupFieldsContainer",
				"parentName": "ClientsGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "ClientsCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "OperationsGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.OperationsGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "RightGroupsContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OperationsGroupFieldsContainer",
				"parentName": "OperationsGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "OperationsCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "GiftsGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GiftsGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "LeftGroupsContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GiftsGroupFieldsContainer",
				"parentName": "GiftsGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "GiftsCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "ManagementGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ManagementGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "LeftGroupsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ManagementGroupFieldsContainer",
				"parentName": "ManagementGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "ManagementCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "InsuranceGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.InsuranceGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "LeftGroupsContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "InsuranceGroupFieldsContainer",
				"parentName": "InsuranceGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "InsuranceCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "RisksGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.RisksGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "RightGroupsContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "RisksGroupFieldsContainer",
				"parentName": "RisksGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "RisksCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
			{
				"operation": "insert",
				"name": "SMSGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SMSGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "LeftGroupsContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "SMSGroupFieldsContainer",
				"parentName": "SMSGroup",
				"propertyName": "items",
				"values": {
					generator: "ConfigurationItemGenerator.generateContainerList",
					idProperty: "Id",
					collection: "SMSCollection",
					observableRowNumber: 10,
					onGetItemConfig: "getItemViewConfig"
				}
			},
		]/**SCHEMA_DIFF*/
	};
});
