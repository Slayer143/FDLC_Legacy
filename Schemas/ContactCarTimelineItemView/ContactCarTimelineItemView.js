define("ContactCarTimelineItemView", ["BaseTimelineItemView"], function() {
    Ext.define("Terrasoft.configuration.ContactCarTimelineItemView", {
        alternateClassName: "Terrasoft.ContactCarTimelineItemView",
        extend: "Terrasoft.BaseTimelineItemView",

        getContactCarViewConfig: function () {
            return {
                "name": "ContactCarContainer",
                "itemType": Terrasoft.ViewItemType.CONTAINER,
                "classes": {
                    "wrapClassName": ["timeline-tile-info-container"]
                },
                "items": [
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.ModelCaption", "Model"),
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.BrandCaption", "Brand"),
                    this.getTextWithLabelContainerViewConfig("Resources.Strings.CarBodyCaption", "CarBody")
                ]
            };
        },

        getBodyViewConfig: function() {
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items = [
                this.getContactCarViewConfig()
            ];
            return bodyConfig;
        }
    });
});