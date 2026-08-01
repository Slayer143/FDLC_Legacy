define("EventAudienceContactDetail", ["ConfigurationEnums", "FDLCConstants", "ServiceHelper"], 
	function (ConfigurationEnums, FDLCConstants, ServiceHelper) {
	return {
		entitySchemaName: "EventAudienceContact",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		attributes: {
			"isSavedContact": {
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
		messages: {
			"SaveNewContact": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateContact": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		methods: {
			onCreateLeadButtonClick: function () {
				var config;
				if (!this.get("MultiSelect")) {
					config = {
						serviceName: "LeadsCreatorService",
						methodName: "CreateLeadFromEventAudienceByEvent",
						data: {
							eventId: this.get("MasterRecordId")
						},
						callback: function (response) {
							if (response.CreateLeadFromEventAudienceResult.IsSuccess) {
								Terrasoft.showInformation(response.CreateLeadFromEventAudienceResult.Response)
								this.reloadGridData();
							}
							else {
								Terrasoft.showErrorMessage(response.CreateLeadFromEventAudienceResult.Response);
							}
						},
						scope: this
					}
				}
				else {
					config = {
						serviceName: "LeadsCreatorService",
						methodName: "CreateLeadFromEventAudience",
						data: {
							audienceIds: this.getSelectedItems()
						},
						callback: function (response) {
							if (response.CreateLeadFromEventAudienceResult.IsSuccess) {
								Terrasoft.showInformation(response.CreateLeadFromEventAudienceResult.Response)
								this.reloadGridData();
							}
							else {
								Terrasoft.showErrorMessage(response.CreateLeadFromEventAudienceResult.Response);
							}
						},
						scope: this
					}
				}

				ServiceHelper.callService(config);
			},

			createAddressBook: function() {
				config = {
					serviceName: "AddressBookGenerationService",
					methodName: "CreateAddressBookFromEvents",
					data: {
						eventId: this.get("MasterRecordId")
					},
					callback: function (response) {
						if (response.CreateAddressBookFromEventsResult.IsSuccess) {
							Terrasoft.showMessage(response.CreateAddressBookFromEventsResult.Response);
							this.reloadEntity();
						}
						else
							Terrasoft.showErrorMessage(response.CreateAddressBookFromEventsResult.Response);
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			createPhoneBook: function () {
				config = {
					serviceName: "PhoneBookGenerationService",
					methodName: "CreatePhoneBookFromEvents",
					data: {
						eventId: this.get("MasterRecordId")
					},
					callback: function (response) {
						if (response.CreatePhoneBookFromEventsResult.IsSuccess) {
							Terrasoft.showMessage(response.CreatePhoneBookFromEventsResult.Response);
							this.reloadEntity();
						}
						else
							Terrasoft.showErrorMessage(response.CreatePhoneBookFromEventsResult.Response);
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},
			
			init: function() {
                this.callParent(arguments);
                this.initAddMenuItems();
				this.sandbox.subscribe("SaveNewContact", this.addNewContactCallBack, this, ["SaveNewContact"]);
				this.sandbox.subscribe("UpdateContact", this.onUpdateContact, this, ["UpdateContact"]);

				this.set(
					"IsCreateLeadButtonVisible",
					this.sandbox.id.indexOf("_EventsPage_") != -1 ||
					this.sandbox.id.indexOf("_EventsSection_") != -1);
            },
			onUpdateContact: function() {
				this.reloadGridData();
			},
			initAddMenuItems: function() {
                var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");
                addMenuItems.add("addContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": {"bindTo": "Resources.Strings.AddContactButtonCaption"},
                        "Click": {"bindTo": "addContact"},
                        "Tag": "addContact"
                    }
                }));
                addMenuItems.add("addNewContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": {"bindTo": "Resources.Strings.AddNewContactButtonCaption"},
                        "Click": {"bindTo": "addNewContact"},
                        "Tag": "addNewContact"
                    }
                }));
				addMenuItems.add("addGroupOfContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": {"bindTo": "Resources.Strings.AddGroupOfContactButtonCaption"},
                        "Click": {"bindTo": "addGroupOfContact"},
                        "Tag": "addGroupOfContact"
                    }
                }));
                this.set("addMenuItems", addMenuItems);
            },

			addContact: function() {
				var config = {
					entitySchemaName: "Contact",
					multiSelect: true,
					hideActions: true,
					searchColumn: {
						value: "Email",
						displayValue: "Email"
					}
				};
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: this.entitySchemaName
				});
				esq.addColumn("Id");
				esq.addColumn("Contact.Id", "ContactId");
				esq.filters.add("filterOrder", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "Events", this.$MasterRecordId));
				esq.getEntityCollection(function(result) {
					var existsContactCollection = [];
					if (result.success) {
						result.collection.each(function(item) {
							existsContactCollection.push(item.get("ContactId"));
						});
					}
					if (existsContactCollection.length > 0) {
						var existsFilter = this.Terrasoft.createColumnInFilterWithParameters("Id",
							existsContactCollection);
						existsFilter.comparisonType = this.Terrasoft.ComparisonType.NOT_EQUAL;
						existsFilter.Name = "existsFilter";
						config.filters = existsFilter;
					}

					this.openLookup(config, this.addContactCallBack, this);
				}, this);
			},

			addContactCallBack: function(args) {
				var bq = this.Ext.create("Terrasoft.BatchQuery");
				var selectedRows = args.selectedRows.getItems();
				selectedRows.forEach(function(contactId) {
					var item = {
						Contact: contactId.value,
						Events: this.$MasterRecordId
					};
					bq.add(this.getAudienceContactInsertQuery(item));
				}, this);
				if (bq.queries.length) {
					this.showBodyMask.call(this);
					bq.execute(this.onAudienceContactInsert, this);
				}
			},

			addNewContact: function() {
				var eventId = this.get("MasterRecordId");
				this.openCardInChain({
					schemaName: "ContactPageV2",
					operation: ConfigurationEnums.CardStateV2.ADD,
					moduleId: this.sandbox.id + "_ContactPageV2",
					renderTo: "centerPanel",
					"defaultValues": [
						{
							name: ["Events"],
							value: [eventId]
						}]
				});
			},

			addNewContactCallBack: function(id) {
				if(this.$isSavedContact == false) {
					this.set("isSavedContact", true);
					var bq = this.Ext.create("Terrasoft.BatchQuery");
					var item = {
						Contact: id,
						Events: this.$MasterRecordId
					};
					bq.add(this.getAudienceContactInsertQuery(item));
					if (bq.queries.length) {
						this.showBodyMask.call(this);
						bq.execute(this.onAudienceContactInsert, this);
					}
				} else {
					this.set("isSavedContact", false);
				}
			},

			onAudienceContactInsert: function(response) {
				this.hideBodyMask.call(this);
				this.reloadGridData();
			},

			addGroupOfContact: function() {
				var config = {
					entitySchemaName: "ContactFolder",
					multiSelect: true
				};

				this.openLookup(config, this.addGroupContactCallBack, this);
			},

			addGroupContactCallBack: function(args) {
				var gridCollection = this.getGridData().collection.items.map(x=> x.$Contact.value);
				var selectedRows = args.selectedRows.getItems();
				var selectedFolders = [];
				selectedRows.forEach(function(folder) {
					selectedFolders.push(folder.value);
				}, this);
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "ContactInFolder"
				});
				esq.addColumn("Id");
				esq.addColumn("Contact.Id", "ContactId");
				esq.addColumn("Folder.Id", "FolderId");
				var filterGroup = new this.Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
				var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Folder", selectedFolders);
				var ContactFilter = this.Terrasoft.createColumnInFilterWithParameters("Contact", gridCollection);
				folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
				ContactFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
				filterGroup.add("folderFilter", folderFilter);
				filterGroup.add("contactFilter", ContactFilter);
				esq.filters.add(filterGroup);
				esq.getEntityCollection(function(result) {
					if(result.success && result.collection.getItems().length > 0) {
						var bq = this.Ext.create("Terrasoft.BatchQuery");
						result.collection.getItems().forEach(function(contact) {
							var item = {
								Contact: contact.get("ContactId"),
								Events: this.$MasterRecordId,
								Folder: contact.get("FolderId")
							};
							bq.add(this.getAudienceContactInsertQuery(item));
						}, this);
						if (bq.queries.length) {
							this.showBodyMask.call(this);
							bq.execute(this.onAudienceContactInsert, this);
						}
					}
				}, this);
				this.getContactFromDynamicFolder(selectedFolders);
			},

			getContactFromDynamicFolder: function(selectedFolders) {
				var dynamicFolder = FDLCConstants.FolderType.Dynamic;
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "ContactFolder"
				});
				esq.addColumn("Id");
				esq.addColumn("FolderType.Id", "FolderType");
				esq.addColumn("SearchData", "SearchData");
				var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", selectedFolders);
				var folderTypeFilter = this.Terrasoft.createColumnFilterWithParameter("FolderType", dynamicFolder);
				folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
				folderTypeFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
				esq.filters.add("folderFilter", folderFilter);
				esq.filters.add("typeFOlderFilter", folderTypeFilter);
				esq.getEntityCollection(function(result) {
					var gridCollection = this.getGridData().collection.items.map(x=> x.$Contact.value);
					if(result.success && result.collection.getItems().length > 0) {
						var esqContact = this.Ext.create("Terrasoft.EntitySchemaQuery", {
							rootSchemaName: "Contact"
						});
						esqContact.addColumn("Id");
						var filterGroup = new this.Terrasoft.createFilterGroup();
						filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
						var mainFilterGroup = new this.Terrasoft.createFilterGroup();
						mainFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
						var counter = 0;
						result.collection.getItems().forEach(function(folder) {
							filterGroup.add(counter.toString(), Terrasoft.deserialize(folder.get("SearchData")));
							counter++;
						}, this);
						var ContactFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", gridCollection);
						ContactFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
						mainFilterGroup.add(filterGroup);
						mainFilterGroup.add("contactFilter", ContactFilter);
						esqContact.filters.add(mainFilterGroup);
						esqContact.getEntityCollection(function(result) {
							if(result.success && result.collection.getItems().length > 0) {
								var bq = this.Ext.create("Terrasoft.BatchQuery");
								result.collection.getItems().forEach(function(contact) {
									var item = {
										Contact: contact.get("Id"),
										Events: this.$MasterRecordId,
										Folder: ""
									};
									bq.add(this.getAudienceContactInsertQuery(item));
								}, this);
								if (bq.queries.length) {
									this.showBodyMask.call(this);
									bq.execute(this.onAudienceContactInsert, this);
								}
							}
						}, this);
					}
				}, this);
			},

			getAudienceContactInsertQuery: function(item) {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.entitySchemaName
				});
				insert.setParameterValue("Contact", item.Contact, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Events", item.Events, this.Terrasoft.DataValueType.GUID);
				if (item.Folder && item.Folder != "")
				{
					insert.setParameterValue("TypeofGroup", item.Folder, this.Terrasoft.DataValueType.GUID);
				}
				return insert;
			},

			onDeleted: function (result) {
				this.callParent(arguments);
				if (result.Success) {
					var gridDataCount = this.getGridData().collection.items.length;
					var deletedItemsCount = this.getSelectedItems().length;
				}
			},

			getAddRecordButtonVisible: function() {
                return false;
            },
		},
		diff: /**SCHEMA_DIFF*/[
			{
                "operation": "merge",
                "name": "AddTypedRecordButton",
                "parentName": "Detail",
                "propertyName": "tools",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "controlConfig": {
                        "menu": {
                            "items": {"bindTo": "addMenuItems"}
                        }
                    },
                "visible": true,
                "enabled": true
                }
            },
			{
                "operation": "insert",
                "name": "CreateAddressBookButton",
                "parentName": "Detail",
                "propertyName": "tools",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"click": {
						"bindTo": "createAddressBook" 
                    },
					"caption": {
						"bindTo": "Resources.Strings.CreateAddressBookButtonCaption"
					},
					"visible": true,
					"enabled": true
				},
				"index": 3
			},
			{
				"operation": "insert",
				"name": "CreatePhoneBookButton",
				"parentName": "Detail",
				"propertyName": "tools",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"click": {
						"bindTo": "createPhoneBook"
					},
					"caption": {
						"bindTo": "Resources.Strings.CreatePhoneBookButtonCaption"
					},
					"visible": true,
					"enabled": true
				},
				"index": 4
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
					}
				},
				"index": 5
			},
		]/**SCHEMA_DIFF*/
	};
});
