define("MedicineInsurancePage", [], function() {
	return {
		entitySchemaName: "MedicineInsurance",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "MedicineInsuranceFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "MedicineInsurance"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name07d96c03-939d-4e23-b800-0ef808e50ea9",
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
				"name": "LOOKUP314409b5-7909-4e64-abd3-9ac17136e711",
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
				"name": "Tab72ab2cceTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab72ab2cceTabLabelTabCaption"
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
				"name": "Tab72ab2cceTabLabelGroupb846e7a0",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab72ab2cceTabLabelGroupb846e7a0GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab72ab2cceTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab72ab2cceTabLabelGridLayout4ba72136",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab72ab2cceTabLabelGroupb846e7a0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP1be98d59-568d-453e-b22e-27ea90ea248c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab72ab2cceTabLabelGridLayout4ba72136"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout4ba72136",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIMEe7712ad8-3579-4ec7-93d2-c68f4dd0594f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab72ab2cceTabLabelGridLayout4ba72136"
					},
					"bindTo": "DateBirthday",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout4ba72136",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING02afe912-55e6-4e5c-92ec-d7e360f3d113",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab72ab2cceTabLabelGridLayout4ba72136"
					},
					"bindTo": "Profession",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout4ba72136",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab72ab2cceTabLabelGroup580fc42e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab72ab2cceTabLabelGroup580fc42eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab72ab2cceTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab72ab2cceTabLabelGroup580fc42e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPc0e09418-d84a-4df9-a744-49ef855818d4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "HospitalizationType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP70ec1b66-9b92-4439-83a6-a3a8602c2b98",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "FormerInsurer",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER8969e615-1eb2-4590-a84b-4149c2b16357",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "HospitalizationExcess",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING6ee0ff95-1c18-4f5a-b568-5c1bf83c5d52",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "Others",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEANf360a52e-fd7c-4f73-b1f2-e3ab87eca19e",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "NewBusiness",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BOOLEAN982da551-29ab-441d-b81f-8105b1a3b09e",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 2,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "Accident",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "BOOLEANf17349a1-e4e3-43f7-9918-d037f1c30b8e",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 2,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "NaturalMed",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Notes7c8f3a80-c873-4839-9e67-60d55c08ef03",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0b7376a6"
					},
					"bindTo": "Notes"
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0b7376a6",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab72ab2cceTabLabelGroup0e365ce3",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab72ab2cceTabLabelGroup0e365ce3GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab72ab2cceTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab72ab2cceTabLabelGridLayout0fa0fd91",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab72ab2cceTabLabelGroup0e365ce3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER31581fda-1ed9-4379-a905-cc9710a6f542",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0fa0fd91"
					},
					"bindTo": "LAMalEx",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0fa0fd91",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP5878ee97-50c9-4529-a7e3-43db500ba073",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0fa0fd91"
					},
					"bindTo": "FormerIns",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0fa0fd91",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN5da38b5e-e650-41e2-871a-c45436915a13",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0fa0fd91"
					},
					"bindTo": "NewBusines",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0fa0fd91",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN4ee53f8a-6f81-4c5f-8917-81090ae567dd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0fa0fd91"
					},
					"bindTo": "Accident2",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0fa0fd91",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING46af8662-1d13-470d-8160-ad5ada9c01fb",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab72ab2cceTabLabelGridLayout0fa0fd91"
					},
					"bindTo": "Notes2",
					"enabled": true
				},
				"parentName": "Tab72ab2cceTabLabelGridLayout0fa0fd91",
				"propertyName": "items",
				"index": 4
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
