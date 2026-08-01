define("AccountModalPage", ["AccountModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "Account",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Name", "Type", "PrimaryContact", "Ownership", "Owner", "Industry", "Web"];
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
				"name": "PrimaryContact",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "PrimaryContact"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Ownership",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Ownership"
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
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Industry",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Industry"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Web",
				"values": {
					"bindTo": "Web"
				}
			}
		]
	};
});