define("ClaimsTimelineItemView", ["BaseTimelineItemView"], function() {
    Ext.define("Terrasoft.configuration.ClaimsTimelineItemView", {
        alternateClassName: "Terrasoft.ClaimsTimelineItemView",
        extend: "Terrasoft.BaseTimelineItemView",

        getClaimsViewConfig: function () {
            return {
                "name": "ClaimsContainer",
                "itemType": Terrasoft.ViewItemType.CONTAINER,
                "classes": {
                    "wrapClassName": ["timeline-tile-info-container"]
                },
                "items": [
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.AccountCaption", "Account"),
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.StatusCaption", "Status")
                ]
            };
        },

        getBodyViewConfig: function() {
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items = [
                this.getClaimsViewConfig()
            ];
            return bodyConfig;
        }
    });
});