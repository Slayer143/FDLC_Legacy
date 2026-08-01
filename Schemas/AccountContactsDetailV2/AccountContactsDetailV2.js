define("AccountContactsDetailV2", [],
    function () {
        return {
            entitySchemaName: "Contact",
            methods: {
                addRecord: function () {
                    var filterGroup = Ext.create("Terrasoft.FilterGroup");

                    var existsFilter = Terrasoft.createColumnFilterWithParameter("Account", this.get("MasterRecordId"));
                    existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                    existsFilter.Name = "ExistsFilter";
                    filterGroup.add("ExistsFilter", existsFilter);

                    var config = {
                        entitySchemaName: this.entitySchemaName,
                        multiSelect: true,
                        filters: filterGroup
                    };

                    this.openLookup(config, this.openLookupCallBack, this);
                },

                openLookupCallBack: function (args) {
                    const selectedRows = args.selectedRows.getItems();
                    if (selectedRows.length == 0) {
                        return
                    }

                    const contactIdCollection = selectedRows.map(x => x.value);
                    const accountId = this.get("MasterRecordId");
                    const updater = Ext.create("Terrasoft.UpdateQuery", {
                        rootSchemaName: this.entitySchemaName
                    });
                    updater.filters.addItem(this.Terrasoft.createColumnInFilterWithParameters(
                        "Id",
                        contactIdCollection,
                        this.Terrasoft.ComparisonType.EQUAL,
                    ));
                    updater.setParameterValue(
                        "Account",
                        accountId,
                        this.Terrasoft.DataValueType.GUID
                    );
                    updater.execute(this.reloadGridData, this);
                },
            },
            diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
        };
    }
);
