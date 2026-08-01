 define("OfferModalPage", ["OfferModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "Proposal",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Name", "Type", "MobilePhone", "Email", "Owner"];
				return array;
			}
		},
		diff: [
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
				"name": "Status",
				"values": {
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Status"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "PlannedDate",
				"values": {
					"bindTo": "PlannedDate"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Total",
				"values": {
					"bindTo": "Total"
				}
			},
		]
	};
});

