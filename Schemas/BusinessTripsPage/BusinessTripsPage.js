define("BusinessTripsPage", [], function() {
	return {
		entitySchemaName: "BusinessTrips",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "BusinessTripsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "BusinessTrips"
				}
			},
			"ActivityDetailV2cc1067e9": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "BusinessTrips",
					"masterColumn": "Id"
				}
			},
			"VisaDetailV281018e19": {
				"schemaName": "VisaDetailV2",
				"entitySchemaName": "BusinessTripsVisa",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "BusinessTrips"
				}
			},
			"Schemaaa40307fDetail6ef4300a": {
				"schemaName": "Schemaaa40307fDetail",
				"entitySchemaName": "BusinessTrips",
				"filter": {
					"detailColumn": "City",
					"masterColumn": "City"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"PlannedDuration": {
				"68ab274a-38aa-4969-8d36-aee463431570": {
					"uId": "68ab274a-38aa-4969-8d36-aee463431570",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 6,
							"formula": {
								"type": 2,
								"dataType": 4,
								"code": "DATEDIFF",
								"arguments": [
									{
										"type": 1,
										"dataType": 8,
										"operandType": 1,
										"columnPath": "PlanWith",
										"columnOperandType": 0
									},
									{
										"type": 1,
										"dataType": 8,
										"operandType": 1,
										"columnPath": "PlanBy",
										"columnOperandType": 0
									},
									{
										"type": 1,
										"dataType": 1,
										"operandType": 0,
										"value": "D"
									}
								]
							}
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "PlanWith"
							}
						},
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "PlanBy"
							}
						}
					]
				}
			},
			"FactDuration": {
				"d970e6af-a7b8-40ee-8c52-177f9986321c": {
					"uId": "d970e6af-a7b8-40ee-8c52-177f9986321c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 6,
							"formula": {
								"type": 2,
								"dataType": 4,
								"code": "DATEDIFF",
								"arguments": [
									{
										"type": 1,
										"dataType": 8,
										"operandType": 1,
										"columnPath": "FactWith",
										"columnOperandType": 0
									},
									{
										"type": 1,
										"dataType": 8,
										"operandType": 1,
										"columnPath": "FactBy",
										"columnOperandType": 0
									},
									{
										"type": 1,
										"dataType": 1,
										"operandType": 0,
										"value": "D"
									}
								]
							}
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "FactWith"
							}
						},
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "FactBy"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name20211fce-f933-4a2c-a1ab-e60eb8c74fdf",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP6b6024b5-e48c-42ac-b72c-263a178459f4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP44e72211-884d-4296-a4b1-04eb48e299fe",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Initiator",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP75553feb-2841-4ef9-933c-946c148c143f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Seconded",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP592afd1b-f4fb-43ba-af61-beaf6a0d028b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ParentTrip",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUPf1748066-e9ac-4287-9cfa-bbd579b34b74",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MarketingPlan",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUP1ff25815-f35d-42a2-88c3-dad7cfb136ea",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MarketingActivities",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab3545590fTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3545590fTabLabelTabCaption"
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
				"name": "Schemaaa40307fDetail6ef4300a",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3545590fTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab3545590fTabLabelGroupbdcb5753",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3545590fTabLabelGroupbdcb5753GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3545590fTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab3545590fTabLabelGridLayout1a1f533e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3545590fTabLabelGroupbdcb5753",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP48fa8e4c-a54f-43c6-9d1c-0d91637e7dd5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "Country",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP3c13b4ad-4954-446f-96bc-d81ab2c4656f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "ToPerson",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUPf9ef1039-e901-4d87-9ae8-28c3cdc3fcd2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "City",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP0ecc32c5-25da-4a26-a825-7fde13949b36",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "ToOrganization",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP90a20722-5933-4221-8ad8-2baa2a766644",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "KindTransport",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUP4979d9ca-5e99-45c7-8ca5-dcab70d088ea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "ToEvent",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "DatesUnknown5e82f36a-8484-40db-875a-717e9ad7e297",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "DatesUnknown"
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "NamePartner8bf979bc-4d3b-4701-b83e-23f7762c0fa5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "Other",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Purpose48e3802b-04ea-4d3d-896c-c95c94177b88",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 5,
						"layoutName": "Tab3545590fTabLabelGridLayout1a1f533e"
					},
					"bindTo": "Purpose",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab3545590fTabLabelGridLayout1a1f533e",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab3545590fTabLabelGroup3463c81a",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3545590fTabLabelGroup3463c81aGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3545590fTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab3545590fTabLabelGridLayoutf6044096",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3545590fTabLabelGroup3463c81a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOAT1b6222ee-6cd5-4cf8-9573-7ced109733ce",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 0,
						"layoutName": "Tab3545590fTabLabelGridLayoutf6044096"
					},
					"bindTo": "PlannedDuration",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayoutf6044096",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME6414a233-ea18-421b-b168-87adfa65a9df",
				"values": {
					"layout": {
						"colSpan": 9,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3545590fTabLabelGridLayoutf6044096"
					},
					"bindTo": "PlanWith",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayoutf6044096",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DATETIMEe0dbcd00-4158-40cc-936b-2ecc4e02c0f7",
				"values": {
					"layout": {
						"colSpan": 9,
						"rowSpan": 1,
						"column": 9,
						"row": 0,
						"layoutName": "Tab3545590fTabLabelGridLayoutf6044096"
					},
					"bindTo": "PlanBy",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayoutf6044096",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FLOAT38264f3f-942e-4ec4-9355-a4a926856a9f",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 1,
						"layoutName": "Tab3545590fTabLabelGridLayoutf6044096"
					},
					"bindTo": "FactDuration",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayoutf6044096",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DATETIME9534a185-75dc-4049-8f4e-6afc3d0f21e1",
				"values": {
					"layout": {
						"colSpan": 9,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3545590fTabLabelGridLayoutf6044096"
					},
					"bindTo": "FactWith",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayoutf6044096",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DATETIMEe3f8baab-f919-4f44-84f8-dc6c6a132b24",
				"values": {
					"layout": {
						"colSpan": 9,
						"rowSpan": 1,
						"column": 9,
						"row": 1,
						"layoutName": "Tab3545590fTabLabelGridLayoutf6044096"
					},
					"bindTo": "FactBy",
					"enabled": true
				},
				"parentName": "Tab3545590fTabLabelGridLayoutf6044096",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV2cc1067e9",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3545590fTabLabel",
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
			},
			{
				"operation": "insert",
				"name": "Tab6603d5f6TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabVisaCaption"
					},
					"items": [],
					"order": 3
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "VisaDetailV281018e19",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6603d5f6TabLabel",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_DIFF*/
	};
});
