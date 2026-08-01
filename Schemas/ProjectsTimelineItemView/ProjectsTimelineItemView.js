 define("ProjectsTimelineItemView", ["BaseTimelineItemView"], function() {
	Ext.define("Terrasoft.configuration.ProjectsTimelineItemView", {
		alternateClassName: "Terrasoft.ProjectsTimelineItemView",
		extend: "Terrasoft.BaseTimelineItemView",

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
                    "labelClass": ["timeline-item-subject-label"]
                }
            };
        },
		
        getBodyViewConfig: function() {
            /* Получение стандартных настроек.*/
            var bodyConfig = this.callParent(arguments);
            bodyConfig.items.unshift(this.getTypeViewConfig());
			bodyConfig.items.unshift(this.getStatusViewConfig());
            return bodyConfig;
        }
	});
});