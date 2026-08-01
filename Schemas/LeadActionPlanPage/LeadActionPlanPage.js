define("LeadActionPlanPage", [], function() {
	return {
		entitySchemaName: "LeadActionPlan",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "LeadActionPlanFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "LeadActionPlan"
				}
			},
			"LeadQualifyAnswerDetaild575ba6b": {
				"schemaName": "LeadQualifyAnswerDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"Schema98685529Detail289268b7": {
				"schemaName": "Schema98685529Detail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"Schema185fcc3bDetail1c1c20ad": {
				"schemaName": "Schema185fcc3bDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetail30d699e6f": {
				"schemaName": "LeadQualifyAnswerDetail3",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetail42e7a6507": {
				"schemaName": "LeadQualifyAnswerDetail4",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetail2153a2fdb": {
				"schemaName": "LeadQualifyAnswerDetail2",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetail54908e35c": {
				"schemaName": "LeadQualifyAnswerDetail5",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetail7ba787e22": {
				"schemaName": "LeadQualifyAnswerDetail7",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetaild2c6604d": {
				"schemaName": "LeadQualifyAnswerDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"Schema98685529Detailb309ecc8": {
				"schemaName": "Schema98685529Detail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerDetail698b14262": {
				"schemaName": "LeadQualifyAnswerDetail6",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerAuthorityDetail9be011d5": {
				"schemaName": "LeadQualifyAnswerAuthorityDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerNeedDetailf691bebd": {
				"schemaName": "LeadQualifyAnswerNeedDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerUrgencyDetail5da106b7": {
				"schemaName": "LeadQualifyAnswerUrgencyDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			},
			"LeadQualifyAnswerMoneyDetail5ef887db": {
				"schemaName": "LeadQualifyAnswerMoneyDetail",
				"entitySchemaName": "LeadQualifyAnswer",
				"filter": {
					"detailColumn": "LeadActionPlan",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Namec44e216c-6f4d-4ab3-9361-07e67593f84d",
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
				"name": "LOOKUPdf6e9993-e08c-49f3-9827-26f5302c623f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "TypeLeadAction",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING3d6d8033-3855-4522-a771-c7c4e347c698",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "LeadActionPlanDescription",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabdbc43d1cTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdbc43d1cTabLabelTabCaption"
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
				"name": "LeadQualifyAnswerDetaild575ba6b",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabdbc43d1cTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Schema98685529Detail289268b7",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabdbc43d1cTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Schema185fcc3bDetail1c1c20ad",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabdbc43d1cTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerDetail30d699e6f",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabdbc43d1cTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabc6e4c3ceTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc6e4c3ceTabLabelTabCaption"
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
				"name": "LeadQualifyAnswerDetail42e7a6507",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerDetail2153a2fdb",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerDetail54908e35c",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerDetail7ba787e22",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerDetaild2c6604d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Schema98685529Detailb309ecc8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerDetail698b14262",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabc6e4c3ceTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba70e65f4TabLabelTabCaption"
					},
					"items": [],
					"order": 2
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerAuthorityDetail9be011d5",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGroupac108f43",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba70e65f4TabLabelGroupac108f43GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGridLayoutc5c2354d",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba70e65f4TabLabelGroupac108f43",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGa3f4fe8c-a00a-4247-af6a-d1e534265058",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba70e65f4TabLabelGridLayoutc5c2354d"
					},
					"bindTo": "SAuthority",
					"enabled": true
				},
				"parentName": "Taba70e65f4TabLabelGridLayoutc5c2354d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerNeedDetailf691bebd",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGroup6b4ec97f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba70e65f4TabLabelGroup6b4ec97fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGridLayoute2296269",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba70e65f4TabLabelGroup6b4ec97f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING3d89d37c-7a7f-4b52-9939-777bf498a006",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba70e65f4TabLabelGridLayoute2296269"
					},
					"bindTo": "Need",
					"enabled": true
				},
				"parentName": "Taba70e65f4TabLabelGridLayoute2296269",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerUrgencyDetail5da106b7",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGroupdf58fae0",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba70e65f4TabLabelGroupdf58fae0GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGridLayoutd580ac1d",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba70e65f4TabLabelGroupdf58fae0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING5867167f-d528-4bd1-a383-a6ecc160d9c5",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba70e65f4TabLabelGridLayoutd580ac1d"
					},
					"bindTo": "Urgency",
					"enabled": true
				},
				"parentName": "Taba70e65f4TabLabelGridLayoutd580ac1d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadQualifyAnswerMoneyDetail5ef887db",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGroup0b74e479",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba70e65f4TabLabelGroup0b74e479GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba70e65f4TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Taba70e65f4TabLabelGridLayout8cf1cdad",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba70e65f4TabLabelGroup0b74e479",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING0d339d3c-6edf-4786-a773-8f181c536413",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba70e65f4TabLabelGridLayout8cf1cdad"
					},
					"bindTo": "Moeny",
					"enabled": true
				},
				"parentName": "Taba70e65f4TabLabelGridLayout8cf1cdad",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
					},
					"items": [],
					"order": 3
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 3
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
					"order": 4
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
