define("CarouselPage", [], function() {
	return {
		entitySchemaName: "Carousel",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"LeadsDetaile25e5d95": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Post",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Tab6cd0ebe2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6cd0ebe2TabLabelTabCaption"
					},
					"items": [],
					"order": 1
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadsDetaile25e5d95",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6cd0ebe2TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 8
				}
			},
			{
				"operation": "remove",
				"name": "Tab8e429273TabLabel"
			},
			{
				"operation": "remove",
				"name": "LeadsDetailceee714c"
			}
		]/**SCHEMA_DIFF*/
	};
});
