 define("ProposalsTimelineItemView", ["BaseTimelineItemView"], function() {
    Ext.define("Terrasoft.configuration.ProposalsTimelineItemView", {
        alternateClassName: "Terrasoft.ProposalsTimelineItemView",
        extend: "Terrasoft.BaseTimelineItemView",

        getProposalsViewConfig: function () {
            return {
                "name": "ProposalsContainer",
                "itemType": Terrasoft.ViewItemType.CONTAINER,
                "classes": {
                    "wrapClassName": ["timeline-tile-info-container"]
                },
                "items": [
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.AccountCaption", "Account"),
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.StatusCaption", "Status"),
                ]
            };
        },

        getBodyViewConfig: function() {
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items = [
                this.getProposalsViewConfig()
            ];
            return bodyConfig;
        }
    });
});