define("ClientGiftsDetail", [], function() {
	return {
		entitySchemaName: "ClientGifts",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
            setFiltersAndReload: function (filterGroup) {
                this.set("DetailFilters", filterGroup);
                this.updateDetail({ "reloadAll": true });
            },

            getGridDataColumns: function () {
                return {
                    "Opportunity": { path: "Opportunity" }
                };
            },

            openClientGiftsLookup: function () {
                var config = {
                    entitySchemaName: this.entitySchemaName,
                    multiSelect: true
                };

                var existsFilter = Terrasoft.createColumnFilterWithParameter("Opportunity", this.get("MasterRecordId"));
                existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                existsFilter.Name = "existsFilter";
                config.filters = existsFilter;

                this.openLookup(config, this.addCallBack, this);
            },

            addRecord: function () {
                if (location.hash.indexOf("Opportunities1Page") != -1)
                    this.openClientGiftsLookup();
                else
                    this.callParent(arguments);
            },

            onCardSaved: function () {
                if (location.hash.indexOf("Opportunities1Page") != -1)
                    this.openClientGiftsLookup();
                else
                    this.callParent(arguments);
            },

            addCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    bq.add(this.getClientGiftsOpportunityIdUpdateQuery(item));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onClientGiftsOpportunityIdUpdate, this);
                }
            },

            getClientGiftsOpportunityIdUpdateQuery: function (item) {
                var update = Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                update.filters.add("selectedId", update.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Id", item.Id));

                update.setParameterValue("Opportunity", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);

                return update;
            },

            onClientGiftsOpportunityIdUpdate: function (response) {
                this.updateDetail("ClientGiftsDetail");
                this.hideBodyMask.call(this);
            },

            deleteRecords: function () {
                var selectedRows = this.getSelectedItems();
                if (selectedRows.length > 0) {
                    this.set("SelectedRows", selectedRows);
                    this.callParent(arguments);
                }
            },
		}
	};
});
