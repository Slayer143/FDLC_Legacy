 define("ClientGiftsTimelineItemView", ["BaseTimelineItemView"], function() {
	Ext.define("Terrasoft.configuration.ClientGiftsTimelineItemView", {
		alternateClassName: "Terrasoft.ClientGiftsTimelineItemView",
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
		
		getGiftStatusViewConfig: function() {
            return {
                "name": "GiftStatus",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "GiftStatus"
                },
                "visible": {
                    "bindTo": "GiftStatus",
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
            bodyConfig.items.unshift(this.getGiftStatusViewConfig());
            return bodyConfig;
        }
	});
});