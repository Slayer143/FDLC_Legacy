 define("EventsModalPage", ["EventsModalPageResources", "BaseModalBoxMiniPage"],
	function (resources) {
	return {
		entitySchemaName: "Events",
		attributes: {},
		messages: {},
		methods: {
			getInsertColumns: function () {
				let array = ["Name", "Type", "Status", "StartDate", "EndDate", "Owner"];
				return array;
			},
			// @override
            init: function () {
				this.callParent(arguments);
				if (this.get("UpdateGrid")) 
					this._subscribeEvents();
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
				"name": "StartDate",
				"values": {
					"bindTo": "StartDate"
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "EndDate",
				"values": {
					"bindTo": "EndDate"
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