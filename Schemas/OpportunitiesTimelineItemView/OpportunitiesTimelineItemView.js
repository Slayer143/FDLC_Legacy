define("OpportunitiesTimelineItemView", ["BaseTimelineItemView"], function() {
    Ext.define("Terrasoft.configuration.OpportunitiesTimelineItemView", {
        alternateClassName: "Terrasoft.OpportunitiesTimelineItemView",
        extend: "Terrasoft.BaseTimelineItemView",

        getStatusViewConfig: function() {
            return {
                "name": "Status",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Status"
                },
                "visible": {
                    "bindTo": "Status",
                    "bindConfig": {
                        "converter": "checkIsNotEmpty"
                    }
                },
                "classes": {
                    "labelClass": ["timeline-text-light"]
                }
            };
        },
		
		getOwnerViewConfig: function() {
            return {
                "name": "Owner",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Owner"
                },
                "visible": {
                    "bindTo": "Owner",
                    "bindConfig": {
                        "converter": "checkIsNotEmpty"
                    }
                },
                "classes": {
                    "labelClass": ["timeline-item-subject-label"]
                }
            };
        },
		
        getBodyViewConfig: function() {
            /* Получение стандартных настроек.*/
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items.unshift(this.getStatusViewConfig());
            bodyConfig.items.unshift(this.getOwnerViewConfig());
            return bodyConfig;
        }
    });
});