define("ContactProfileSchema", ["ProfileSchemaMixin", "CommunicationOptionsMixin"],
	function() {
		return {
			entitySchemaName: "Contact",
			messages: {},
			mixins: {
				ProfileSchemaMixin: "Terrasoft.ProfileSchemaMixin",
				CommunicationOptionsMixin: "Terrasoft.CommunicationOptionsMixin"
			},
			methods: {},
			diff: /**SCHEMA_DIFF*/[
				{
					"operation": "insert",
					"name": "Address",
					"parentName": "ProfileContentContainer",
					"propertyName": "items",
					"values": {
						"bindTo": "Address",
						"enabled": false,
						"layout": {
							"column": 4,
							"row": 5,
							"colSpan": 20
						}
					}
				}
			]/**SCHEMA_DIFF*/
		};
	}
);
