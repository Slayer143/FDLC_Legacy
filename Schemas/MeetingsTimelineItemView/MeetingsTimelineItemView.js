 define("MeetingsTimelineItemView", ["BaseTimelineItemView"], function() {
	Ext.define("Terrasoft.configuration.MeetingsTimelineItemView", {
		alternateClassName: "Terrasoft.MeetingsTimelineItemView",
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
		
		getTypeViewConfig: function() {
            return {
                "name": "Type",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Type"
                },
                "visible": {
                    "bindTo": "Type",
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
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items.unshift(this.getStatusViewConfig());
            bodyConfig.items.unshift(this.getTypeViewConfig());
            return bodyConfig;
        }
	});
});