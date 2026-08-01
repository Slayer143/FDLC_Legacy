define("ProposalDetail", ["ModalBox"], function (ModalBox) {
	return {
		entitySchemaName: "Proposal",
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        attributes: {
            "AccountId": {
                dataValueType: Terrasoft.DataValueType.GUID
            },
            "ClientId": {
                dataValueType: Terrasoft.DataValueType.GUID
            }
        },
        messages: {
            "GetMasterRecordAccountId": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.PUBLISH
            },
            "GetMasterRecordClientId": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.PUBLISH
            },
            "CallReloadEntity": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.PUBLISH
            },
            "CallReloadGridData": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
            }
        },
        methods: {
            init: function () {
                this.callParent(arguments);

                this.initAddMenuItems();

                this.sandbox.subscribe("CallReloadGridData", function () {
                    this.reloadGridData();
                }, this, ["CallReloadGridData"]);
            },

            initAddMenuItems: function () {
                var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");

                addMenuItems.add("baseAdd", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.BasicAddLogicButtonCaption" },
                        "Click": { "bindTo": "addRecord" },
                        "Tag": "addRecord"
                    }
                }));

                addMenuItems.add("modalAdd", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AddByModalButtonCaption" },
                        "Click": { "bindTo": "addByModal" },
                        "Tag": "addByModal"
                    }
                }));

                this.set("addMenuItems", addMenuItems);
            },

            openProposalOppoLookup: function () {
                var config = {
                    entitySchemaName: this.entitySchemaName,
                    multiSelect: true
                };

                var existsFilter = Terrasoft.createColumnFilterWithParameter("Opportunity", this.get("MasterRecordId"));
                existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                existsFilter.Name = "existsFilter";
                config.filters = existsFilter;

                this.openLookup(config, this.addOppoCallBack, this);
            },

            openProposalOrderLookup: function () {
                var config = {
                    entitySchemaName: this.entitySchemaName,
                    multiSelect: true
                };

                var clientId = this.sandbox.publish("GetMasterRecordClientId", null, ["GetMasterRecordClientId"])?.value;
                this.set("ClientId", clientId);

                var existsFilter = Terrasoft.createColumnFilterWithParameter("Client", clientId);
                existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                existsFilter.Name = "existsFilter";
                config.filters = existsFilter;

                this.openLookup(config, this.addOrderCallBack, this);
            },

            openProposalInvoicesLookup: function () {
                var config = {
                    entitySchemaName: this.entitySchemaName,
                    multiSelect: true
                };

                var clientId = this.sandbox.publish("GetMasterRecordClientId", null, ["GetMasterRecordClientId"])?.value;
                this.set("ClientId", clientId);

                var existsFilter = Terrasoft.createColumnFilterWithParameter("Client", clientId);
                existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                existsFilter.Name = "existsFilter";
                config.filters = existsFilter;

                this.openLookup(config, this.addInvoiceProposalCallBack, this);
            },

            addRecord: function () {
                if (location.hash.indexOf("OpportunitiesPage") != -1)
                    this.openProposalOppoLookup();
                else if (location.hash.indexOf("OrderPage") != -1)
                    this.openProposalOrderLookup();
                else if (location.hash.indexOf("InvoicesPage") != -1)
                    this.openProposalInvoicesLookup();
                else
                    this.callParent(arguments);
            },

            addByModal: function () {
                const { sandbox } = this;
                var config = {
                    heightPixels: 200,
                    widthPixels: 400
                };
                const moduleName = "ProposalCreationModalModule";
                const moduleId = sandbox.id + "_" + moduleName;
                const renderTo = ModalBox.show(config, function () {
                    sandbox.unloadModule(moduleId, renderTo);
                }, this);
                sandbox.loadModule(moduleName, {
                    id: moduleId,
                    renderTo: renderTo,
                    parameters: {
                        opportunityId: this.get("MasterRecordId"),
                    },
                });
            },

            onCardSaved: function () {
                if (location.hash.indexOf("Opportunities1Page") != -1)
                    this.openProposalLookup();
                else if (location.hash.indexOf("OrderPage") != -1)
                    this.openProposalOrderLookup();
                else if (location.hash.indexOf("InvoicesPage") != -1)
                    this.openProposalInvoicesLookup();
                else
                    this.callParent(arguments);
            },

            addOrderCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getProposalClientIdUpdateQuery(item));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onProposalUpdate, this);
                }
            },

            getProposalClientIdUpdateQuery: function (item) {
                var update = Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                update.filters.add("selectedId", update.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Id", item.Id));

                update.setParameterValue("Client", this.get("ClientId"), this.Terrasoft.DataValueType.GUID);

                return update;
            },

            addOppoCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getProposalOpportunityIdUpdateQuery(item));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onProposalUpdate, this);
                }
            },

            getProposalOpportunityIdUpdateQuery: function (item) {
                var update = Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                update.filters.add("selectedId", update.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Id", item.Id));

                update.setParameterValue("Opportunity", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);

                return update;
            },

            addInvoiceProposalCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getProposalClientIdUpdateQuery(item));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onProposalUpdate, this);
                }
            },

            getProposalClientIdUpdateQuery: function (item) {
                var update = Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                update.filters.add("selectedId", update.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Id", item.Id));

                update.setParameterValue("Client", this.get("ClientId"), this.Terrasoft.DataValueType.GUID);

                return update;
            },

            onProposalUpdate: function () {
                this.sandbox.publish("CallReloadEntity", null, ["CallReloadEntity"]);
                this.hideBodyMask.call(this);
            },

            deleteRecords: function () {
                var selectedRows = this.getSelectedItems();
                if (selectedRows.length > 0) {
                    this.set("SelectedRows", selectedRows);
                    this.callParent(arguments);
                }
            },
        },
        diff: /**SCHEMA_DIFF*/[
            {
                "operation": "insert",
                "name": "AddRecordTypedButton",
                "parentName": "Detail",
                "propertyName": "tools",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "controlConfig": {
                        "menu": {
                            "items": { "bindTo": "addMenuItems" }
                        }
                    },
                    "visible": { "bindTo": "getAddRecordButtonVisible" },
                    "enabled": { "bindTo": "getAddRecordButtonEnabled" },
                    "imageConfig": { "bindTo": "Resources.Images.AddButtonImage" },
                    "clickDebounceTimeout": 1000
                },
                "index": 0
            },
            {
                "operation": "remove",
                "name": "AddRecordButton"
            }
        ]/**SCHEMA_DIFF*/
	};
});
