define("ContractDetailV1", ["ContractDetailV1Resources"], function(resources) {
	return {
		entitySchemaName: "Contract",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        attributes: {
            "ClientId": {
                dataValueType: Terrasoft.DataValueType.GUID
            }
        },
        messages: {
            "GetMasterRecordClientId": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.PUBLISH
            },
            "CallReloadEntity": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.PUBLISH
            }
        },
        methods: {
            openContractsLookup: function () {
                var config = {
                    entitySchemaName: this.entitySchemaName,
                    multiSelect: true
                };

                var clientId = this.sandbox.publish("GetMasterRecordClientId", null, ["GetMasterRecordClientId"])?.value;

                if (!clientId) {
                    Terrasoft.showErrorMessage(resources.localizableStrings.ClientIdIsNotProvidedMessage);
                    return;
                }

                this.set("ClientId", clientId);

                var existsFilter = Terrasoft.createColumnFilterWithParameter("Client", clientId);
                existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                existsFilter.Name = "existsFilter";
                config.filters = existsFilter;

                this.openLookup(config, this.addContractsLookupCallBack, this);
            },

            addRecord: function () {
                if (location.hash.indexOf("ProposalPage") != -1)
                    this.openContractsLookup();
                else if (location.hash.indexOf("OpportunitiesPage") != -1)
                    this.openContractsLookup();
                else
                    this.callParent(arguments);
            },

            onCardSaved: function () {
                if (location.hash.indexOf("ProposalPage") != -1)
                    this.openContractsLookup();
                else if (location.hash.indexOf("OpportunitiesPage") != -1)
                    this.openContractsLookup();
                else
                    this.callParent(arguments);
            },

            addContractsLookupCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getContractsClientIdUpdateQuery(item));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onContractsUpdate, this);
                }
            },

            getContractsClientIdUpdateQuery: function (item) {
                var update = Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                update.filters.add("selectedId", update.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Id", item.Id));

                update.setParameterValue("Client", this.get("ClientId"), this.Terrasoft.DataValueType.GUID);

                return update;
            },

            onContractsUpdate: function () {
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
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
