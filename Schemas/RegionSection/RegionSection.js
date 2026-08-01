define("RegionSection", ["ConfigurationConstants", "MapsUtilities", "css!MapsModule"], function (ConfigurationConstants) {
	return {
		entitySchemaName: "Region",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		messages: {
			"CallGetRegionCounters": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},

			"OpenCard": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"GetMapsConfig": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"SetMapsConfig": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},

			"CloseMap": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"GetGpsData": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},

			"GetCurrentPosition": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},

			"CreateVisit": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateDetailFilter": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},

			"DropResult": {
				mode: this.Terrasoft.MessageMode.BROADCAST,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"UpdatePlaningDetailFilter": {
				mode: this.Terrasoft.MessageMode.BROADCAST,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},

			"GetRenderContainer": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			}
        },
		attributes: {
			"MapDataViewName": {
				dataValueType: this.Terrasoft.DataValueType.TEXT,
				value: "MapDataView"
			},
			"PreviousActiveViewName": {
				dataValueType: this.Terrasoft.DataValueType.TEXT
			},

			"isMapPanelVisible": {
				dataValueType: this.Terrasoft.DataValueType.BOOLEAN
			},

			"isGridPanelVisible": {
				dataValueType: this.Terrasoft.DataValueType.BOOLEAN
			},

			"IsSectionFiltersLoaded": {
				dataValueType: this.Terrasoft.DataValueType.BOOLEAN
			},

			"MapAddressType": {
				dataValueType: this.Terrasoft.DataValueType.CUSTOM_OBJECT,
				value: ConfigurationConstants.AddressTypes.Actual.value
			},
		},
		methods: {
			init: function () {
				this.sandbox.subscribe("OpenCard", function (config) {
					return this.openCardInChain(config);
				}, this, []);
				this.on("change:isMapPanelVisible", this.onMapPanelVisibleChanged, this);
				//this.on("change:isGridPanelVisible", this.onGridPanelVisibleChanged, this);
				//this.on("change:IsSectionFiltersLoaded", this.onSectionFiltersLoadedChanged, this);
				this.callParent(arguments);
			},

			onGetRegionCountersButtonClick: function () {
				this.sandbox.publish("CallGetRegionCounters", null, ["CallGetRegionCounters"]);
			},

			getDefaultDataViews: function () {
				var baseDataViews = this.callParent();
				baseDataViews.MapDataView = {
					index: 1,
					name: "MapDataView",
					caption: this.get("Resources.Strings.MapHeader"),
					hint: this.get("Resources.Strings.VisitMapDataViewHint"),
					icon: this.get("Resources.Images.MapDataViewIcon")
				};
				baseDataViews.GridDataView.index = 0;
				baseDataViews.AnalyticsDataView.index = 2;
				return baseDataViews;
			},

			loadMapDataView: function () {
				var isSectionFiltersLoaded = this.get("IsSectionFiltersLoaded");
				this.set("isMapDataView", true);
				this.set("isMapPanelVisible", true);
				this.set("isGridPanelVisible", isSectionFiltersLoaded);
			},

			loadMap: function () {
				var uniqueMapsId = Terrasoft.generateGUID();
				var mapsModuleSandboxId = this.sandbox.id + "_MapsModule" + uniqueMapsId;
				this.set("mapsModuleSandboxId", mapsModuleSandboxId);
				var mapsConfig = {
					mapsData: [],
					renderTo: this.Ext.get("Map"),
					scope: this,
					mapsModuleSandboxId: mapsModuleSandboxId
				};
				this.sandbox.subscribe("GetMapsConfig", function () {
					return mapsConfig;
				}, this, [mapsModuleSandboxId]);
				this.sandbox.subscribe("CloseMap", function () {
					this.set("isMapPanelVisible", false);
				}, this, [mapsModuleSandboxId]);
				this.sandbox.loadModule("FieldForceMapsModule", {
					id: mapsModuleSandboxId,
					keepAlive: true
				});
			},

			isMapDataView: function () {
				return (this.get("ActiveViewName") === "MapDataView");
			},

			isMapVisible: function () {
				return (this.isMapDataView() && this.get("isMapPanelVisible") && !this.get("IsCardVisible"));
			},

			onMapPanelVisibleChanged: function (model, value) {
				this.updateMapEditStyle(value, "map-hidden");
			},

			updateMapEditStyle: function (visible, cls) {
				var schema = this.Ext.get(this.name + "Container");
				if (!schema) {
					return;
				}
				if (visible) {
					schema.removeCls(cls);
				} else {
					schema.addCls(cls);
				}
			},

			destroy: function () {
				this.un("change:isMapPanelVisible", this.onMapPanelVisibleChanged, this);
				//this.un("change:isGridPanelVisible", this.onGridPanelVisibleChanged, this);
				//this.un("change:IsSectionFiltersLoaded", this.onSectionFiltersLoadedChanged, this);
				this.callParent(arguments);
			},

			onRender: function () {
				this.callParent(arguments);
				this.Ext.dd.DragDropManager.mode = 0;
				var isMapDataView = this.isMapDataView();
				if (!isMapDataView) {
					return;
				}
				var isMapPanelVisible = this.get("isMapPanelVisible");
				this.updateMapEditStyle(isMapPanelVisible, "map-hidden");
				var isGridPanelVisible = this.get("isGridPanelVisible");
				this.updateMapEditStyle(isGridPanelVisible, "grid-hidden");
			},
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "MapDataView",
				"parentName": "CardContainer",
				"propertyName": "items",
				"values": {
					"id": "RegionSectionMap",
					"selectors": { "wrapEl": "#RegionSectionMap" },
					"itemType": this.Terrasoft.ViewItemType.CONTAINER,
					"visible": { "bindTo": "isMapDataView" },
					"items": []
				},
				"wrapClass": ["section", "left-el"]
			},
			{
				"operation": "insert",
				"name": "MapContainer",
				"parentName": "DataViewsContainer",
				"propertyName": "items",
				"values": {
					"id": "MapContainer",
					"selectors": { "wrapEl": "#MapContainer" },
					"itemType": this.Terrasoft.ViewItemType.CONTAINER,
					"visible": { "bindTo": "isMapVisible" },
					"items": [],
					"wrapClass": ["map"]
				}
			},
			{
				"operation": "insert",
				"parentName": "MapContainer",
				"propertyName": "items",
				"name": "Map",
				"values": {
					"itemType": this.Terrasoft.ViewItemType.MODULE,
					"moduleName": "MapsModule",
					"afterrender": { bindTo: "loadMap" },
					"afterrerender": { bindTo: "loadMap" },
					"classes": { "wrapClassName": "map-content" }
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
