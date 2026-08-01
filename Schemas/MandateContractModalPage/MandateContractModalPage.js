 define("MandateContractModalPage", ["MandateContractModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "MandateContract",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Account", "Type", "ParentContract", "Owner"];
				return array;
			}
		},
		diff: [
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
				"name": "ParentContract",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "ParentContract"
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