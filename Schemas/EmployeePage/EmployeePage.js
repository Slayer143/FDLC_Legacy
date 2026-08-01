define("EmployeePage", [], function() {
	return {
		entitySchemaName: "Employee",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Schema1131be5aDetail277c542f": {
				"schemaName": "Schema1131be5aDetail",
				"entitySchemaName": "Expenses",
				"filter": {
					"detailColumn": "Employee",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail13fd89a6": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Employee",
					"masterColumn": "Id"
				}
			},
			"EmployeeInTeamDetail49d9a858": {
				"schemaName": "EmployeeInTeamDetail",
				"entitySchemaName": "EmployeeInTeam",
				"filter": {
					"detailColumn": "Employee",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "PhotoContainer",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0
					}
				}
			},
			{
				"operation": "merge",
				"name": "Name",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1
					}
				}
			},
			{
				"operation": "merge",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2
					}
				}
			},
			{
				"operation": "merge",
				"name": "Job",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3
					}
				}
			},
			{
				"operation": "merge",
				"name": "FullJobTitle",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4
					}
				}
			},
			{
				"operation": "merge",
				"name": "OrgStructureUnit",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5
					}
				}
			},
			{
				"operation": "merge",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6
					}
				}
			},
			{
				"operation": "merge",
				"name": "Phone",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7
					}
				}
			},
			{
				"operation": "remove",
				"name": "Phone",
				"properties": [
					"tip"
				]
			},
			{
				"operation": "merge",
				"name": "Email",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8
					}
				}
			},
			{
				"operation": "remove",
				"name": "Email",
				"properties": [
					"tip"
				]
			},
			{
				"operation": "merge",
				"name": "BirthDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9
					}
				}
			},
			{
				"operation": "remove",
				"name": "BirthDate",
				"properties": [
					"tip"
				]
			},
			{
				"operation": "merge",
				"name": "Gender",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 10
					}
				}
			},
			{
				"operation": "remove",
				"name": "Gender",
				"properties": [
					"tip"
				]
			},
			{
				"operation": "merge",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 11
					}
				}
			},
			{
				"operation": "insert",
				"name": "LOOKUP4f291e80-4021-40b6-800c-4ce543ddb0cb",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 12,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "EmployeesStatus",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 4
				}
			},
			{
				"operation": "merge",
				"name": "ChangesHistoryTab",
				"values": {
					"order": 5
				}
			},
			{
				"operation": "merge",
				"name": "BaseInfoTab",
				"values": {
					"order": 0
				}
			},
			{
				"operation": "insert",
				"name": "EmployeeInTeamDetail49d9a858",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BaseInfoTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail13fd89a6",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BaseInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Schema1131be5aDetail277c542f",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "BaseInfoTab",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "merge",
				"name": "CareerTab",
				"values": {
					"order": 1
				}
			},
			{
				"operation": "merge",
				"name": "CareerStartDate",
				"values": {
					"layout": {
						"colSpan": 10,
						"rowSpan": 1,
						"column": 0,
						"row": 0
					}
				}
			},
			{
				"operation": "merge",
				"name": "CareerDueDate",
				"values": {
					"layout": {
						"colSpan": 10,
						"rowSpan": 1,
						"column": 12,
						"row": 0
					}
				}
			},
			{
				"operation": "merge",
				"name": "ProbationDueDate",
				"values": {
					"layout": {
						"colSpan": 10,
						"rowSpan": 1,
						"column": 0,
						"row": 1
					}
				}
			},
			{
				"operation": "merge",
				"name": "ReasonForDismissal",
				"values": {
					"layout": {
						"colSpan": 10,
						"rowSpan": 1,
						"column": 0,
						"row": 2
					}
				}
			},
			{
				"operation": "merge",
				"name": "AdminTab",
				"values": {
					"order": 2
				}
			},
			{
				"operation": "merge",
				"name": "SysAdminUnit",
				"values": {
					"layout": {
						"colSpan": 10,
						"rowSpan": 1,
						"column": 0,
						"row": 0
					}
				}
			},
			{
				"operation": "remove",
				"name": "SysAdminUnit",
				"properties": [
					"tip"
				]
			},
			{
				"operation": "merge",
				"name": "UserIsActive",
				"values": {
					"layout": {
						"colSpan": 10,
						"rowSpan": 1,
						"column": 12,
						"row": 0
					}
				}
			},
			{
				"operation": "remove",
				"name": "UserIsActive",
				"properties": [
					"tip"
				]
			},
			{
				"operation": "merge",
				"name": "NotesAndFilesTab",
				"values": {
					"order": 3
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
