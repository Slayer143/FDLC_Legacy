define("CompaniesBasketPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "CompaniesBasket",
		attributes: {
			"IsFilterCompaniesButtonVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
		},
		messages: {
			"CallFilterCompanies": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"CallIsFilterCompaniesButtonVisible": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
            }
        },
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "CompaniesBasketFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "CompaniesBasket"
				}
			},
			"CompanyCategoriesDetail": {
				"schemaName": "CompanyCategoriesDetail",
				"entitySchemaName": "CompanyCategories",
				"filter": {
					"detailColumn": "CompaniesBasket",
					"masterColumn": "Id"
				}
			},
			"AccountInCompanyBasketDetail": {
				"schemaName": "AccountInCompanyBasketDetail",
				"entitySchemaName": "AccountInCompanyBasket",
				"filter": {
					"detailColumn": "CompaniesBasket",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);

				this.setFilterCompaniesButtonVisibleVisibility(!this.isAddMode());
				this.sandbox.publish(
					"CallIsFilterCompaniesButtonVisible",
					{ isVisible: !this.isAddMode() },
					["CallIsFilterCompaniesButtonVisible"]);
			},

			setFilterCompaniesButtonVisibleVisibility: function(value) {
				this.set("IsFilterCompaniesButtonVisible", value);
            },

			filterCompanies: function () {
                if (!this.isAddMode()) {
					config = {
						serviceName: "CompaniesBasketService",
						methodName: "ProcessAccountFilters",
						data: {
							companiesBasketId: this.get("Id")
						},
						callback: function (response) {
							this.reloadEntity();
						},
						scope: this
					}

					ServiceHelper.callService(config);
				}
            },

			subscribeSandboxEvents: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("CallFilterCompanies", function () {
					return this.filterCompanies();
				}, this, ["CallFilterCompanies"]);
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "FilterCompaniesButton",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"visible": { "bindTo": "IsFilterCompaniesButtonVisible" },
					"caption": { "bindTo": "Resources.Strings.FilterCompaniesButtonCaption" },
					"click": { "bindTo": "filterCompanies" }
				},
				"parentName": "LeftContainer",
				"propertyName": "items"
            },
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
				"name": "Tabbaa538a8TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabbaa538a8TabLabelTabCaption"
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
				"name": "CompanyCategoriesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbaa538a8TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AccountInCompanyBasketDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbaa538a8TabLabel",
				"propertyName": "items",
				"index": 1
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
