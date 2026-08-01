define("ContactinCallListDetail", ["ConfigurationEnums", "FDLCConstants", "ServiceHelper"],
    function (ConfigurationEnums, FDLCConstants, ServiceHelper) {
        return {
            entitySchemaName: "ContactinCallList",
            details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
            attributes: {
                "isSavedContact": {
                    "dataValueType": this.Terrasoft.DataValueType.BOOLEAN,
                    "type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                    "value": false
                },
                "IsCreateOpportunityButtonEnabled": {
                    "dataValueType": this.Terrasoft.DataValueType.BOOLEAN,
                    "type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                    "value": false
                },
                "IsCreateOpportunityButtonVisible": {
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
                onCreateOpportunityButtonClick: function () {
                    var config;
                    if (!this.get("MultiSelect")) {
                        config = {
                            serviceName: "OpportunitiesCreatorService",
                            methodName: "CreateOpportunityForContactInCallList",
                            data: {
                                contactInCallListId: this.get("ActiveRow")
                            },
                            callback: function (response) {
                                if (response.CreateOpportunityForContactInCallListResult.IsSuccess) {
                                    Terrasoft.showInformation(response.CreateOpportunityForContactInCallListResult.Response)
                                    this.reloadGridData();
                                }
                                else {
                                    Terrasoft.showErrorMessage(response.CreateOpportunityForContactInCallListResult.Response);
                                }
                            },
                            scope: this
                        }
                    }
                    else {
                        config = {
                            serviceName: "OpportunitiesCreatorService",
                            methodName: "CreateOpportunityForContactsInCallList",
                            data: {
                                contactInCallListIds: this.getSelectedItems()
                            },
                            callback: function (response) {
                                if (response.CreateOpportunityForContactsInCallListResult.IsSuccess) {
                                    Terrasoft.showInformation(response.CreateOpportunityForContactsInCallListResult.Response)
                                    this.reloadGridData();
                                }
                                else {
                                    Terrasoft.showErrorMessage(response.CreateOpportunityForContactsInCallListResult.Response);
                                }
                            },
                            scope: this
                        }
                    }

                    ServiceHelper.callService(config);
                },

                rowSelected: function (primaryColumnValue) {
                    this.callParent(arguments);

                    this.set("IsCreateOpportunityButtonEnabled", true);
                },

                init: function () {
                    this.callParent(arguments);

                    this.set(
                        "IsCreateOpportunityButtonVisible",
                        this.sandbox.id.indexOf("_CallListPage_") != -1 ||
                        this.sandbox.id.indexOf("_CallListSection_") != -1);

                    this.initAddMenuItems();

                    this.sandbox.subscribe("SaveNewContact", this.addNewContactCallBack, this, ["SaveNewContact"]);
                    this.sandbox.subscribe("UpdateContact", this.onUpdateContact, this, ["UpdateContact"]);
                },

                onUpdateContact: function () {
                    this.reloadGridData();
                },

                initAddMenuItems: function () {
                    var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");
                    addMenuItems.add("addContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                        values: {
                            "Caption": { "bindTo": "Resources.Strings.AddContactButtonCaption" },
                            "Click": { "bindTo": "addContact" },
                            "Tag": "addContact"
                        }
                    }));
                    addMenuItems.add("addNewContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                        values: {
                            "Caption": { "bindTo": "Resources.Strings.AddNewContactButtonCaption" },
                            "Click": { "bindTo": "addNewContact" },
                            "Tag": "addNewContact"
                        }
                    }));
                    addMenuItems.add("addGroupOfContactItem", this.Ext.create("Terrasoft.BaseViewModel", {
                        values: {
                            "Caption": { "bindTo": "Resources.Strings.AddGroupOfContactButtonCaption" },
                            "Click": { "bindTo": "addGroupOfContact" },
                            "Tag": "addGroupOfContact"
                        }
                    }));
                    this.set("addMenuItems", addMenuItems);
                },

                addContact: function () {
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
                    esq.addColumn("Contact");
                    esq.filters.add("filterOrder", this.Terrasoft.createColumnFilterWithParameter(
                        this.Terrasoft.ComparisonType.EQUAL, "CallList", this.$MasterRecordId));
                    esq.getEntityCollection(function (result) {
                        var existsContactCollection = [];
                        if (result.success) {
                            result.collection.each(function (item) {
                                existsContactCollection.push(item.get("Contact"));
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

                addContactCallBack: function (args) {
                    var bq = this.Ext.create("Terrasoft.BatchQuery");
                    var selectedRows = args.selectedRows.getItems();
                    selectedRows.forEach(function (contactId) {
                        var item = {
                            Contact: contactId.value,
                            CallList: this.$MasterRecordId
                        };
                        bq.add(this.getAudienceContactInsertQuery(item));
                    }, this);
                    if (bq.queries.length) {
                        this.showBodyMask.call(this);
                        bq.execute(this.onAudienceContactInsert, this);
                    }
                },

                addNewContact: function () {
                    var recordId = this.get("MasterRecordId");
                    this.openCardInChain({
                        schemaName: "ContactPageV2",
                        operation: ConfigurationEnums.CardStateV2.ADD,
                        moduleId: this.sandbox.id + "_ContactPageV2",
                        renderTo: "centerPanel",
                        "defaultValues": [
                            {
                                name: ["CallList"],
                                value: [recordId]
                            }]
                    });
                },

                addNewContactCallBack: function (id) {
                    if (this.$isSavedContact == false) {
                        this.set("isSavedContact", true);
                        var bq = this.Ext.create("Terrasoft.BatchQuery");
                        var item = {
                            Contact: id,
                            CallList: this.$MasterRecordId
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

                onAudienceContactInsert: function (response) {
                    this.hideBodyMask.call(this);
                    this.reloadGridData();
                },

                addGroupOfContact: function () {
                    var config = {
                        entitySchemaName: "ContactFolder",
                        multiSelect: true
                    };

                    this.openLookup(config, this.addGroupContactCallBack, this);
                },

                addGroupContactCallBack: function (args) {
                    args.selectedRows.getItems().forEach(function (folder) {
                        this.findContactsInFolder(folder.value);
                    }, this);
                },

                findContactsInFolder: function (folderId) {
                    var contactFolderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                        rootSchemaName: "ContactFolder"
                    });

                    contactFolderESQ.addColumn("FolderType");
                    contactFolderESQ.addColumn("SearchData");

                    contactFolderESQ.getEntity(folderId, function (contactFolderESQResult) {
                        if (contactFolderESQResult.success) {
                            var bq = this.Ext.create("Terrasoft.BatchQuery");
                            var existingContactsIds = this.getGridData().collection.items.map(x => x.$Contact.value);

                            if (contactFolderESQResult?.entity?.values?.FolderType?.value != FDLCConstants.FolderType.Dynamic) {
                                var contactInFolderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                    rootSchemaName: "ContactInFolder"
                                });

                                contactInFolderESQ.addColumn("Contact");

                                contactInFolderESQ.filters.add(
                                    "folderIdFilter",
                                    contactInFolderESQ.createColumnFilterWithParameter(
                                        this.Terrasoft.ComparisonType.EQUAL, "Folder", folderId));

                                contactInFolderESQ.getEntityCollection(function (contactInFolderESQResult) {
                                    if (contactInFolderESQResult.success && contactInFolderESQResult?.collection?.collection?.items?.length > 0) {
                                        Terrasoft.each(contactInFolderESQResult?.collection?.collection?.items, function (item) {
                                            if (existingContactsIds.indexOf(item?.values?.Contact?.value) == -1) {
                                                bq.add(this.getContactsInsertQuery(item.values.Contact.value))
                                            }
                                        }, this);

                                        if (bq.queries.length) {
                                            this.showBodyMask.call(this);
                                            bq.execute(this.onContactsInsert, this);
                                        }
                                    }
                                }, this);
                            }
                            else {
                                var contactESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                    rootSchemaName: "Contact"
                                });

                                var filterGroup = new this.Terrasoft.createFilterGroup();
                                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                                filterGroup.add("dynamicFolderDeserializedFilters", Terrasoft.deserialize(contactFolderESQResult?.entity?.values?.SearchData));

                                contactESQ.filters.add("dynamicFolderFilters", filterGroup);

                                contactESQ.getEntityCollection(function (contactESQResult) {
                                    if (contactESQResult.success && contactESQResult?.collection?.collection?.items?.length > 0) {
                                        Terrasoft.each(contactESQResult?.collection?.collection?.items, function (item) {
                                            if (existingContactsIds.indexOf(item?.values?.Id) == -1) {
                                                bq.add(this.getContactsInsertQuery(item.values.Id))
                                            }
                                        }, this);

                                        if (bq.queries.length) {
                                            this.showBodyMask.call(this);
                                            bq.execute(this.onContactsInsert, this);
                                        }
                                    }
                                }, this);
                            }
                        }
                    }, this);
                },

                getContactsInsertQuery: function (contactId) {
                    var insert = Ext.create("Terrasoft.InsertQuery", {
                        rootSchemaName: this.entitySchemaName
                    });

                    insert.setParameterValue("CallList", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);
                    insert.setParameterValue("Contact", contactId, this.Terrasoft.DataValueType.GUID);

                    return insert;
                },

                onContactsInsert: function (result) {
                    this.hideBodyMask.call(this);
                    this.reloadGridData();
                },

                getAudienceContactInsertQuery: function (item) {
                    var insert = Ext.create("Terrasoft.InsertQuery", {
                        rootSchemaName: this.entitySchemaName
                    });
                    insert.setParameterValue("Contact", item.Contact, this.Terrasoft.DataValueType.GUID);
                    insert.setParameterValue("CallList", item.CallList, this.Terrasoft.DataValueType.GUID);
                    if (item.Folder && item.Folder != "") {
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

                getAddRecordButtonVisible: function () {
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
                                "items": { "bindTo": "addMenuItems" }
                            }
                        },
                        "visible": true,
                        "enabled": true
                    }
                },
                {
                    "operation": "insert",
                    "name": "CreateOpportunityButton",
                    "parentName": "Detail",
                    "propertyName": "tools",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "caption": {
                            "bindTo": "Resources.Strings.CreateOpportunityButtonCaption"
                        },
                        "click": {
                            "bindTo": "onCreateOpportunityButtonClick"
                        },
                        "visible": {
                            "bindTo": "IsCreateOpportunityButtonVisible"
                        },
                        "enabled": {
                            "bindTo": "IsCreateOpportunityButtonEnabled"
                        }
                    },
                    "index": 3
                },
            ]/**SCHEMA_DIFF*/
        };
    });
