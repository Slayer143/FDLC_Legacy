define("AccountInCompanyBasketDetail", ["FDLCConstants"], function(constants) {
	return {
		entitySchemaName: "AccountInCompanyBasket",
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        messages: {
            "CallReloadEntity": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            },
        },
        methods: {
            init: function () {
                this.callParent(arguments);

                this.initAddMenuItems();
            },

            initAddMenuItems: function () {
                var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");

                addMenuItems.add("basicAddLogic", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.BasicAddLogicButtonCaption" },
                        "Click": { "bindTo": "addRecord" },
                        "Tag": "addRecord"
                    }
                }));

                addMenuItems.add("addFromAccounts", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AddFromAccountsButtonCaption" },
                        "Click": { "bindTo": "addFromAccounts" },
                        "Tag": "addFromAccounts"
                    }
                }));

                addMenuItems.add("addFromGroupOfAccounts", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AddFromGroupOfAccountsButtonCaption" },
                        "Click": { "bindTo": "addFromGroupOfAccounts" },
                        "Tag": "addFromGroupOfAccounts"
                    }
                }));
                this.set("addMenuItems", addMenuItems);
            },

            addRecord: function () {
                this.callParent(arguments);
            },

            addFromAccounts: function () {
                this.openAccountsLookup();
            },

            openAccountsLookup: function () {
                var config = {
                    entitySchemaName: "Account",
                    multiSelect: true
                };

                if (this.getGridData()?.collection?.items?.length) {
                    var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id",
                        this.getGridData().collection.items.map(item => item.values.Account?.value));
                    existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                    existsFilter.Name = "existsFilter";

                    config.filters = existsFilter;
                }

                this.openLookup(config, this.addCallBack, this);
            },

            addCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getAccountInCompanyBasketInsertQuery(item.Id));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onAccountInCompanyBasketInsert, this);
                }
            },

            addFromGroupOfAccounts: function () {
                var config = {
                    entitySchemaName: "AccountFolder",
                    multiSelect: true
                };

                this.openLookup(config, this.addGroupAccountCallBack, this);
            },

            addGroupAccountCallBack: function (args) {
                args.selectedRows.getItems().forEach(function (folder) {
                    this.findAccountsInFolder(folder.value);
                }, this);
            },

            findAccountsInFolder: function (folderId) {
                var accountFolderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "AccountFolder"
                });

                accountFolderESQ.addColumn("FolderType");
                accountFolderESQ.addColumn("SearchData");

                accountFolderESQ.getEntity(folderId, function (accountFolderESQResult) {
                    if (accountFolderESQResult.success) {
                        var bq = this.Ext.create("Terrasoft.BatchQuery");
                        var existingAccountsIds = this.getGridData().collection.items.map(x => x.$Id);

                        if (accountFolderESQResult?.entity?.values?.FolderType?.value != constants.FolderType.Dynamic) {
                            var accountInFolderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                rootSchemaName: "AccountInFolder"
                            });

                            accountInFolderESQ.addColumn("Account");

                            accountInFolderESQ.filters.add(
                                "folderIdFilter",
                                accountInFolderESQ.createColumnFilterWithParameter(
                                    this.Terrasoft.ComparisonType.EQUAL, "Folder", folderId));

                            accountInFolderESQ.getEntityCollection(function (accountInFolderESQResult) {
                                if (accountInFolderESQResult.success && accountInFolderESQResult?.collection?.collection?.items?.length > 0) {
                                    Terrasoft.each(accountInFolderESQResult?.collection?.collection?.items, function (item) {
                                        if (existingAccountsIds.indexOf(item?.values?.Id) == -1) {
                                            bq.add(this.getAccountInCompanyBasketInsertQuery(item.values.Id))
                                        }
                                    }, this);

                                    if (bq.queries.length) {
                                        this.showBodyMask.call(this);
                                        bq.execute(this.onAccountInCompanyBasketInsert, this);
                                    }
                                }
                            }, this);
                        }
                        else {
                            var accountESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                rootSchemaName: "Account"
                            });

                            var filterGroup = new this.Terrasoft.createFilterGroup();
                            filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                            filterGroup.add("dynamicFolderDeserializedFilters", Terrasoft.deserialize(accountFolderESQResult?.entity?.values?.SearchData));

                            accountESQ.filters.add("dynamicFolderFilters", filterGroup);

                            accountESQ.getEntityCollection(function (accountESQResult) {
                                if (accountESQResult.success && accountESQResult?.collection?.collection?.items?.length > 0) {
                                    Terrasoft.each(accountESQResult?.collection?.collection?.items, function (item) {
                                        if (existingAccountsIds.indexOf(item?.values?.Id) == -1) {
                                            bq.add(this.getAccountInCompanyBasketInsertQuery(item.values.Id))
                                        }
                                    }, this);

                                    if (bq.queries.length) {
                                        this.showBodyMask.call(this);
                                        bq.execute(this.onAccountInCompanyBasketInsert, this);
                                    }
                                }
                            }, this);
                        }
                    }
                }, this);
            },

            getAccountInCompanyBasketInsertQuery: function (accountId) {
                var insert = Ext.create("Terrasoft.InsertQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                insert.setParameterValue("CompaniesBasket", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);
                insert.setParameterValue("Account", accountId, this.Terrasoft.DataValueType.GUID);

                return insert;
            },

            onAccountInCompanyBasketInsert: function () {
                this.hideBodyMask.call(this);
                this.reloadGridData();
            },

            getAddRecordButtonVisible: function () {
                return false;
            }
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
		]/**SCHEMA_DIFF*/
	};
});
