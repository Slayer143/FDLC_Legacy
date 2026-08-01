define("MeetingModalPage", ["MeetingModalPageResources", "FDLCConstants", "ModalBox", "sandbox", "BaseModalBoxMiniPage"],
	function (resources, FDLCConstants, ModalBox, Sandbox) {
	return {
		entitySchemaName: "Meetings",
		attributes: {
			"Owner": {
				"dataValueType": Terrasoft.DataValueType.ENUM,
			},
			"Type": {
				"dataValueType": Terrasoft.DataValueType.ENUM,
			},
			"Subtype": {
				"dataValueType": Terrasoft.DataValueType.ENUM,
			},
			"DateStartPlan": {
				"value": new Date
			},
		},
		messages: {
		},
		methods: {
			getInsertColumns: function () {
				let array = [
					"Name",
					"Owner",
					"Type",
					"Subtype",
					"DateStartPlan",
					"EndPlanned"
				];
				return array;
			},

			// @override
			init: function (callback, scope) {
				this.callParent(arguments);
				if (callback) {
					callback.call(scope || this);
				}
			},
		},
		diff: [
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Name",
				"values": {
					"bindTo": "Name"
				},
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Owner",
				"values": {
					"bindTo": "Owner"
				},
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Type",
				"values": {
					"bindTo": "Type"
				},
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "Subtype",
				"values": {
					"bindTo": "Subtype"
				},
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "DateStartPlan",
				"values": {
					"bindTo": "DateStartPlan"
				},
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "EndPlanned",
				"values": {
					"bindTo": "EndPlanned"
				},
			},
			{
				"operation": "remove",
				"name": "DueTommorow"
			},
			{
				"operation": "remove",
				"name": "DueToday"
			},
			{
				"operation": "remove",
				"name": "CurrentOwner"
			},
			{
				"operation": "remove",
				"name": "OpenCurrentEntityPage"
            }
		]
	};
});