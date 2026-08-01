define("MandateContractTimelineItemView", ["BaseTimelineItemView"], function() {
    Ext.define("Terrasoft.configuration.MandateContractTimelineItemView", {
        alternateClassName: "Terrasoft.MandateContractTimelineItemView",
        extend: "Terrasoft.BaseTimelineItemView",

        getMandateContractViewConfig: function () {
            return {
                "name": "MandateContractContainer",
                "itemType": Terrasoft.ViewItemType.CONTAINER,
                "classes": {
                    "wrapClassName": ["timeline-tile-info-container"]
                },
                "items": [
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.StatusCaption", "Status"),
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.OwnerCaption", "Owner"),
                ]
            };
        },

        getBodyViewConfig: function() {
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items = [
                this.getMandateContractViewConfig()
            ];
            return bodyConfig;
        }
    });
});