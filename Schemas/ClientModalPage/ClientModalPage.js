 define("ClientModalPage", ["ClientModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "Client",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Name", "ClientType", "Contact", "Account", "Owner"];
				return array;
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
				"name": "ClientType",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "ClientType"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Contact",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Contact"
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
				"name": "Owner",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Owner"
				}
			}
		]
	};
});

