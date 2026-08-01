define("OrderProductsDetail", [], function() {
	return {
		entitySchemaName: "Products",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        attributes: {
            "AccountId": {
                dataValueType: Terrasoft.DataValueType.GUID
            }
        },
        messages: {
            "GetMasterRecordAccountId": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.PUBLISH
            }
        },
        methods: {
            openProductLookup: function () {
                var config = {
                    entitySchemaName: this.entitySchemaName,
                    multiSelect: true
                };

                var accountId = this.sandbox.publish("GetMasterRecordAccountId", null, ["GetMasterRecordAccountId"])?.value;
                this.set("AccountId", accountId);

                var existsFilter = Terrasoft.createColumnFilterWithParameter("ToWhomAccounts", accountId);
                existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                existsFilter.Name = "existsFilter";
                config.filters = existsFilter;

                this.openLookup(config, this.addProductsLookupCallBack, this);
            },

            addRecord: function () {
                if (location.hash.indexOf("Order1Page") != -1)
                    this.openProductLookup();
                else
                    this.callParent(arguments);
            },

            onCardSaved: function () {
                if (location.hash.indexOf("Order1Page") != -1)
                    this.openProductLookup();
                else
                    this.callParent(arguments);
            },

            addProductsLookupCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getProductAccountIdUpdateQuery(item));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onProductUpdate, this);
                }
            },

            getProductAccountIdUpdateQuery: function (item) {
                var update = Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                update.filters.add("selectedId", update.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Id", item.Id));

                update.setParameterValue("ToWhomAccounts", this.get("AccountId"), this.Terrasoft.DataValueType.GUID);

                return update;
            },

            onProductUpdate: function () {
                this.updateDetail("OrderProductsDetail");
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