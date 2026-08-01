define("InsuranceCompanyPage", [], function() {
	return {
		entitySchemaName: "InsuranceCompany",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{
			"QuantityOfContracts_Indicator": {
				"moduleId": "Indicator55801aab-ded9-40ce-b219-91c8918d3a63",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator55801aab-ded9-40ce-b219-91c8918d3a63",
							"recordId": "82c0230e-24b9-4560-a033-1b441ef5d82f",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"QuantityOfActiveContracts_Indicator": {
				"moduleId": "Indicator34db3a42-3422-41d8-ae84-39dc2c0b8c17",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator34db3a42-3422-41d8-ae84-39dc2c0b8c17",
							"recordId": "82c0230e-24b9-4560-a033-1b441ef5d82f",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"AmountOfContracts_Indicator": {
				"moduleId": "Indicator3c377d2d-afac-42a5-888e-7778dda83294",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator3c377d2d-afac-42a5-888e-7778dda83294",
							"recordId": "82c0230e-24b9-4560-a033-1b441ef5d82f",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorb53637e7-07ba-422c-9d85-44dd021aab8b": {
				"moduleId": "Indicatorb53637e7-07ba-422c-9d85-44dd021aab8b",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorb53637e7-07ba-422c-9d85-44dd021aab8b",
							"recordId": "82c0230e-24b9-4560-a033-1b441ef5d82f",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator1f33c636-d88d-4253-a972-519155b71f18": {
				"moduleId": "Indicator1f33c636-d88d-4253-a972-519155b71f18",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator1f33c636-d88d-4253-a972-519155b71f18",
							"recordId": "82c0230e-24b9-4560-a033-1b441ef5d82f",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatordda721b2-b206-4f24-8834-1a9d89f0e987": {
				"moduleId": "Indicatordda721b2-b206-4f24-8834-1a9d89f0e987",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatordda721b2-b206-4f24-8834-1a9d89f0e987",
							"recordId": "82c0230e-24b9-4560-a033-1b441ef5d82f",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "InsuranceCompanyFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "InsuranceCompany"
				}
			},
			"ClientCompanyDetail": {
				"schemaName": "ClientCompanyDetail",
				"entitySchemaName": "Client",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Company"
				},
				"filterMethod": "getClientCompanyFilter"
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Company"
				}
			},
			"ContractsDetail": {
				"schemaName": "ContractsDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "InsuranceCompanyLookup",
					"masterColumn": "Id"
				}
			},
			"ProposalDetail": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Company"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Company": {
				"b1175557-bcfd-4ea1-a55c-b084aa54a14f": {
					"uId": "b1175557-bcfd-4ea1-a55c-b084aa54a14f",
					"enabled": true,
					"removed": false,
					"ruleType": 1,
					"baseAttributePatch": "Type",
					"comparisonType": 3,
					"autoClean": false,
					"autocomplete": false,
					"type": 0,
					"value": "2da5334b-dc28-44ed-aecb-2287aaa0d1c2",
					"dataValueType": 10
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			// @override:
			onEntityInitialized: function () {				
				this.callParent(arguments);
				this.setCompanyDefaultValues();

				this.on("change:Company", function () {
					this.updateDetail({ "detail": "ClientCompanyDetail" });
				}, this);
			},

			// @override:
			save: function () {
				this.fillManagerInCompany();
				this.fillOwner();
				this.statusCheck();
				this.callParent(arguments);
			},

			setCompanyDefaultValues: function () {
				var companyId = this.get("Company") ? this.get("Company") : null;
				if (!companyId) return;

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Account"
				});

				esq.addColumn("Name");
				esq.addColumn("InsuranceCompany");

				esq.getEntity(companyId, function (result) {
					if (result.success) {
						const entity = result.entity;
						this.set("Name", entity.get("Name"));

						if (entity.get("InsuranceCompany" == this.get("Id"))) {
							this.set("DateFirstContract", new Date('1970-01-01Z00:00:00:000'));
						}
					}
				}, this);				
			},
			fillManagerInCompany: function () {
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});

				esq.getEntity("68531ff8-5298-4a27-ad9e-0c14983682f2", function (result) {
					if (result.success) {
						const entity = result.entity;
						this.set("ManagerCompany", { value: entity.Id, displayValue: entity.displayname });
					}
				}, this);
			},
			fillOwner: function () {
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});

				esq.getEntity("490e0f51-de40-40e2-ae72-422da3e2abe7", function (result) {
					if (result.success) {
						const entity = result.entity;
						this.set("Owner", { value: entity.Id, displayValue: entity.displayname });
					}
				}, this);
			},
			statusCheck: function () {
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contract"
				});

				var filter = this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL,
					"InsuranceCompanyLookup",
					this.get("Id")
				);

				esq.filters.addItem(filter);

				esq.addColumn("Status");

				esq.getEntityCollection(function (response) {
					if (response && response.success) {
						if (response.collection.collection.items.length > 0) {

							var isActive = false;

							response.collection.each(function (item) {
								if (item.get("Status").value == "6aa25248-10b2-4752-95d4-8fc0c167bd81") {
									isActive = true;
								}
							});

							if (isActive) {
								this.statusChange("c24ca521-86fc-4265-9eb2-07d855648f6b");
							}
							else if (!Active) {
								this.statusChange("efccef0a-cbb3-4f4f-bf59-8267e893d02a");
							}
						}
						else {
							this.statusChange("56a2a6ef-1cdb-4d92-8ff9-511c702d20ad");
						}
					}
				}, this);
			},
			statusChange: function (id) {
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "StatusInsuranceCompany"
				});

				esq.getEntity(id, function (result) {
					if (result.success) {
						const entity = result.entity;
						this.set("Status", { value: entity.Id, displayValue: entity.displayname });
					}
				}, this);
			},

			getClientCompanyFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.add("F1", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"[Contract:Client].InsuranceCompanyLookup",
					this.get("Id")
				));
				return filterGroup;
			}
		},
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
				"name": "Company",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Company"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ManagerCompany",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ManagerCompany"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DateFirstContract",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DateFirstContract"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "AccessPortal",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AccessPortal"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Indicator1f33c636-d88d-4253-a972-519155b71f18",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Indicatordda721b2-b206-4f24-8834-1a9d89f0e987",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 13,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Indicatorb53637e7-07ba-422c-9d85-44dd021aab8b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 18,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "TabMainInfoTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabMainInfoTabLabelTabCaption"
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
				"name": "ContractsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabMainInfoTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProposalDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabMainInfoTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientCompanyDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabMainInfoTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabMainInfoTabLabel",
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
			}
		]/**SCHEMA_DIFF*/
	};
});
