define("ContactModalPage", ["ContactModalPageResources", "BaseModalBoxMiniPage", "css!Style"],
	function (resources) {
	return {
		entitySchemaName: "Contact",
		attributes: {},
		messages: {},
		methods: {
			// @override
            init: function () {
				this.callParent(arguments);
				this.showSocialNetwork();
				this.fillingMini();
			},

			// @override
			getInsertColumns: function () {
				let array = ["Name", "Type", "Account", "JobTitle", "Department", "MobilePhone", "Email", "Owner", "Facebook", "Instagram"];
				return array;
			},

			fillingMini: function () {
				var dataFromContactModule = this.get("DataFromContactModal") ? this.get("DataFromContactModal") : null;
				if (dataFromContactModule) {
					for (var i = 0; i < dataFromContactModule.length; i += 2) {
						let columnName = dataFromContactModule[i];
						let columnValue = dataFromContactModule[i + 1];
						if (this.get(columnName)?.value) {
							this.loadLookupDisplayValue(columnName, columnValue.value);
						} else {
							this.set(columnName, columnValue);
                        }
                    }
				}
            }
		},
		diff: [
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Name",
				"values": {
					"bindTo": "Name"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Type",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Type"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Account",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Account"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "JobTitle",
				"values": {
					"bindTo": "JobTitle"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Department",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Department"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "MobilePhone",
				"values": {
					"bindTo": "MobilePhone"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Email",
				"values": {
					"bindTo": "Email"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Owner",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Owner"
				}
			}
		]
	};
});