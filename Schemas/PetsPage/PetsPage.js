define("PetsPage", [], function() {
	return {
		entitySchemaName: "Pets",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "PetsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Pets"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Namea0c82a38-1f21-477f-9603-d95465de47a5",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Nickname",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP9b75becc-378f-43ad-b49e-d937245cb92d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Pet",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING15794a65-cad3-4aaa-b6e7-26e4016c79c7",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Breed",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DATETIME05af0df2-ad22-4508-8e99-459bb91c4297",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DateOfRegistration",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUPf8536c98-3a41-4247-bb48-d79a63d939d4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUPf4653c67-2453-4de5-a3ca-b34e749590e6",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUPa940de67-1c08-420d-8af3-ca0c508c23e3",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "TabPetInfoTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabPetInfoTabLabelTabCaption"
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
				"name": "TabPetInfoTabLabelGroup20c02c0f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabPetInfoTabLabelGroup20c02c0fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabPetInfoTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabPetInfoTabLabelGridLayout09abd9e6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabPetInfoTabLabelGroup20c02c0f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPe86aa675-9f00-4a0a-87c1-4c259ef55ff5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabPetInfoTabLabelGridLayout09abd9e6"
					},
					"bindTo": "Gender",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "TabPetInfoTabLabelGridLayout09abd9e6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPcff7cfc8-3174-40e9-be01-60e64b004e65",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabPetInfoTabLabelGridLayout09abd9e6"
					},
					"bindTo": "Country",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "TabPetInfoTabLabelGridLayout09abd9e6",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DATETIMEdbd064cc-40e0-4e8c-83fd-303e8decc772",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabPetInfoTabLabelGridLayout09abd9e6"
					},
					"bindTo": "DateBirth",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout09abd9e6",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP21417679-2a2c-485f-b09c-c69cdb4667d8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabPetInfoTabLabelGridLayout09abd9e6"
					},
					"bindTo": "City",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "TabPetInfoTabLabelGridLayout09abd9e6",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING36105f15-a513-4431-ae97-e8a9540b1e8c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabPetInfoTabLabelGridLayout09abd9e6"
					},
					"bindTo": "DescriptionAnimal",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout09abd9e6",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRINGa8418519-a2ae-4bbd-909d-604f44d94e7f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "TabPetInfoTabLabelGridLayout09abd9e6"
					},
					"bindTo": "Hairline",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout09abd9e6",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "TabPetInfoTabLabelGroupfb998028",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabPetInfoTabLabelGroupfb998028GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabPetInfoTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabPetInfoTabLabelGroupfb998028",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME68ad8efd-e297-4428-a06b-92d6848f5130",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabPetInfoTabLabelGridLayout2ea9d5d2"
					},
					"bindTo": "DateMicrochip",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING916280fc-24ed-4ef2-8c88-16c5f9b6cb64",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabPetInfoTabLabelGridLayout2ea9d5d2"
					},
					"bindTo": "MicrochipNumber",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DATETIME38205118-0756-48ef-823e-053bb16d86a4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabPetInfoTabLabelGridLayout2ea9d5d2"
					},
					"bindTo": "DateHallmarking",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGf215177e-1895-40f5-84e0-50e71dfebcf0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabPetInfoTabLabelGridLayout2ea9d5d2"
					},
					"bindTo": "StampNumber",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRINGb28192fc-7ac9-474a-bee4-8915458acee5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabPetInfoTabLabelGridLayout2ea9d5d2"
					},
					"bindTo": "InformationReproduction",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING4145edc7-41a9-4d5e-81d0-dec27c1072ad",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "TabPetInfoTabLabelGridLayout2ea9d5d2"
					},
					"bindTo": "LocationMicrochip",
					"enabled": true
				},
				"parentName": "TabPetInfoTabLabelGridLayout2ea9d5d2",
				"propertyName": "items",
				"index": 5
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
