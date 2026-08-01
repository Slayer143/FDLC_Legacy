define("ProductsPage", [], function() {
	return {
		entitySchemaName: "Products",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ProductsFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Products"
				}
			},
			"Schema4c598b40Detail5d6ee14a": {
				"schemaName": "Schema4c598b40Detail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Sector",
					"masterColumn": "SectorName"
				}
			},
			"LaborInputDetail038dccd1": {
				"schemaName": "LaborInputDetail",
				"entitySchemaName": "LaborInput",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"SuppliersDetail80a72ea8": {
				"schemaName": "SuppliersDetail",
				"entitySchemaName": "InsuranceCompany",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail023a9046": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ProposalDetailac6c37cf": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ClientDetailf0685344": {
				"schemaName": "ClientDetail",
				"entitySchemaName": "Client",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ContractsDetail42c95d48": {
				"schemaName": "ContractsDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"InvoicesDetail910a5b99": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Id",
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
				"name": "Name470d71dc-11c6-4c47-bf24-b1eb8f1a8d94",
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
				"name": "Codee3d79a5f-ea18-4336-a518-1140dd73185a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Code"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Linkddd3fb70-7744-453c-94e5-a9b1cc7d0065",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Link"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Owner37bd9904-db68-406e-b288-7166c4eaee03",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Inactive190f2e7c-a048-46ad-9c42-34ee13d14ec1",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Inactive"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUPee8b72cd-1182-41d8-b9da-e4d46c9907f6",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Opportunity",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUPbcecdd23-ee32-4de2-bd91-f313de1f188a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "LOOKUP20f079c0-b993-485b-8c45-3db7fd415ca8",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ProductType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab11e2108fTabLabelTabCaption"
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
				"name": "Tab11e2108fTabLabelGroup522ba399",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab11e2108fTabLabelGroup522ba399GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab11e2108fTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabelGridLayoutedf9986c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab11e2108fTabLabelGroup522ba399",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP27156ce4-5585-412f-a901-1b8f4e9fe543",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayoutedf9986c"
					},
					"bindTo": "SectorName",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab11e2108fTabLabelGridLayoutedf9986c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING552e662b-a76c-459e-af7d-68a1283de158",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayoutedf9986c"
					},
					"bindTo": "SectorNameShort",
					"enabled": true
				},
				"parentName": "Tab11e2108fTabLabelGridLayoutedf9986c",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GeneralInformationMainGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GeneralInformationMainGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab11e2108fTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabelGridLayout5385ca75",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "GeneralInformationMainGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ToWhomContacts4bdf93f0-a285-42c0-b2af-4fe6fc304bfd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayout5385ca75"
					},
					"bindTo": "ToWhomContacts"
				},
				"parentName": "Tab11e2108fTabLabelGridLayout5385ca75",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PlannedDateOfReceipt62697c63-8abd-487a-bf30-096c5a9b9a2b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayout5385ca75"
					},
					"bindTo": "PlannedDateOfReceipt"
				},
				"parentName": "Tab11e2108fTabLabelGridLayout5385ca75",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ToWhomAccountsc0371037-ae7c-4753-88bb-52dd8963f808",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab11e2108fTabLabelGridLayout5385ca75"
					},
					"bindTo": "ToWhomAccounts"
				},
				"parentName": "Tab11e2108fTabLabelGridLayout5385ca75",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Price5a315cbc-aa50-4ce2-8455-54e7b7dfc154",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab11e2108fTabLabelGridLayout5385ca75"
					},
					"bindTo": "Price"
				},
				"parentName": "Tab11e2108fTabLabelGridLayout5385ca75",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ToWhomClients54a1e00e-17b4-4509-a689-a530f6865d2b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab11e2108fTabLabelGridLayout5385ca75"
					},
					"bindTo": "ToWhomClients"
				},
				"parentName": "Tab11e2108fTabLabelGridLayout5385ca75",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabelGroupf3bcfeee",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab11e2108fTabLabelGroupf3bcfeeeGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab11e2108fTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabelGridLayout3450ac16",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab11e2108fTabLabelGroupf3bcfeee",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPf3441b92-6fc2-4d58-9239-323d08031de7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayout3450ac16"
					},
					"bindTo": "Category",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab11e2108fTabLabelGridLayout3450ac16",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP20c5907a-5412-471e-b088-c460d989a605",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayout3450ac16"
					},
					"bindTo": "Brand",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab11e2108fTabLabelGridLayout3450ac16",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP7854d1ed-659e-4a14-b309-285aa697d84e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab11e2108fTabLabelGridLayout3450ac16"
					},
					"bindTo": "Type",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab11e2108fTabLabelGridLayout3450ac16",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabelGroupca24f676",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab11e2108fTabLabelGroupca24f676GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab11e2108fTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab11e2108fTabLabelGridLayoutec0f8b9a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab11e2108fTabLabelGroupca24f676",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FLOATabf6b224-5ec1-4896-bffe-2c8a955b6e43",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayoutec0f8b9a"
					},
					"bindTo": "Price",
					"enabled": true
				},
				"parentName": "Tab11e2108fTabLabelGridLayoutec0f8b9a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP4d6914b9-498b-4e01-b18c-f3b3e277f404",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab11e2108fTabLabelGridLayoutec0f8b9a"
					},
					"bindTo": "Tax",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab11e2108fTabLabelGridLayoutec0f8b9a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP15a3bffd-88f4-4b43-bef6-031ae802a125",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab11e2108fTabLabelGridLayoutec0f8b9a"
					},
					"bindTo": "UnitMeasure",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab11e2108fTabLabelGridLayoutec0f8b9a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabd7bad51cTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd7bad51cTabLabelTabCaption"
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
				"name": "LaborInputDetail038dccd1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabd7bad51cTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabce7f4583TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabce7f4583TabLabelTabCaption"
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
				"name": "SuppliersDetail80a72ea8",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabce7f4583TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab6358bc0eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6358bc0eTabLabelTabCaption"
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
				"name": "OpportunitiesDetail023a9046",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6358bc0eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProposalDetailac6c37cf",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6358bc0eTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab8a7b63f0TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8a7b63f0TabLabelTabCaption"
					},
					"items": [],
					"order": 4
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ClientDetailf0685344",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a7b63f0TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContractsDetail42c95d48",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a7b63f0TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail910a5b99",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a7b63f0TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabeede5ffeTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabeede5ffeTabLabelTabCaption"
					},
					"items": [],
					"order": 5
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Schema4c598b40Detail5d6ee14a",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabeede5ffeTabLabel",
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
					"order": 6
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 6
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
					"order": 7
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
