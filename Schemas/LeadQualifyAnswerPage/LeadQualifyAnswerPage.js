define("LeadQualifyAnswerPage", ["FDLCConstants"], function (constants) {
	return {
		entitySchemaName: "LeadQualifyAnswer",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "LeadQualifyAnswerFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "LeadQualifyAnswer"
				}
			},
			"LeadQualifyAnswerAuthorityDetail": {
				"schemaName": "LeadQualifyAnswerAuthorityDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyAuthorityFilter"
			},
			"LeadQualifyAnswerNeedDetail": {
				"schemaName": "LeadQualifyAnswerNeedDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyNeedFilter"
			},
			"LeadQualifyAnswerUrgencyDetail": {
				"schemaName": "LeadQualifyAnswerUrgencyDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyUrgencyFilter"
			},
			"LeadQualifyAnswerMoneyDetail": {
				"schemaName": "LeadQualifyAnswerMoneyDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filterMethod": "getLeadQualifyMoneyFilter"
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			getLeadQualifyAuthorityFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Authority)
				);

				return filterGroup;
			},

			getLeadQualifyNeedFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Needs)
				);

				return filterGroup;
			},

			getLeadQualifyUrgencyFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Time)
				);

				return filterGroup;
			},

			getLeadQualifyMoneyFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"LeadActionPlanTypeIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadActionPlanType",
						constants.TypeLeadActionPlan.ANUM)
				);

				filterGroup.add(
					"LeadStageIdFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"LeadStage",
						constants.LeadActionPlanStage.Budget)
				);

				return filterGroup;
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadActionPlanType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "LeadActionPlanType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadStage",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "LeadStage",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LeadActionPlan",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "LeadActionPlan",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "QuestionText",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "QuestionText",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ANUMTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ANUMTabLabelTabCaption"
					},
					"items": [],
					"order": 0
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerAuthorityDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ANUMTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerNeedDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ANUMTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerUrgencyDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ANUMTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerMoneyDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ANUMTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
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
				"name": "Files",
				"values": {
					"itemType": 2
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesControlGroup",
				"values": {
					"itemType": 15,
					"caption": {
						"bindTo": "Resources.Strings.NotesGroupCaption"
					},
					"items": []
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"bindTo": "Notes",
					"dataValueType": 1,
					"contentType": 4,
					"layout": {
						"column": 0,
						"row": 0,
						"colSpan": 24
					},
					"labelConfig": {
						"visible": false
					},
					"controlConfig": {
						"imageLoaded": {
							"bindTo": "insertImagesToNotes"
						},
						"images": {
							"bindTo": "NotesImagesCollection"
						}
					}
				},
				"parentName": "NotesControlGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 2
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
