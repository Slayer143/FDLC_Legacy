define("SocialChannelPageV2", [], function () {
	return {
		entitySchemaName: "SocialChannel",
		messages: {
		},
		attributes: {
		},
		modules: /*SCHEMA_MODULES*/{}/*SCHEMA_MODULES*/,
		details: /*SCHEMA_DETAILS*/{
			"FeedObjectsDetail": {
				"schemaName": "FeedObjectsDetail",
				"entitySchemaName": "FeedObjects",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "SocialFeedId"
				}
			},
		}/*SCHEMA_DETAILS*/,
		businessRules: /*SCHEMA_BUSINESS_RULES*/{}/*SCHEMA_BUSINESS_RULES*/,
		methods: {
		},
		dataModels: /*SCHEMA_DATA_MODELS*/{}/*SCHEMA_DATA_MODELS*/,
		diff: /*SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "FeedObjectsDetail",
				"values": {
					"itemType": 2
				},
				"parentName": "PropertiesTab",
				"propertyName": "items",
				"index": 0
			},
		]/*SCHEMA_DIFF*/
	};
});