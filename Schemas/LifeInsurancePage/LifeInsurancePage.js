define("LifeInsurancePage", [], function() {
	return {
		entitySchemaName: "LifeInsurance",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "LifeInsuranceFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "LifeInsurance"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Title",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Title"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP46402bd9-7f29-437d-8997-3810928c0595",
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
				"name": "MainInformationTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MainInformationTabLabelTabCaption"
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
				"name": "MainInformationTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MainInformationTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "MainInformationTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MainInformationTabLabelGridLayoutb27eb98d",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "MainInformationTabLabelGroup",
				"propertyName": "items",
				"index": 0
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
						"layoutName": "MainInformationTabLabelGridLayoutb27eb98d"
					},
					"bindTo": "Contact"
				},
				"parentName": "MainInformationTabLabelGridLayoutb27eb98d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DateBirthday",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "MainInformationTabLabelGridLayoutb27eb98d"
					},
					"bindTo": "DateBirthday"
				},
				"parentName": "MainInformationTabLabelGridLayoutb27eb98d",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Profession",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "MainInformationTabLabelGridLayoutb27eb98d"
					},
					"bindTo": "Profession"
				},
				"parentName": "MainInformationTabLabelGridLayoutb27eb98d",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "SupplementaryTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.SupplementaryTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "MainInformationTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MainInformationTabLabelGridLayout1b866d82",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "SupplementaryTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "HospitalizationType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "HospitalizationType"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FormerInsurer",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "FormerInsurer"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "HospitalizationExcess",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "HospitalizationExcess"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Others",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "Others"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "IsNewBusinessOne",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "IsNewBusinessOne"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "IsAccidentOne",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 2,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "IsAccidentOne"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "IsNaturalMed",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 2,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "IsNaturalMed"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "NotesOne",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "MainInformationTabLabelGridLayout1b866d82"
					},
					"bindTo": "NotesOne"
				},
				"parentName": "MainInformationTabLabelGridLayout1b866d82",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "BaseLAMalTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.BaseLAMalTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "MainInformationTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "MainInformationTabLabelGridLayoutb966a64f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "BaseLAMalTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LAMalEx",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "MainInformationTabLabelGridLayoutb966a64f"
					},
					"bindTo": "LAMalEx"
				},
				"parentName": "MainInformationTabLabelGridLayoutb966a64f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FormerIns",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "MainInformationTabLabelGridLayoutb966a64f"
					},
					"bindTo": "FormerIns"
				},
				"parentName": "MainInformationTabLabelGridLayoutb966a64f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IsNewBusinesTwo",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "MainInformationTabLabelGridLayoutb966a64f"
					},
					"bindTo": "IsNewBusinesTwo"
				},
				"parentName": "MainInformationTabLabelGridLayoutb966a64f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "IsAccidentTwo",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "MainInformationTabLabelGridLayoutb966a64f"
					},
					"bindTo": "IsAccidentTwo"
				},
				"parentName": "MainInformationTabLabelGridLayoutb966a64f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "NotesTwo",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "MainInformationTabLabelGridLayoutb966a64f"
					},
					"bindTo": "NotesTwo"
				},
				"parentName": "MainInformationTabLabelGridLayoutb966a64f",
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
