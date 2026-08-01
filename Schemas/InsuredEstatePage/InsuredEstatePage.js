define("InsuredEstatePage", [], function() {
	return {
		entitySchemaName: "InsuredEstate",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "InsuredEstateFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "InsuredEstate"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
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
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EstateAddress",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "EstateAddress",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP8f2dca43-d75a-4c71-b3dd-99c037305294",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Ststus",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Contact1f24d942-088a-4b37-a73d-f94747029640",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP67d8543b-8f75-4613-b343-adfdd7cdcb68",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUP07ebf7f3-b019-45b0-a165-9708690a6f88",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUPf95367e3-66bd-4e11-b486-f15df98afdac",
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
				"name": "Tabc490ba68TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc490ba68TabLabelTabCaption"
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
				"name": "Tabc490ba68TabLabelGroup2af60f73",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc490ba68TabLabelGroup2af60f73GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc490ba68TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc490ba68TabLabelGroup2af60f73",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TypeRealEstate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "TypeRealEstate",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LivingArea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "LivingArea",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "YearConstruction",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "YearConstruction",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TotalArea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "TotalArea",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING05f5165d-1453-4b80-a6f8-25340e33d64c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "NumberBedrooms",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Floor",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "Floor",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "NumberRooms",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "NumberRooms",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "FloorsBuilding",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "FloorsBuilding",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "CeilingHeight",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "CeilingHeight",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "NumberBathrooms",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "NumberBathrooms",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Elevator",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "Elevator",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "AirConditioner",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 5,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "AirConditioner",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "DescriptionEstate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 7,
						"layoutName": "Tabc490ba68TabLabelGridLayoutbb6936be"
					},
					"bindTo": "DescriptionEstate",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabc490ba68TabLabelGridLayoutbb6936be",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Tabc490ba68TabLabelGroup55363a41",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc490ba68TabLabelGroup55363a41GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc490ba68TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabc490ba68TabLabelGridLayout8b74c74e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc490ba68TabLabelGroup55363a41",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP485cb604-4268-4731-8e5f-7a1930596d75",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc490ba68TabLabelGridLayout8b74c74e"
					},
					"bindTo": "Country",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabc490ba68TabLabelGridLayout8b74c74e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGb8030298-064c-438a-bdfb-e7d213c0b96b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc490ba68TabLabelGridLayout8b74c74e"
					},
					"bindTo": "Address",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayout8b74c74e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP38618f27-8f07-43a1-8e4f-39d5924967ea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc490ba68TabLabelGridLayout8b74c74e"
					},
					"bindTo": "State",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabc490ba68TabLabelGridLayout8b74c74e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP88a9f26e-8abb-4dcd-adb7-8e2c31c2c6c5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabc490ba68TabLabelGridLayout8b74c74e"
					},
					"bindTo": "AddressType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabc490ba68TabLabelGridLayout8b74c74e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP614f9379-0b42-424a-8115-548e893a5dfd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabc490ba68TabLabelGridLayout8b74c74e"
					},
					"bindTo": "City",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabc490ba68TabLabelGridLayout8b74c74e",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRINGd6c11c0f-ea8b-4cb9-adda-4128905cf579",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabc490ba68TabLabelGridLayout8b74c74e"
					},
					"bindTo": "ZIP",
					"enabled": true
				},
				"parentName": "Tabc490ba68TabLabelGridLayout8b74c74e",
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
