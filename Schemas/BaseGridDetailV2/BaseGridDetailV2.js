define("BaseGridDetailV2", ["BaseGridDetailV2Resources", "css!BaseGridDetailV2Css"], function (resources) {
    return {
        attributes: {
            "RowCountLabel": {
                dataValueType: this.Terrasoft.DataValueType.TEXT,
                type: this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                value: ""
            }
        },
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        methods: {
            onGridDataLoaded: function () {
                this.callParent(arguments);

                this.setRowsCountLabel();
            },

            getRowsCount: function () {
                const select = this.getCountESQ();
                this.initCountESQFilters(select);
                select.getEntityCollection(function (result) {
                    if (result.success &&
                        result?.collection?.collection?.items[0]?.values?.Count > 0) {
                        this.set("RowCountLabel", result.collection.collection.items[0].values.Count);
                    }
                }, this);
            },

            setRowsCountLabel: function () {
                this.getRowsCount();
            }
        },
        diff: /**SCHEMA_DIFF*/[
            {
                "operation": "insert",
                "parentName": "Detail",
                "propertyName": "tools",
                "name": "GetEmailsStatisticsButton",
                "values": {
                    "itemType": Terrasoft.ViewItemType.LABEL,
                    "caption": {
                        "bindTo": "RowCountLabel"
                    },
                    "classes": {
                        "labelClass": ["row-count-label"]
                    },
                },
                "index": 4
            }
        ]/**SCHEMA_DIFF*/,
    };
});
