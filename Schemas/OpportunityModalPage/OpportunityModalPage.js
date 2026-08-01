 define("OpportunityModalPage", ["OpportunityModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "Opportunities",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Title", "Owner", "NewCustomer", "Category", "SalesChannel"];
				return array;
			}
		},
		diff: [
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Title",
				"values": {
					"bindTo": "Title"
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
				"name": "NewCustomer",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "NewCustomer"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Category",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Category"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "SalesChannel",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "SalesChannel"
				}
			}
		]
	};
});