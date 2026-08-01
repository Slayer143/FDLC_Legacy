 define("ContactsTimelineItemView", ["BaseTimelineItemView"], function() {
    Ext.define("Terrasoft.configuration.ContactsTimelineItemView", {
        alternateClassName: "Terrasoft.ContactsTimelineItemView",
        extend: "Terrasoft.BaseTimelineItemView",

        getNameViewConfig: function() {
            return {
                "name": "Name",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Name"
                },
                "visible": {
                    "bindTo": "Name",
                    "bindConfig": {
                        "converter": "checkIsNotEmpty"
                    }
                },
                "classes": {
                    "labelClass": ["timeline-text-light"]
                }
            };
        },
		
		getEmailViewConfig: function() {
            return {
                "name": "Email",
                "itemType": Terrasoft.ViewItemType.LABEL,
                "caption": {
                    "bindTo": "Email"
                },
                "visible": {
                    "bindTo": "Email",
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
            bodyConfig.items.unshift(this.getNameViewConfig());
            bodyConfig.items.unshift(this.getEmailViewConfig());
            return bodyConfig;
        }
    });
});