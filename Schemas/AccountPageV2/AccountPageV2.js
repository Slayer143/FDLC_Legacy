define("AccountPageV2", ["OsmMapsModule"], function () {
	return {
		entitySchemaName: "Account",
		messages: {
			/**
			 * @message GetMapsConfig.
			 * Gets maps module configuration.
			 */
			"GetMapsConfig": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			/**
			 * @message SetMapsConfig.
			 * Sets maps module configuration.
			 */
			"SetMapsConfig": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},

			/**
			 * @message GetCoordinates.
			 * Gets marker's coordinates.
			 */
			"GetCoordinates": {
				"mode": this.Terrasoft.MessageMode.PTP,
				"direction": this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"UpdateAccountAssetsDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateContactAnniversaryDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		attributes: {
			"City": {
				dependencies: [
					{
						columns: ["City"],
						methodName: "cityChange"
					}
				]
			},
			"Seat": {
				dependencies: [
					{
						columns: ["Seat"],
						methodName: "seatChange"
					}
				]
			},
			"MunicipalityNo": {
				dependencies: [
					{
						columns: ["MunicipalityNo"],
						methodName: "municipalityNoChange"
					}
				]
			},
		},
		modules: /**SCHEMA_MODULES*/{
			"Indicatore61c9002-7de0-4a5b-87de-4235a57b9ad2": {
				"moduleId": "Indicatore61c9002-7de0-4a5b-87de-4235a57b9ad2",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore61c9002-7de0-4a5b-87de-4235a57b9ad2",
							"recordId": "d46424a5-dd7f-446d-9e13-6b3eeda9cc2d",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatora90fdb4c-6d1e-40b6-b395-50a45ffd8e56": {
				"moduleId": "Indicatora90fdb4c-6d1e-40b6-b395-50a45ffd8e56",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatora90fdb4c-6d1e-40b6-b395-50a45ffd8e56",
							"recordId": "d46424a5-dd7f-446d-9e13-6b3eeda9cc2d",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator10c64ab7-034a-4451-b30a-021f491d8b00": {
				"moduleId": "Indicator10c64ab7-034a-4451-b30a-021f491d8b00",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator10c64ab7-034a-4451-b30a-021f491d8b00",
							"recordId": "d46424a5-dd7f-446d-9e13-6b3eeda9cc2d",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator97641b74-3673-4905-be12-9d13b06ad14e": {
				"moduleId": "Indicator97641b74-3673-4905-be12-9d13b06ad14e",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator97641b74-3673-4905-be12-9d13b06ad14e",
							"recordId": "d46424a5-dd7f-446d-9e13-6b3eeda9cc2d",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator62d899c1-b174-47ee-82ad-bc803eeedc4e": {
				"moduleId": "Indicator62d899c1-b174-47ee-82ad-bc803eeedc4e",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator62d899c1-b174-47ee-82ad-bc803eeedc4e",
							"recordId": "d46424a5-dd7f-446d-9e13-6b3eeda9cc2d",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore78f66a1-9b0c-4d44-8365-57eae0800281": {
				"moduleId": "Indicatore78f66a1-9b0c-4d44-8365-57eae0800281",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore78f66a1-9b0c-4d44-8365-57eae0800281",
							"recordId": "af987cc3-1a71-4b58-9039-910a5f72a181",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator424fd0cc-be9e-41a6-84b8-af3e8b1e345f": {
				"moduleId": "Indicator424fd0cc-be9e-41a6-84b8-af3e8b1e345f",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator424fd0cc-be9e-41a6-84b8-af3e8b1e345f",
							"recordId": "af987cc3-1a71-4b58-9039-910a5f72a181",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator9b0a4129-b0f2-4391-b6a6-30053ffe9a2e": {
				"moduleId": "Indicator9b0a4129-b0f2-4391-b6a6-30053ffe9a2e",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator9b0a4129-b0f2-4391-b6a6-30053ffe9a2e",
							"recordId": "af987cc3-1a71-4b58-9039-910a5f72a181",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatora61de1d4-3535-426a-87e9-28386471a739": {
				"moduleId": "Indicatora61de1d4-3535-426a-87e9-28386471a739",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatora61de1d4-3535-426a-87e9-28386471a739",
							"recordId": "af987cc3-1a71-4b58-9039-910a5f72a181",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"AccountAssetsDetail": {
				"schemaName": "AccountAssetsDetail",
				"entitySchemaName": "AccountAssets",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversary": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"ContractDetail": {
				"schemaName": "ContractDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail2cc2264e": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail082e8837": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"AccountDetail54ee696c": {
				"schemaName": "AccountDetail",
				"entitySchemaName": "Account",
				"filter": {
					"detailColumn": "ParentAccount",
					"masterColumn": "Id"
				}
			},
			"LeadsDetailc672b1df": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"ProductsDetail68e42d4d": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "ToWhomAccounts",
					"masterColumn": "Id"
				}
			},
			"ProposalDetailb6dff282": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail7bfcc548": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			},
			"ClientGiftsDetail3190344e": {
				"schemaName": "ClientGiftsDetail",
				"entitySchemaName": "ClientGifts",
				"filter": {
					"detailColumn": "ToWhomAccounts",
					"masterColumn": "Id"
				}
			},
			"OrdersDetail3a1b7fad": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"TabContractsTabLabel": {
				"199e1e8f-49f8-4f81-8fd1-22877cf4a38a": {
					"uId": "199e1e8f-49f8-4f81-8fd1-22877cf4a38a",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "03a75490-53e6-df11-971b-001d60e938c6",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Canton": {
				"37d16b56-55f8-49d6-b18d-6e82f227677e": {
					"uId": "37d16b56-55f8-49d6-b18d-6e82f227677e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "MunicipalityNo"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "MunicipalityNo"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			filterContacts: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
				filterGroup.add("PublicationAccountIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"SOGCPublication.Account",
					this.get("Id")
				));

				filterGroup.add("ContactAccountIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"[JobExperienceContact:Contact:Contact].EmployerName",
					this.get("Id")
				));

				return filterGroup;
			},

			onEntityInitialized: function () {
				this.callParent(arguments);
				this.changeLocation();
				this.contractCheck();
			},
			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("UpdateAccountAssetsDetail", function () {
					this.updateDetail({ "detail": "AccountAssetsDetail" });
				}, this, ["UpdateAccountAssetsDetail"]);
				this.sandbox.subscribe("UpdateContactAnniversaryDetail", function () {
					this.updateDetail({ "detail": "ContactAnniversary" });
				}, this, ["UpdateContactAnniversaryDetail"]);
			},
			contractCheck: function () {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contract"
				});

				esq.addColumn("Account");

				esq.filters.add("FilterId", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "Account", this.$Id));

				esq.getEntityCollection(function (result) {
					if (result.success && result.collection.getItems().length > 0) {
						this.set("Type", this.loadLookupDisplayValue("AccountType", "d44b9da2-53e6-df11-971b-001d60e938c6"));
					}
				}, this);
			},
			cityChange: function () {
				var city = this.get("City") ? this.get("City")?.displayValue : null;

				if (!city)
					return;

				this.set("ZIPTown", city);
			},
			seatChange: function () {
				var municipality = this.get("Seat") ? this.get("Seat") : null;

				if (!municipality)
					return;

				this.set("Municipality", municipality);
			},
			municipalityNoChange: function () {
				var municipalityNo = this.get("MunicipalityNo") ? this.get("MunicipalityNo") : null;

				if (!municipalityNo)
					return;

				this.set("MunicipalityNo", municipalityNo);
			},

			//region Methods: Private

			/**
			 * Gets maps module sandbox identifier.
			 * @private
			 * @return {String} Maps module sandbox identifier.
			 */
			getMapsModuleSandboxId: function () {
				var mapsModuleSandboxId = this.get("mapsModuleSandboxId");
				if (!mapsModuleSandboxId) {
					mapsModuleSandboxId = Ext.String.format("{0}_MapsModule{1}", this.sandbox.id,
						Terrasoft.generateGUID());
					this.set("mapsModuleSandboxId", mapsModuleSandboxId);
				}
				return mapsModuleSandboxId;
			},

			/**
			 * Updates map.
			 * @private
			 */
			updateMap: function () {
				this.set("GPSN", "");
				this.set("GPSE", "");
				this.changeLocation();
			},

			/**
			 * Finds country. May use region or city information.
			 * @private
			 * @return {Object} Country.
			 */
			findCountry: function () {
				var country = this.get("Country");
				if (country) {
					return country;
				}
				var region = this.get("Region");
				if (region && region.Country) {
					return region.Country;
				}
				var city = this.get("City");
				if (city && city.Country) {
					return city.Country;
				}
				return null;
			},

			/**
			 * Gets map container.
			 * @private
			 * @return {Object} Map container.
			 */
			getMapContainer: function () {
				return this.Ext.get("Map");
			},

			/**
			 * Gets map configuration for OSM module.
			 * @protected
			 * @return {Object} Map configuration for OSM module.
			 */
			getMapsConfig: function () {
				var mapsModuleSandboxId = this.getMapsModuleSandboxId();
				var country = this.findCountry();
				var city = this.get("City");
				var mapsConfig = {
					mapsData: [],
					renderTo: this.getMapContainer(),
					scope: this,
					mapsModuleSandboxId: mapsModuleSandboxId
				};
				var markerObject = {};
				if (country || city) {
					var region = this.get("Region");
					var street = this.get("Address");
					var gpsN = this.get("GPSN");
					var gpsE = this.get("GPSE");
					var zip = this.get("Zip");
					var countryValue = country && country.displayValue;
					var cityValue = city && city.displayValue;
					var regionValue = region && region.displayValue;
					markerObject.address = [street, cityValue, regionValue, countryValue, zip];
					markerObject.useDragMarker = true;
					if (gpsN && gpsE) {
						markerObject.address = gpsN + ", " + gpsE;
						markerObject.gpsN = gpsN;
						markerObject.gpsE = gpsE;
					}
				} else {
					markerObject.address = "0.0, 0.0";
					markerObject.gpsN = "0.0";
					markerObject.gpsE = "0.0";
					mapsConfig.mapsData.useCurrentUserLocation = true;
				}
				mapsConfig.mapsData.push(markerObject);
				return mapsConfig;
			},

			/**
			 * Changes location on the map.
			 * @private
			 */
			changeLocation: function () {
				var mapsConfig = this.getMapsConfig();
				this.sandbox.publish("SetMapsConfig", mapsConfig,
					[this.getMapsModuleSandboxId()]);
			},

			/**
			 * Loads maps module.
			 * @private
			 */
			loadMapsModule: function () {
				this.sandbox.loadModule("OsmMapsModule", {
					id: this.getMapsModuleSandboxId()
				});
			},

			//endregion

			//region Methods: Protected

			/**
			 * @inheritdoc Terrasoft.BasePageV2#subscribeSandboxEvents
			 * @overridden
			 * @protected
			 */
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				var mapsModuleSandboxId = this.getMapsModuleSandboxId();
				this.sandbox.subscribe("GetMapsConfig", function () {
					return this.getMapsConfig();
				}, this, [mapsModuleSandboxId]);
				this.sandbox.subscribe("GetCoordinates", function (coordinates) {
					var gpsN = coordinates.lat;
					var gpsE = coordinates.lng;
					this.saveAddressCoordinates(gpsN, gpsE);
				}, this, [mapsModuleSandboxId]);
			},

			//endregion

			//region Methods: Public

			/**
			 * Saves new coordinates.
			 * @param {Number} gpsN GPSN coordinate.
			 * @param {Number} gpsE GPSE coordinate.
			 */
			saveAddressCoordinates: function (gpsN, gpsE) {
				if (gpsN && gpsE) {
					this.set("GPSN", gpsN.toString());
					this.set("GPSE", gpsE.toString());
				}
			}
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "remove",
				"name": "EnrichmentButtonContainer"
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
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "merge",
				"name": "AccountType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3
					}
				}
			},
			{
				"operation": "insert",
				"name": "PrimaryContact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "PrimaryContact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Parent",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Parent"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Client",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "OldId",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "OldId",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "LOOKUPeb7509b4-fbe2-437a-9b5e-cbcafaa33c8d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ParentAccount",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "AccountPageGeneralTabContainerGroup2fbba8e8",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.AccountPageGeneralTabContainerGroup2fbba8e8GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "AccountPageGeneralTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "AccountPageGeneralTabContainerGroup2fbba8e8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Country",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Country"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Address",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Address",
					"enabled": true
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Region",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Region"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Zip",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Zip"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "City",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "City"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Fax",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Fax"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Code",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Code"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Municipality",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "Municipality"
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "MunicipalityNo",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "AccountPageGeneralTabContainerGridLayout79fcefff"
					},
					"bindTo": "MunicipalityNo",
					"enabled": true
				},
				"parentName": "AccountPageGeneralTabContainerGridLayout79fcefff",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "merge",
				"name": "CommonControlGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.CommonControlGroupGroupCaption"
					}
				}
			},
			{
				"operation": "insert",
				"name": "AccountCategory",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "AccountPageGeneralInfoBlock"
					},
					"bindTo": "AccountCategory"
				},
				"parentName": "AccountPageGeneralInfoBlock",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Phone",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "AccountPageGeneralInfoBlock"
					},
					"bindTo": "Phone"
				},
				"parentName": "AccountPageGeneralInfoBlock",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Industry",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "AccountPageGeneralInfoBlock"
					},
					"bindTo": "Industry"
				},
				"parentName": "AccountPageGeneralInfoBlock",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Web",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "AccountPageGeneralInfoBlock"
					},
					"bindTo": "Web"
				},
				"parentName": "AccountPageGeneralInfoBlock",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "merge",
				"name": "AlternativeName",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 3,
						"column": 0,
						"row": 2,
						"layoutName": "AccountPageGeneralInfoBlock"
					},
					"contentType": 0,
					"enabled": true
				}
			},
			{
				"operation": "insert",
				"name": "LegalForm",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "CategoriesControlGroupContainer"
					},
					"bindTo": "LegalForm",
					"labelConfig": {
						"caption": {
							"bindTo": "Resources.Strings.LegalForm49f4f4baa496479eb333851191c73b5bLabelCaption"
						}
					},
					"enabled": true,
					"contentType": 5
				},
				"parentName": "CategoriesControlGroupContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "AnnualRevenue",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0
					}
				}
			},
			{
				"operation": "move",
				"name": "AnnualRevenue",
				"parentName": "CategoriesControlGroupContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP87898988-43e4-4c95-847d-69462a858178",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "CategoriesControlGroupContainer"
					},
					"bindTo": "LanguageCantone",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "CategoriesControlGroupContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "merge",
				"name": "EmployeesNumber",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1
					}
				}
			},
			{
				"operation": "merge",
				"name": "SOGCPublicationsCount",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "CategoriesControlGroupContainer"
					}
				}
			},
			{
				"operation": "insert",
				"name": "AccountDetail54ee696c",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "AccountPageGeneralTabContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContactAnniversary",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "AccountPageGeneralTabContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail2cc2264e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "AccountPageGeneralTabContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "AccountPageGeneralTabContainerGroupd72b1f3b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.AccountPageGeneralTabContainerGroupd72b1f3bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "AccountPageGeneralTabContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "AccountPageGeneralTabContainerGridLayoutc542d2df",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "AccountPageGeneralTabContainerGroupd72b1f3b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING75daa2e7-b62f-49fb-80ca-971c912e76c0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "AccountPageGeneralTabContainerGridLayoutc542d2df"
					},
					"bindTo": "AdditionalInfo1",
					"enabled": true
				},
				"parentName": "AccountPageGeneralTabContainerGridLayoutc542d2df",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGcb70c7b4-dac6-4d44-b1bd-2ac53be179c1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "AccountPageGeneralTabContainerGridLayoutc542d2df"
					},
					"bindTo": "AdditionalInfo2",
					"enabled": true
				},
				"parentName": "AccountPageGeneralTabContainerGridLayoutc542d2df",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRINGc90e2abe-843e-4e01-b9b3-dfdf49d0566a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "AccountPageGeneralTabContainerGridLayoutc542d2df"
					},
					"bindTo": "AdditionalInfo3",
					"enabled": true
				},
				"parentName": "AccountPageGeneralTabContainerGridLayoutc542d2df",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING8db4fea8-5b31-40ee-9917-0dd1d429f73f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "AccountPageGeneralTabContainerGridLayoutc542d2df"
					},
					"bindTo": "AdditionalInfo4",
					"enabled": true
				},
				"parentName": "AccountPageGeneralTabContainerGridLayoutc542d2df",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "MapsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MapsTabLabelTabCaption"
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
				"name": "MapsAddressesTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MapsAddressesTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "MapsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MapsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "MapsAddressesTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AddressMapContainer",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 8,
						"column": 0,
						"row": 0,
						"layoutName": "MapsTabLabelGridLayout"
					},
					"id": "AddressMapContainer",
					"selectors": {
						"wrapEl": "#AddressMapContainer"
					},
					"itemType": 7,
					"items": [],
					"wrapClass": [
						"addressmap"
					]
				},
				"parentName": "MapsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Map",
				"values": {
					"itemType": 4,
					"moduleName": "MapsModule",
					"afterrender": {
						"bindTo": "loadMapsModule"
					},
					"afterrerender": {
						"bindTo": "loadMapsModule"
					},
					"classes": {
						"wrapClassName": "osm-maps-user-class"
					}
				},
				"parentName": "AddressMapContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabContractsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabContractsTabLabelTabCaption"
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
				"name": "ContractDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabContractsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabcadcf344TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcadcf344TabLabelTabCaption"
					},
					"items": [],
					"order": 6
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AccountAssetsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabcadcf344TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "TimelineTab",
				"values": {
					"order": 4
				}
			},
			{
				"operation": "move",
				"name": "TimelineTab",
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 4
			},
			{
				"operation": "merge",
				"name": "HistoryTabContainer",
				"values": {
					"order": 5
				}
			},
			{
				"operation": "move",
				"name": "HistoryTabContainer",
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail082e8837",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LeadsDetailc672b1df",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ProductsDetail68e42d4d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ProposalDetailb6dff282",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail7bfcc548",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ClientGiftsDetail3190344e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "OrdersDetail3a1b7fad",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTabContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "merge",
				"name": "SwissInformationTab",
				"values": {
					"order": 3
				}
			},
			{
				"operation": "merge",
				"name": "LegalForm",
				"values": {
					"labelConfig": {
						"caption": {
							"bindTo": "Resources.Strings.LegalFormLabelCaption"
						}
					}
				}
			},
			{
				"operation": "merge",
				"name": "ContactsAndStructureTabContainer",
				"values": {
					"order": 7
				}
			},
			{
				"operation": "merge",
				"name": "RelationshipTabContainer",
				"values": {
					"order": 8
				}
			},
			{
				"operation": "merge",
				"name": "NotesTabContainer",
				"values": {
					"order": 9
				}
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 10
				}
			},
			{
				"operation": "remove",
				"name": "AccountOwner"
			},
			{
				"operation": "remove",
				"name": "AccountWeb"
			},
			{
				"operation": "remove",
				"name": "AccountPhone"
			},
			{
				"operation": "remove",
				"name": "NewAccountCategory"
			},
			{
				"operation": "remove",
				"name": "AccountIndustry"
			},
			{
				"operation": "remove",
				"name": "Code"
			},
			{
				"operation": "remove",
				"name": "Ownership"
			},
			{
				"operation": "remove",
				"name": "AccountAnniversary"
			},
			{
				"operation": "move",
				"name": "AccountAddress",
				"parentName": "AccountPageGeneralTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "move",
				"name": "AccountOrganizationChart",
				"parentName": "ContactsAndStructureTabContainer",
				"propertyName": "items",
				"index": 2
			}
		]/**SCHEMA_DIFF*/
	};
});
