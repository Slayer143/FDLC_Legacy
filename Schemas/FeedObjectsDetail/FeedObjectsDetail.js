define("FeedObjectsDetail", ["LookupMultiAddMixin"], function () {
    return {
        entitySchemaName: "FeedObjects",
        mixins: {
            LookupMultiAddMixin: "Terrasoft.LookupMultiAddMixin"
        },
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
        methods: {
            // @override: 
            init: function () {
                const historyState = this.sandbox.publish("GetHistoryState");
                this.set("MasterRecordId", historyState.hash.recordId);
                this.callParent(arguments);
                this.mixins.LookupMultiAddMixin.init.call(this);
            },

            // @override: 
            getAddRecordButtonVisible: function () {
                return this.getToolsVisible();
            },

            // @override: 
            onCardSaved: function () {
                this.openLookupWithMultiSelect();
            },

            // @override: 
            addRecord: function () {
                this.openLookupWithMultiSelect(true);
            },

            // @override: 
            getMultiSelectLookupConfig: function () {
                return {
                    /* Этому объекту */
                    rootEntitySchemaName: "FeedObjects",
                    /* Запихнуть вот это */
                    rootColumnName: "SocialFeedId",
                    /* Показать */
                    relatedEntitySchemaName: "Feed",
                    /* Принести в */
                    relatedColumnName: "Feed"
                };
            }
        }
    };
});
