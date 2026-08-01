define("ContactinCallListDetailPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "ContactinCallList",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"PhoneNubmer": {
				"610c1239-7901-4ddb-b9dc-b7f7ca7c3ab7": {
					"uId": "610c1239-7901-4ddb-b9dc-b7f7ca7c3ab7",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "MobilePhone"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contact"
							}
						}
					]
				}
			},
			"Name": {
				"3ce83be5-a13b-4272-8b4c-c3540d75984f": {
					"uId": "3ce83be5-a13b-4272-8b4c-c3540d75984f",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contact",
							"attributePath": "GivenName"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contact"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onCreateOpportunityButtonClick: function () {
				var config = {
					serviceName: "OpportunitiesCreatorService",
					methodName: "CreateOpportunityForContactInCallList",
					data: {
						contactInCallListId: this.get("Id")
					},
					callback: function (response) {
						if (response.CreateOpportunityForContactInCallListResult.IsSuccess) {
							Terrasoft.showInformation(response.CreateOpportunityForContactInCallListResult.Response)
							this.reloadGridData();
						}
						else {
							Terrasoft.showErrorMessage(response.CreateOpportunityForContactInCallListResult.Response);
						}
					},
					scope: this
				}

				ServiceHelper.callService(config);
            }
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "CreateOpportunityButton",
				"values": {
					"itemType": 5,
					"caption": {
						"bindTo": "Resources.Strings.CreateOpportunityButtonCaption"
					},
					"click": {
						"bindTo": "onCreateOpportunityButtonClick"
					}
				},
				"parentName": "LeftContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Result",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Result",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PhoneNubmer",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "PhoneNubmer",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ResultDetails",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "ResultDetails",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DATETIME28df03ec-f789-4efa-a483-8d1e539ff9de",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "DelayedCall",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Name77195864-712a-4606-be66-46e103f36675",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "Name"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			}
		]/**SCHEMA_DIFF*/
	};
});
