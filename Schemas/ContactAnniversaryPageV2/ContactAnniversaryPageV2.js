define("ContactAnniversaryPageV2", [], function() {
	return {
		entitySchemaName: "ContactAnniversary",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);
				this.on("change:Day", this.fillingDate, this);
				this.on("change:Month", this.fillingDate, this);
				this.on("change:Year", this.fillingDate, this);
			},

			fillingDate: function () {
				var day = this.get("Day") ? this.get("Day")?.displayValue : null;
				var month = this.get("Month") ? this.get("Month")?.displayValue : null;
				var year = this.get("Year") ? this.get("Year") : null;
				if (day && month && year) {
					let date = new Date(year, month - 1, day);
					this.set("Date", date);
                }
            }
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "AnniversaryType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0
					}
				}
			},
			{
				"operation": "merge",
				"name": "Date",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2
					}
				}
			},
			{
				"operation": "insert",
				"name": "AnniversaryType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "AnniversaryType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Relative",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Relative"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Daybeb80c46-4179-4b10-84b4-c0085dbb6fc7",
				"values": {
					"layout": {
						"colSpan": 4,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Day"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Month4e5c4018-56d4-4057-8074-a9130b149e80",
				"values": {
					"layout": {
						"colSpan": 4,
						"rowSpan": 1,
						"column": 4,
						"row": 1,
						"layoutName": "Header"
					},
					"contentType": Terrasoft.ContentType.ENUM,
					"bindTo": "Month"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Yeard56f9e9e-19d3-4f6b-8f79-b8888daaeb45",
				"values": {
					"layout": {
						"colSpan": 4,
						"rowSpan": 1,
						"column": 8,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "Year"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 6
			}
		]/**SCHEMA_DIFF*/
	};
});
