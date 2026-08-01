define("GiftsDetail", ["FDLCConstants"], function (FDLCConstants) {
	return {
        entitySchemaName: "ClientGifts",
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        attributes: {},
        messages: {
            "ReloadGiftsSectionGrid": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            },
            "GetPlannedDateOfCongratulations": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            }
        },
        methods: {
            // @override:
			init: function () {
                this.callParent(arguments);
				this.initAddMenuItems();
            },

            // @menu
            initAddMenuItems: function () {
                var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");

                addMenuItems.add("addClientItem", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.ClientCaption" },
                        "Click": { "bindTo": "addClient" }
                    }
                }));

                addMenuItems.add("addClientItems", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.ClientFolderCaption" },
                        "Click": { "bindTo": "addClientFolder" }
                    }
                }));

                addMenuItems.add("addContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.ContactCaption" },
                        "Click": { "bindTo": "addContact" }
                    }
                }));

                addMenuItems.add("addContactItems", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.ContactFolderCaption" },
                        "Click": { "bindTo": "addContactFolder" }
                    }
                }));

                addMenuItems.add("addAccountItem", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AccountCaption" },
                        "Click": { "bindTo": "addAccount" }
                    }
                }));

                addMenuItems.add("addAccountItems", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AccountFolderCaption" },
                        "Click": { "bindTo": "addAccountFolder" }
                    }
                }));

                this.set("addMenuItems", addMenuItems);
            },

            // @click
            addClientFolder: function () {
                var config = {
                    entitySchemaName: "ClientFolder",
                    multiSelect: true
                };

                this.openLookup(config, this.addGroupClientCallBack, this);
            },

            addContactFolder: function () {
                var config = {
                    entitySchemaName: "ContactFolder",
                    multiSelect: true
                };

                this.openLookup(config, this.addGroupContactCallBack, this);
            },

            addAccountFolder: function () {
                var config = {
                    entitySchemaName: "AccountFolder",
                    multiSelect: true
                };

                this.openLookup(config, this.addGroupAccountCallBack, this);
            },

            addClient: function () {
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                esq.addColumn("ToWhomClients");
                esq.addColumn("GiftList");

                esq.filters.add("notNullClient", this.Terrasoft.createColumnIsNotNullFilter("ToWhomClients"));
                esq.filters.add("thisPage", this.Terrasoft.createColumnFilterWithParameter(
                    Terrasoft.ComparisonType.EQUAL, "GiftList", this.get("MasterRecordId")));

                esq.getEntityCollection(function (result) {
                    var existsCollection = [];
                    if (result.success) {
                        result.collection.each(function (item) {
                            existsCollection.push(item.get("ToWhomClients").value);
                        });
                    }
                    var config = {
                        entitySchemaName: "Client",
                        multiSelect: true
                    };

                    if (existsCollection.length > 0) {
                        var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id",
                            existsCollection);
                        existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                        existsFilter.Name = "existsFilter";
                        config.filters = existsFilter;
                    }

                    this.openLookup(config, this.addClientCallBack, this);
                }, this);
            },

            addContact: function () {
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                esq.addColumn("ToWhomContacts");
                esq.addColumn("GiftList");

                esq.filters.add("notNullContact", this.Terrasoft.createColumnIsNotNullFilter("ToWhomContacts"));
                esq.filters.add("thisPage", this.Terrasoft.createColumnFilterWithParameter(
                    Terrasoft.ComparisonType.EQUAL, "GiftList", this.get("MasterRecordId")));

                esq.getEntityCollection(function (result) {
                    var existsCollection = [];
                    if (result.success) {
                        result.collection.each(function (item) {
                            existsCollection.push(item.get("ToWhomContacts").value);
                        });
                    }
                    var config = {
                        entitySchemaName: "Contact",
                        multiSelect: true
                    };

                    if (existsCollection.length > 0) {
                        var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id",
                            existsCollection);
                        existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                        existsFilter.Name = "existsFilter";
                        config.filters = existsFilter;
                    }

                    this.openLookup(config, this.addContactCallBack, this);
                }, this);
            },

            addAccount: function () {
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                esq.addColumn("ToWhomAccounts");
                esq.addColumn("GiftList");

                esq.filters.add("notNullAccount", this.Terrasoft.createColumnIsNotNullFilter("ToWhomAccounts"));
                esq.filters.add("thisPage", this.Terrasoft.createColumnFilterWithParameter(
                    Terrasoft.ComparisonType.EQUAL, "GiftList", this.get("MasterRecordId")));

                esq.getEntityCollection(function (result) {
                    var existsCollection = [];
                    if (result.success) {
                        result.collection.each(function (item) {
                            existsCollection.push(item.get("ToWhomAccounts").value);
                        });
                    }
                    var config = {
                        entitySchemaName: "Account",
                        multiSelect: true
                    };

                    if (existsCollection.length > 0) {
                        var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id",
                            existsCollection);
                        existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                        existsFilter.Name = "existsFilter";
                        config.filters = existsFilter;
                    }
                    
                    this.openLookup(config, this.addAccountCallBack, this);
                }, this);
            },

            addClientCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");

                args.selectedRows.getItems().forEach(function (client) {
                    var item = {
                        ToWhomClients: client.Id,
                        GiftList: this.$MasterRecordId,
                    };
                    bq.add(this.getGiftListClientInsertQuery(item));
                }, this);
                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onGiftListClientInsert, this);
                }
            },

            addContactCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");

                args.selectedRows.getItems().forEach(function (contact) {
                    var item = {
                        ToWhomContacts: contact.Id,
                        GiftList: this.$MasterRecordId,
                    };
                    bq.add(this.getGiftListContactInsertQuery(item));
                }, this);
                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onGiftListContactInsert, this);
                }
            },

            addAccountCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");

                args.selectedRows.getItems().forEach(function (account) {
                    var item = {
                        ToWhomAccounts: account.Id,
                        GiftList: this.$MasterRecordId,
                    };
                    bq.add(this.getGiftListAccountInsertQuery(item));
                }, this);
                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onGiftListAccountInsert, this);
                }
            },

            // @contact folder
            addGroupContactCallBack: function (args) {
                var gridResult = [];
                var gridCollection = this.getGridData().collection.items;
                for (const item of gridCollection) {
                    let value = item.$ToWhomContacts.value;
                    if (value) {
                        gridResult.push(value);
                    }
                }
                var selectedRows = args.selectedRows.getItems();
                var selectedFolders = [];
                selectedRows.forEach(function (folder) {
                    selectedFolders.push(folder.value);
                }, this);
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ContactInFolder"
                });
                esq.addColumn("Id");
                esq.addColumn("Folder.Id", "FolderId");
                esq.addColumn("Contact.Id", "ContactId");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Folder", selectedFolders);
                var ContactFilter = this.Terrasoft.createColumnInFilterWithParameters("Contact", gridResult);
                folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                ContactFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                filterGroup.add("folderFilter", folderFilter);
                filterGroup.add("contactFilter", ContactFilter);
                esq.filters.add(filterGroup);;

                esq.getEntityCollection(function (result) {
                    if (result.success && result.collection.getItems().length > 0) {
                        var bq = this.Ext.create("Terrasoft.BatchQuery");
                        result.collection.getItems().forEach(function (contact) {
                            var item = {
                                ToWhomContacts: contact.get("ContactId"),
                                GiftList: this.$MasterRecordId,
                            };
                            bq.add(this.getGiftListContactInsertQuery(item));
                        }, this);
                        if (bq.queries.length) {
                            this.showBodyMask.call(this);
                            bq.execute(this.onGiftListContactInsert, this);
                        }
                    }
                }, this);
                this.getContactFromDynamicFolder(selectedFolders);
            },

            getContactFromDynamicFolder: function (selectedFolders) {
                var dynamicFolder = FDLCConstants.FolderType.Dynamic;
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ContactFolder"
                });
                esq.addColumn("Id");
                esq.addColumn("FolderType");
                esq.addColumn("SearchData");
                var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", selectedFolders);
                var folderTypeFilter = this.Terrasoft.createColumnFilterWithParameter("FolderType", dynamicFolder);
                folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                folderTypeFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                esq.filters.add("folderFilter", folderFilter);
                esq.filters.add("typeFolderFilter", folderTypeFilter);
                esq.getEntityCollection(function (result) {
                    var gridResult = [];
                    var gridCollection = this.getGridData().collection.items;
                    for (const item of gridCollection) {
                        let value = item.$ToWhomContacts.value;
                        if (value) {
                            gridResult.push(value);
                        }
                    }
                    if (result.success && result.collection.getItems().length > 0) {
                        var esqContact = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                            rootSchemaName: "Contact"
                        });
                        esqContact.addColumn("Id");
                        var filterGroup = new this.Terrasoft.createFilterGroup();
                        filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
                        var mainFilterGroup = new this.Terrasoft.createFilterGroup();
                        mainFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                        var counter = 0;
                        result.collection.getItems().forEach(function (folder) {
                            filterGroup.add(counter.toString(), Terrasoft.deserialize(folder.get("SearchData")));
                            counter++;
                        }, this);
                        var ContactFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", gridResult);
                        ContactFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                        mainFilterGroup.add(filterGroup);
                        mainFilterGroup.add("contactFilter", ContactFilter);
                        esqContact.filters.add(mainFilterGroup);
                        esqContact.getEntityCollection(function (result) {
                            if (result.success && result.collection.getItems().length > 0) {
                                var bq = this.Ext.create("Terrasoft.BatchQuery");
                                result.collection.getItems().forEach(function (contact) {
                                    var item = {
                                        ToWhomContacts: contact.get("Id"),
                                        GiftList: this.$MasterRecordId,
                                    };
                                    bq.add(this.getGiftListContactInsertQuery(item));
                                }, this);
                                if (bq.queries.length) {
                                    this.showBodyMask.call(this);
                                    bq.execute(this.onGiftListContactInsert, this);
                                }
                            }
                        }, this);
                    }
                }, this);
            },

            getGiftListContactInsertQuery: function (item) {
                var insert = Ext.create("Terrasoft.InsertQuery", {
                    rootSchemaName: this.entitySchemaName
                });
                insert.setParameterValue("ToWhomContacts", item.ToWhomContacts, this.Terrasoft.DataValueType.GUID);
                insert.setParameterValue("PlannedDateOfCongratulations", this.sandbox.publish("GetPlannedDateOfCongratulations", null, ["GetPlannedDateOfCongratulations"]), this.Terrasoft.DataValueType.DATE);
                insert.setParameterValue("PlannedDateOfReceipt", this.sandbox.publish("GetPlannedDateOfCongratulations", null, ["GetPlannedDateOfCongratulations"]), this.Terrasoft.DataValueType.DATE);
                insert.setParameterValue("GiftList", item.GiftList, this.Terrasoft.DataValueType.GUID);
                return insert;
            },

            onGiftListContactInsert: function (response) {
                this.hideBodyMask.call(this);
                this.reloadGridData();
                this.sandbox.publish("ReloadGiftsSectionGrid", null, ["ReloadGiftsSectionGrid"]);
            },

            // @account folder
            addGroupAccountCallBack: function (args) {
                var gridResult = [];
                var gridCollection = this.getGridData().collection.items;
                for (const item of gridCollection) {
                    if (!item?.$ToWhomAccounts?.value) 
                        return
                    
                    let value = item.$ToWhomAccounts.value;
                    if (value) 
                        gridResult.push(value);
                }
                var selectedRows = args.selectedRows.getItems();
                var selectedFolders = [];
                selectedRows.forEach(function (folder) {
                    selectedFolders.push(folder.value);
                }, this);
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "AccountInFolder"
                });

                esq.addColumn("Folder");
                esq.addColumn("Account");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Folder", selectedFolders);
                var AccountFilter = this.Terrasoft.createColumnInFilterWithParameters("Account", gridResult);
                folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                AccountFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                filterGroup.add("folderFilter", folderFilter);
                filterGroup.add("AccountFilter", AccountFilter);
                esq.filters.add(filterGroup);;

                esq.getEntityCollection(function (result) {
                    if (result.success && result.collection.getItems().length > 0) {
                        var bq = this.Ext.create("Terrasoft.BatchQuery");
                        result.collection.getItems().forEach(function (account) {
                            var item = {
                                ToWhomAccounts: account.get("Account"),
                                GiftList: this.$MasterRecordId,
                            };
                            bq.add(this.getGiftListAccountInsertQuery(item));
                        }, this);
                        if (bq.queries.length) {
                            this.showBodyMask.call(this);
                            bq.execute(this.onGiftListAccountInsert, this);
                        }
                    }
                }, this);
                this.getContactFromDynamicFolder(selectedFolders);
            },

            getAccountFromDynamicFolder: function (selectedFolders) {
                var dynamicFolder = FDLCConstants.FolderType.Dynamic;
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "AccountFolder"
                });
                esq.addColumn("Id");
                esq.addColumn("FolderType");
                esq.addColumn("SearchData");
                var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", selectedFolders);
                var folderTypeFilter = this.Terrasoft.createColumnFilterWithParameter("FolderType", dynamicFolder);
                folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                folderTypeFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                esq.filters.add("folderFilter", folderFilter);
                esq.filters.add("typeFolderFilter", folderTypeFilter);
                esq.getEntityCollection(function (result) {
                    var gridResult = [];
                    var gridCollection = this.getGridData().collection.items;
                    for (const item of gridCollection) {
                        let value = item.$ToWhomAccounts .value;
                        if (value) {
                            gridResult.push(value);
                        }
                    }
                    if (result.success && result.collection.getItems().length > 0) {
                        var esqContact = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                            rootSchemaName: "account"
                        });
                        esqContact.addColumn("Id");
                        var filterGroup = new this.Terrasoft.createFilterGroup();
                        filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
                        var mainFilterGroup = new this.Terrasoft.createFilterGroup();
                        mainFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                        var counter = 0;
                        result.collection.getItems().forEach(function (folder) {
                            filterGroup.add(counter.toString(), Terrasoft.deserialize(folder.get("SearchData")));
                            counter++;
                        }, this);
                        var AccountFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", gridResult);
                        AccountFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                        mainFilterGroup.add(filterGroup);
                        mainFilterGroup.add("AccountFilter", AccountFilter);
                        esqContact.filters.add(mainFilterGroup);
                        esqContact.getEntityCollection(function (result) {
                            if (result.success && result.collection.getItems().length > 0) {
                                var bq = this.Ext.create("Terrasoft.BatchQuery");
                                result.collection.getItems().forEach(function (account) {
                                    var item = {
                                        ToWhomAccounts: account.get("Id"),
                                        GiftList: this.$MasterRecordId,
                                    };
                                    bq.add(this.getGiftListAccountInsertQuery(item));
                                }, this);
                                if (bq.queries.length) {
                                    this.showBodyMask.call(this);
                                    bq.execute(this.onGiftListAccountInsert, this);
                                }
                            }
                        }, this);
                    }
                }, this);
            },

            getGiftListAccountInsertQuery: function (item) {
                var insert = Ext.create("Terrasoft.InsertQuery", {
                    rootSchemaName: this.entitySchemaName
                });
                insert.setParameterValue("ToWhomAccounts", item.ToWhomAccounts, this.Terrasoft.DataValueType.GUID);
                insert.setParameterValue("PlannedDateOfCongratulations", this.sandbox.publish("GetPlannedDateOfCongratulations", null, ["GetPlannedDateOfCongratulations"]), this.Terrasoft.DataValueType.DATE);
                insert.setParameterValue("PlannedDateOfReceipt", this.sandbox.publish("GetPlannedDateOfCongratulations", null, ["GetPlannedDateOfCongratulations"]), this.Terrasoft.DataValueType.DATE);
                insert.setParameterValue("GiftList", item.GiftList, this.Terrasoft.DataValueType.GUID);
                return insert;
            },

            onGiftListAccountInsert: function (response) {
                this.hideBodyMask.call(this);
                this.reloadGridData();
                this.sandbox.publish("ReloadGiftsSectionGrid", null, ["ReloadGiftsSectionGrid"]);
            },

            // @client folder
            addGroupClientCallBack: function (args) {
                var gridResult = [];
                var gridCollection = this.getGridData().collection.items;
                for (const item of gridCollection) {
                    if (!item?.$ToWhomClients?.value)
                        return;

                    let value = item?.$ToWhomClients?.value;
                    if (value)
                        gridResult.push(value);
                }
                var selectedRows = args.selectedRows.getItems();
                var selectedFolders = [];
                selectedRows.forEach(function (folder) {
                    selectedFolders.push(folder.value);
                }, this);
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ClientInFolder"
                });
                esq.addColumn("Id");
                esq.addColumn("Folder");
                esq.addColumn("Client");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Folder", selectedFolders);
                var ClientFilter = this.Terrasoft.createColumnInFilterWithParameters("Client", gridResult);
                folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                ClientFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                filterGroup.add("folderFilter", folderFilter);
                filterGroup.add("clientFilter", ClientFilter);
                esq.filters.add(filterGroup);;

                esq.getEntityCollection(function (result) {
                    if (result.success && result.collection.getItems().length > 0) {
                        var bq = this.Ext.create("Terrasoft.BatchQuery");
                        result.collection.getItems().forEach(function (client) {
                            var item = {
                                ToWhomClients: client.get("Client"),
                                GiftList: this.$MasterRecordId, //ToWhomAccounts //ToWhomClients
                            };
                            bq.add(this.getGiftListClientInsertQuery(item));
                        }, this);
                        if (bq.queries.length) {
                            this.showBodyMask.call(this);
                            bq.execute(this.onGiftListClientInsert, this);
                        }
                    }
                }, this);
                this.getClientFromDynamicFolder(selectedFolders);
            },

            getClientFromDynamicFolder: function (selectedFolders) {
                var dynamicFolder = FDLCConstants.FolderType.Dynamic;
                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ClientFolder"
                });
                esq.addColumn("Id");
                esq.addColumn("FolderType");
                esq.addColumn("SearchData");
                var folderFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", selectedFolders);
                var folderTypeFilter = this.Terrasoft.createColumnFilterWithParameter("FolderType", dynamicFolder);
                folderFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                folderTypeFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;
                esq.filters.add("folderFilter", folderFilter);
                esq.filters.add("typeFolderFilter", folderTypeFilter);
                esq.getEntityCollection(function (result) {
                    var gridResult = [];
                    var gridCollection = this.getGridData().collection.items;
                    for (const item of gridCollection) {
                        let value = item.$ToWhomClients.value;
                        if (value) {
                            gridResult.push(value);
                        }
                    }
                    if (result.success && result.collection.getItems().length > 0) {
                        var esqContact = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                            rootSchemaName: "Client"
                        });
                        esqContact.addColumn("Id");
                        var filterGroup = new this.Terrasoft.createFilterGroup();
                        filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
                        var mainFilterGroup = new this.Terrasoft.createFilterGroup();
                        mainFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                        var counter = 0;
                        result.collection.getItems().forEach(function (folder) {
                            filterGroup.add(counter.toString(), Terrasoft.deserialize(folder.get("SearchData")));
                            counter++;
                        }, this);
                        var ClientFilter = this.Terrasoft.createColumnInFilterWithParameters("Id", gridResult);
                        ClientFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                        mainFilterGroup.add(filterGroup);
                        mainFilterGroup.add("clientFilter", ClientFilter);
                        esqContact.filters.add(mainFilterGroup);
                        esqContact.getEntityCollection(function (result) {
                            if (result.success && result.collection.getItems().length > 0) {
                                var bq = this.Ext.create("Terrasoft.BatchQuery");
                                result.collection.getItems().forEach(function (client) {
                                    var item = {
                                        ToWhomClients: client.get("Id"),
                                        GiftList: this.$MasterRecordId,
                                    };
                                    bq.add(this.getGiftListClientInsertQuery(item));
                                }, this);
                                if (bq.queries.length) {
                                    this.showBodyMask.call(this);
                                    bq.execute(this.onGiftListClientInsert, this);
                                }
                            }
                        }, this);
                    }
                }, this);
            },

            getGiftListClientInsertQuery: function (item) {
                var insert = Ext.create("Terrasoft.InsertQuery", {
                    rootSchemaName: this.entitySchemaName
                });
                insert.setParameterValue("ToWhomClients", item.ToWhomClients, this.Terrasoft.DataValueType.GUID);
                insert.setParameterValue("PlannedDateOfCongratulations", this.sandbox.publish("GetPlannedDateOfCongratulations", null, ["GetPlannedDateOfCongratulations"]), this.Terrasoft.DataValueType.DATE);
                insert.setParameterValue("PlannedDateOfReceipt", this.sandbox.publish("GetPlannedDateOfCongratulations", null, ["GetPlannedDateOfCongratulations"]), this.Terrasoft.DataValueType.DATE);
                insert.setParameterValue("GiftList", item.GiftList, this.Terrasoft.DataValueType.GUID);
                return insert;
            },

            onGiftListClientInsert: function (response) {
                this.hideBodyMask.call(this);
                this.reloadGridData();
                this.sandbox.publish("ReloadGiftsSectionGrid", null, ["ReloadGiftsSectionGrid"]);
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
                            "items": { "bindTo": "addMenuItems" }
                        }
                    },
                    "visible": true,
                    "enabled": true
                }
            },
            {
                "operation": "remove",
                "name": "AddRecordButton"
            },
        ]/**SCHEMA_DIFF*/
	};
});
