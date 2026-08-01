define("CompetitorPage", [], function() {
	return {
		entitySchemaName: "Competitor",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "CompetitorFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Competitor"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "AccountName"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Country": {
				"b87290b0-e8e9-4ad9-a038-5e4ebe26b1c4": {
					"uId": "b87290b0-e8e9-4ad9-a038-5e4ebe26b1c4",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "AccountName",
							"attributePath": "Country"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "AccountName"
							}
						}
					]
				}
			},
			"StateProvince": {
				"7004d263-8392-41f6-9317-fad1bb36e92d": {
					"uId": "7004d263-8392-41f6-9317-fad1bb36e92d",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "AccountName",
							"attributePath": "Region"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "AccountName"
							}
						}
					]
				}
			},
			"City": {
				"f195948a-e023-4581-ad0d-b11405af79a2": {
					"uId": "f195948a-e023-4581-ad0d-b11405af79a2",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "AccountName",
							"attributePath": "City"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "AccountName"
							}
						}
					]
				}
			},
			"Street": {
				"84b0ce47-70ff-40f1-9ea8-773bd01368fb": {
					"uId": "84b0ce47-70ff-40f1-9ea8-773bd01368fb",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "AccountName",
							"attributePath": "Address"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "AccountName"
							}
						}
					]
				}
			},
			"ZIP": {
				"53724b44-c1c0-4e3d-b7a9-b532443a8592": {
					"uId": "53724b44-c1c0-4e3d-b7a9-b532443a8592",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "AccountName",
							"attributePath": "Zip"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "AccountName"
							}
						}
					]
				}
			},
			"Code": {
				"9368318c-3cfa-4210-b06e-679332c281ce": {
					"uId": "9368318c-3cfa-4210-b06e-679332c281ce",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "AccountName",
							"attributePath": "Code"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "AccountName"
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
				"name": "Name84a9b30b-0f34-4889-b84b-afddaec4848d",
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
				"name": "LOOKUPe8be52cd-ac46-4192-9757-8cbc0285ac93",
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
				"name": "LOOKUP3da01926-3591-4294-bbdb-9cac3277c0d9",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AccountName",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP8121934a-4db6-4bc6-9983-8cb7a8c241a8",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AccountContact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUPff710e8b-7fb2-4da0-a8d8-b24808b10a8b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING87361af7-7502-420a-969e-b1034dcb5267",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Relation",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabMainInformationTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabMainInformationTabLabelTabCaption"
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
				"name": "TabMainInformationTabLabelGroupdffa34dd",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabMainInformationTabLabelGroupdffa34ddGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabMainInformationTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabMainInformationTabLabelGridLayout1b553d97",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabMainInformationTabLabelGroupdffa34dd",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP5f058079-8da7-47e6-8e02-1bec7868af5c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabMainInformationTabLabelGridLayout1b553d97"
					},
					"bindTo": "Category",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "TabMainInformationTabLabelGridLayout1b553d97",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING45f32852-0a81-4875-b089-cdd1a12da015",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabMainInformationTabLabelGridLayout1b553d97"
					},
					"bindTo": "PrimaryPhone",
					"enabled": true
				},
				"parentName": "TabMainInformationTabLabelGridLayout1b553d97",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUPcd766466-774e-4e04-a346-5859a62ac3da",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabMainInformationTabLabelGridLayout1b553d97"
					},
					"bindTo": "Industry",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "TabMainInformationTabLabelGridLayout1b553d97",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGe4565eb4-713c-49d0-ae88-9f8521818729",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabMainInformationTabLabelGridLayout1b553d97"
					},
					"bindTo": "Web",
					"enabled": true
				},
				"parentName": "TabMainInformationTabLabelGridLayout1b553d97",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING28726a14-ee16-41cb-8c9f-86aaa4ebe922",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "TabMainInformationTabLabelGridLayout1b553d97"
					},
					"bindTo": "Also",
					"enabled": true
				},
				"parentName": "TabMainInformationTabLabelGridLayout1b553d97",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TabMainInformationTabLabelGroup2df3f660",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabMainInformationTabLabelGroup2df3f660GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabMainInformationTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TabMainInformationTabLabelGridLayout040d78c8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabMainInformationTabLabelGroup2df3f660",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP3402531b-b571-4257-8792-9a2623f695e8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabMainInformationTabLabelGridLayout040d78c8"
					},
					"bindTo": "Country",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "TabMainInformationTabLabelGridLayout040d78c8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING21151664-4d35-4f5a-aa4f-786b6b768d18",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabMainInformationTabLabelGridLayout040d78c8"
					},
					"bindTo": "Street",
					"enabled": true
				},
				"parentName": "TabMainInformationTabLabelGridLayout040d78c8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP07017db1-d605-4eea-ae86-c1b31e6a4691",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabMainInformationTabLabelGridLayout040d78c8"
					},
					"bindTo": "StateProvince",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "TabMainInformationTabLabelGridLayout040d78c8",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGf5d1c6f9-73a2-4adf-bc8b-4cc1c5a461c1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabMainInformationTabLabelGridLayout040d78c8"
					},
					"bindTo": "ZIP",
					"enabled": true
				},
				"parentName": "TabMainInformationTabLabelGridLayout040d78c8",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP7b005e7f-43ad-4c49-9f84-d03a53705719",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabMainInformationTabLabelGridLayout040d78c8"
					},
					"bindTo": "City",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "TabMainInformationTabLabelGridLayout040d78c8",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRINGfc947ce9-9b7f-4c85-b9ce-ce5b46295b58",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "TabMainInformationTabLabelGridLayout040d78c8"
					},
					"bindTo": "Code",
					"enabled": true
				},
				"parentName": "TabMainInformationTabLabelGridLayout040d78c8",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabMainInformationTabLabel",
				"propertyName": "items",
				"index": 2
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
				"operation": "merge",
				"name": "ChangesHistoryTab",
				"values": {
					"order": 3
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
