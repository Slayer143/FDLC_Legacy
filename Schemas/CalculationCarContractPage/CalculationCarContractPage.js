define("CalculationCarContractPage", [], function() {
	return {
		entitySchemaName: "CalculationCarContract",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "LOOKUP094eb277-8217-460d-b1df-d1a0e311a16c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contract2",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralTabLabelTabCaption"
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
				"name": "TabGeneralTabObjectDescriptionLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralTabObjectDescriptionLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabGeneralTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabelGridLayout7281bd46",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabGeneralTabObjectDescriptionLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ObjectDescription00ab0674-8174-43fb-94c0-9c6aa6943ed5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout7281bd46"
					},
					"bindTo": "ObjectDescription"
				},
				"parentName": "TabGeneralTabLabelGridLayout7281bd46",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Other11e164ed-f565-4f15-9d08-cac6add8d725",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout7281bd46"
					},
					"bindTo": "Other"
				},
				"parentName": "TabGeneralTabLabelGridLayout7281bd46",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Assistance37b488ea-4549-42fb-8786-565214fe9888",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "TabGeneralTabLabelGridLayout7281bd46"
					},
					"bindTo": "Assistance"
				},
				"parentName": "TabGeneralTabLabelGridLayout7281bd46",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LegalProtection3367c003-51cc-41f9-9333-49137bdcb875",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "TabGeneralTabLabelGridLayout7281bd46"
					},
					"bindTo": "LegalProtection"
				},
				"parentName": "TabGeneralTabLabelGridLayout7281bd46",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabComprehensivePartialLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralTabComprehensivePartialLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabGeneralTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabelGridLayout4de14280",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabGeneralTabComprehensivePartialLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BrokenGlassExessc18b846b-0dd0-44f8-b8d1-0dedf9b1d6c2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout4de14280"
					},
					"bindTo": "BrokenGlassExess"
				},
				"parentName": "TabGeneralTabLabelGridLayout4de14280",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TheftExcess01ac67da-95c9-4327-8d80-7ad5964ffcb5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout4de14280"
					},
					"bindTo": "TheftExcess"
				},
				"parentName": "TabGeneralTabLabelGridLayout4de14280",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PersonalEffectsa6c99d34-1f56-40b7-9d07-1cad206dcabb",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout4de14280"
					},
					"bindTo": "PersonalEffects"
				},
				"parentName": "TabGeneralTabLabelGridLayout4de14280",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabComprehensiveTotalLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralTabComprehensiveTotalLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabGeneralTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabelGridLayout6a8c6722",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabGeneralTabComprehensiveTotalLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BonusScale2f28786c-d128-484d-a88b-ea8bf3d567cc",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "BonusScale"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PremiumDegree8cdc64c4-c89e-46d0-94b2-16eaf806bafb",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "PremiumDegree"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Bonus8157e736-56d6-404e-a00e-34032e4c16a4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "Bonus"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Excess866a6da8-194b-4282-941c-f5eaa7c4eb98",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "Excess"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BonusPotectiona1ca0230-9531-4377-b5e3-19cba06d7706",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "BonusPotection"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ParkingDamagesceb1f674-f0cb-490b-a413-061af2df562a",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "ParkingDamages"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "SeriousMisconductbed99c28-f14d-434b-8688-e68b4c4e7657",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout6a8c6722"
					},
					"bindTo": "SeriousMisconduct"
				},
				"parentName": "TabGeneralTabLabelGridLayout6a8c6722",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabOccupantsLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralTabOccupantsLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabGeneralTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabelGridLayout0e6ab9b8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabGeneralTabOccupantsLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DeathBenefit370c754e-803d-44d4-aa69-972d0729f6a2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout0e6ab9b8"
					},
					"bindTo": "DeathBenefit"
				},
				"parentName": "TabGeneralTabLabelGridLayout0e6ab9b8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Disability8c06f8a5-8cf2-4d20-8bf1-c93517f2c649",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout0e6ab9b8"
					},
					"bindTo": "Disability"
				},
				"parentName": "TabGeneralTabLabelGridLayout0e6ab9b8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DailyAllowance5a3254cf-eb33-48d3-a6ba-4a6277ff2fd7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout0e6ab9b8"
					},
					"bindTo": "DailyAllowance"
				},
				"parentName": "TabGeneralTabLabelGridLayout0e6ab9b8",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Allowanse92608070-cafa-42f7-984f-69b1c3d72687",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout0e6ab9b8"
					},
					"bindTo": "Allowanse"
				},
				"parentName": "TabGeneralTabLabelGridLayout0e6ab9b8",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "MedicalFees8c895f12-ffdc-46a0-b70f-04ba0142ed30",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout0e6ab9b8"
					},
					"bindTo": "MedicalFees"
				},
				"parentName": "TabGeneralTabLabelGridLayout0e6ab9b8",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabelGroup41445772",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralTabLabelGroup41445772GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "TabGeneralTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TabGeneralTabLabelGridLayout03793397",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "TabGeneralTabLabelGroup41445772",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BonusScale28753d870-dad6-4f3e-9cea-c0087f7f56c7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout03793397"
					},
					"bindTo": "BonusScale2"
				},
				"parentName": "TabGeneralTabLabelGridLayout03793397",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BonusProtectionTextde515023-05e2-498e-b6d6-50d09f5ae830",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "TabGeneralTabLabelGridLayout03793397"
					},
					"bindTo": "BonusProtectionText"
				},
				"parentName": "TabGeneralTabLabelGridLayout03793397",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PremiumDegreee892d54cc-9da1-4f71-b17d-72849d8a03e8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout03793397"
					},
					"bindTo": "PremiumDegreee"
				},
				"parentName": "TabGeneralTabLabelGridLayout03793397",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ExcessCHFef1f7097-3995-4aaf-bce3-eb424f98c01a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "TabGeneralTabLabelGridLayout03793397"
					},
					"bindTo": "ExcessCHF"
				},
				"parentName": "TabGeneralTabLabelGridLayout03793397",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "SeriousMisconductTextfcf9d8e2-7225-4086-9d79-ded35370a571",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "TabGeneralTabLabelGridLayout03793397"
					},
					"bindTo": "SeriousMisconductText"
				},
				"parentName": "TabGeneralTabLabelGridLayout03793397",
				"propertyName": "items",
				"index": 4
			}
		]/**SCHEMA_DIFF*/
	};
});
