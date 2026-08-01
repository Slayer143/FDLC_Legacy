define("ContractTimelineItemView", ["BaseTimelineItemView"], function() {
	Ext.define("Terrasoft.configuration.ContractTimelineItemView", {
		alternateClassName: "Terrasoft.ContractTimelineItemView",
		extend: "Terrasoft.BaseTimelineItemView",

		getAgencyViewConfig: function() {
            return {
                "name": "Agency",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Agency"
                },
                "visible": {
                    "bindTo": "Agency",
                    "bindConfig": {
                        "converter": "checkIsNotEmpty"
                    }
                },
                "classes": {
                    "labelClass": ["timeline-text-light"]
                }
            };
        },

        getNetworkTextViewConfig: function() {
            return {
                "name": "NetworkText",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "NetworkText"
                },
                "visible": {
                    "bindTo": "NetworkText",
                    "bindConfig": {
                        "converter": "checkIsNotEmpty"
                    }
                },
                "classes": {
                    "labelClass": ["timeline-item-subject-label"]
                }
            };
        },
		
		getSectorViewConfig: function() {
            return {
                "name": "Sector",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Sector"
                },
                "visible": {
                    "bindTo": "Sector",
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
            bodyConfig.items.unshift(this.getAgencyViewConfig());
            bodyConfig.items.unshift(this.getNetworkTextViewConfig());
			bodyConfig.items.unshift(this.getSectorViewConfig());
            return bodyConfig;
        }
	});
});