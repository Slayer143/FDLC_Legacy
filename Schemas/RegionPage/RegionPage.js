define("RegionPage", ["ServiceHelper", "OsmMapsModule"], function (ServiceHelper, OsmMapsModule) {
    return {
        entitySchemaName: "Region",
        attributes: {
            "Contact": {
                dependencies: [
                    {
                        columns: ["Contact"],
                        methodName: "onContactChange"
                    }
                ]
            }
        },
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

            "CallGetRegionCounters": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.SUBSCRIBE
            }
        },
        modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
        details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "RegionFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Region"
				}
			},
			"ContactDetailGeneral": {
				"schemaName": "ContactDetail",
				"entitySchemaName": "Contact",
				"filter": {
					"detailColumn": "City.Name",
					"masterColumn": "ComuneName"
				}
			},
			"AccountDetailGeneral": {
				"schemaName": "AccountDetail",
				"entitySchemaName": "Account",
				"filter": {
					"detailColumn": "Seat",
					"masterColumn": "ComuneName"
				}
			},
			"ClientDetailGeneral": {
				"schemaName": "ClientDetail",
				"entitySchemaName": "Client",
				"filterMethod": "getClientDetailGeneralFilter"
			},
			"InsuredEstateDetailGeneral": {
				"schemaName": "InsuredEstateDetail",
				"entitySchemaName": "InsuredEstate",
				"filter": {
					"detailColumn": "Seat",
					"masterColumn": "ComuneName"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Region",
					"masterColumn": "Id"
				}
			},
			"ContactInSOGCPublicationDetail": {
				"schemaName": "ContactInSOGCPublicationSharesDetail",
				"entitySchemaName": "ContactInSOGCPublication",
				"filter": {
					"detailColumn": "SOGCPublication.Account.City.Name",
					"masterColumn": "ComuneName"
				}
			}
		}/**SCHEMA_DETAILS*/,
        businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
        methods: {
            onGetRegionCountersButtonClick: function () {
                config = {
                    serviceName: "RegionsCountersControlService",
                    methodName: "ProcessRegionCounterFields",
                    data: {
                        regionId: this.get("Id"),
                        comuneName: this.get("ComuneName")
                    },
                    callback: function (response) {
                        if (response.ProcessRegionCounterFieldsResult.IsSuccess) {
                            Terrasoft.showMessage(response.ProcessRegionCounterFieldsResult.Response);
                            this.reloadEntity();
                        }
                        else
                            Terrasoft.showErrorMessage(response.ProcessRegionCounterFieldsResult.Response);
                    },
                    scope: this
                }

                ServiceHelper.callService(config);
            },

            getActions: function () {
                var actionMenuItems = this.callParent(arguments);

                actionMenuItems.addItem(this.getButtonMenuItem({
                    "Click": { "bindTo": "onGetRegionCountersButtonClick" },
                    "Tag": "onGetRegionCountersButtonClick",
                    "Caption": { "bindTo": "Resources.Strings.GetRegionCountersButtonCaption" }
                }));

                return actionMenuItems;
            },

            onEntityInitialized: function () {
                this.callParent(arguments);
            },

            getClientDetailGeneralFilter: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                if (!this.get("ComuneName")) {
                    filterGroup.add("AccountFilter", Terrasoft.createColumnIsNullFilter("Id"));
                }
                else {
                    filterGroup.add("AccountFilter", Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL, "Account.Seat", this.get("ComuneName")));
                    filterGroup.add("ContactFilter", Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL, "Contact.City.Name", this.get("ComuneName")));
                }

                return filterGroup;
            },

            onContactChange: function () {
                console.log(this.get("Contact"));
                console.log(this.get("Contact").Id);


                var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "Contact"
                });

                esq.addColumn("CityId");
                esq.addColumn("City");

                esq.getEntity(this.get("Contact").Id, function (result) {
                    if (result.success) {
                        const entity = result.entity;

                        console.log(entity.get("CityId"));

                        this.set("City", entity.get("CityId"));
                    }
                }, this);
            },
            contactsInTheRegionDetailFilter: function () {
                var distrettoName = this.get("DistrettoName");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.add("ContactFilter", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "City.Name", distrettoName));

                return filterGroup;
            },
            clientsInTheRegionDetailFilter: function () {
                var distrettoName = this.get("DistrettoName");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = this.Terrasoft.LogicalOperatorType.AND;
                filterGroup.add("Seat", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Account.Seat", distrettoName));
                filterGroup.add("City", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Contact.City.Name", distrettoName));

                return filterGroup;
            },
            contractsInTheRegionDetailFilter: function () {
                var distrettoName = this.get("DistrettoName");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = this.Terrasoft.LogicalOperatorType.AND;
                filterGroup.add("Seat", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Client.Account.Seat", distrettoName));
                filterGroup.add("City", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Client.Contact.City.Name", distrettoName));

                return filterGroup;
            },
            accountsInTheRegionDetailFilter: function () {
                var distrettoName = this.get("DistrettoName");

                var filterGroup = new this.Terrasoft.createFilterGroup();
                filterGroup.add("AccountFilter", this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL, "Seat", distrettoName));

                return filterGroup;
            },

            subscribeSandboxEvents: function () {
                this.callParent(arguments);

                this.sandbox.subscribe("CallGetRegionCounters", function () {
                    return this.onGetRegionCountersButtonClick();
                }, this, ["CallGetRegionCounters"]);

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
            },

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
					var region = this.get("City").Region;
                    var street = "";
                    var gpsN = this.get("GPSN");
                    var gpsE = this.get("GPSE");
                    var zip = "";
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
					"bindTo": "Name"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComuneName",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ComuneName"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DistrettoName",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "DistrettoName"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "City5ab3b2a5-a821-456a-83e5-07840ff867a7",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "City",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "FLOATf7f21005-71cc-4a33-9083-3176c4160be0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ComunePopulationNumber",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Status",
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
				"name": "NumberOfClients6fa00819-250f-4448-9317-540f374b8fdf",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "NumberOfClients",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "GPSEc059ae42-7f3f-4ed2-ae7a-d1be30f9d566",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "GPSE"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "GPSN5ce53afa-9a82-4bf0-9e7a-f023d1e222c7",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "GPSN"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "NumberOfAccountsf93d08f5-aae5-4877-9e51-5615d5eb3f96",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "NumberOfAccounts",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NumberOfContacts7ccdc3ff-915b-4bb9-9a7c-1cba9fe78d3e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "NumberOfContacts",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NumberOfInsuredEstate31606d0b-eaac-48da-ba65-df386bec947e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "NumberOfInsuredEstate",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NumberOfOpportunitiesf589a93c-3520-443b-843e-b4c7df381860",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "NumberOfOpportunities",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TabGeneralInfoTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabGeneralInfoTabLabelTabCaption"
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
				"name": "ContactDetailGeneral",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabGeneralInfoTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AccountDetailGeneral",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabGeneralInfoTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientDetailGeneral",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabGeneralInfoTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "InsuredEstateDetailGeneral",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabGeneralInfoTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabGeneralInfoTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ContactInSOGCPublicationDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabGeneralInfoTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "MapTabLabel",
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
				"name": "MapTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.MapTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "MapTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MapTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "MapTabLabelGroup",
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
						"layoutName": "MapTabLabelGridLayout"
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
				"parentName": "MapTabLabelGridLayout",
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
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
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
					"order": 3
				}
			}
		]/**SCHEMA_DIFF*/
    };
});
