 define("ContractModalPage", ["ContractModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "Contract",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Sector", "Client", "InsuranceCompanyLookup", "Owner", "CommissioningType"];
				return array;
			}
		},
		diff: [
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Sector",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Sector"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Client",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Client"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "InsuranceCompanyLookup",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "InsuranceCompanyLookup"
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
				"name": "CommissioningType",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "CommissioningType"
				}
			}
		]
	};
});