define("BrokerageRatesPage", [], function() {
	return {
		entitySchemaName: "BrokerageRates",
		attributes: {},
		messages: {
			"BrokerageMatrixRenderMsg": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"BrokerageMatrixVisibleMsg": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "BrokerageRatesFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "BrokerageRates"
				}
			},
			"BrokerageRateMatrixDetail": {
				"schemaName": "BrokerageRateMatrixDetail",
				"entitySchemaName": "BrokerageRateMatrix",
				"filter": {
					"detailColumn": "BrokerageRate",
					"masterColumn": "Id",
				},
				"filterMethod": "getBrokerageRateMatrixFilter"
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			// @override:
			onEntityInitialized: function () {
				this.callParent(arguments);
				this.on("change:InsuranceCompany", function () {
					this.hideBrokerageMatrix();
					this.updateDetail({ "detail": "BrokerageRateMatrixDetail" });
				}, this);
				this.on("change:PeriodStart", function () {
					this.hideBrokerageMatrix();
					this.updateDetail({ "detail": "BrokerageRateMatrixDetail" });
				}, this);
				this.on("change:PeriodEnd", function () {
					this.hideBrokerageMatrix();
					this.updateDetail({ "detail": "BrokerageRateMatrixDetail" });
				}, this);
			},

			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("BrokerageMatrixRenderMsg", function () {
					this.hideBrokerageMatrix();
				}, this, ["BrokerageMatrixRenderMsg"]);
			},

			getBrokerageRateMatrixFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
				filterGroup.add("F1", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "InsuranceCompany", this.get("InsuranceCompany")));
				filterGroup.add("F2", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "PeriodStart", this.get("PeriodStart")));
				filterGroup.add("F3", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "PeriodEnd", this.get("PeriodEnd")));
				return filterGroup;
            },
			hideBrokerageMatrix: function () {
				let company = this.get("InsuranceCompany") ? this.get("InsuranceCompany") : null;
				let startDate = this.get("PeriodStart") ? this.get("PeriodStart") : null;
				let endDate = this.get("PeriodEnd") ? this.get("PeriodEnd") : null;
				let isVisible = endDate && startDate && company ? true : false;
				this.sandbox.publish("BrokerageMatrixVisibleMsg", {
					isVisible: isVisible,
					InsuranceCompany: company,
					PeriodStart: startDate,
					PeriodEnd: endDate
				}, ["BrokerageMatrixVisibleMsg"]);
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
				"name": "InsuranceCompany",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "InsuranceCompany",
					"isRequired": true,
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CreatedBy",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "CreatedBy"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PeriodStart",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"isRequired": true,
					"bindTo": "PeriodStart"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "PeriodEnd",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"isRequired": true,
					"bindTo": "PeriodEnd"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "GKIwner",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "GKIwner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContactPerson",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ContactPerson",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Active",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "Active",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelTabCaption"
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
				"name": "BrokerageRateMatrixDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup90e847d2",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup90e847d2GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutdc2e9499",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup90e847d2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniAII",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutdc2e9499"
					},
					"bindTo": "PrestazioniAII",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutdc2e9499",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroAII",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutdc2e9499"
					},
					"bindTo": "AltroAII",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutdc2e9499",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup91058711",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup91058711GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutaf056598",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup91058711",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniLAINF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutaf056598"
					},
					"bindTo": "PrestazioniLAINF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutaf056598",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroLAINF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutaf056598"
					},
					"bindTo": "AltroLAINF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutaf056598",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupca6379f6",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupca6379f6GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutc602d809",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupca6379f6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PersonaleColl",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc602d809"
					},
					"bindTo": "PersonaleColl",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc602d809",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "QuadriColl",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc602d809"
					},
					"bindTo": "QuadriColl",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc602d809",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndipendentiColl",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc602d809"
					},
					"bindTo": "IndipendentiColl",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc602d809",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AltroColl",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc602d809"
					},
					"bindTo": "AltroColl",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc602d809",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup597f5a1b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup597f5a1bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutd04d8a74",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup597f5a1b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniAIG",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd04d8a74"
					},
					"bindTo": "PrestazioniAIG",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd04d8a74",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroAIG",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd04d8a74"
					},
					"bindTo": "AltroAIG",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd04d8a74",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupa3100b32",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupa3100b32GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout396772d6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupa3100b32",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout396772d6"
					},
					"bindTo": "AltroRD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout396772d6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupd505e557",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupd505e557GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoute99b6f7b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupd505e557",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniAVZ",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoute99b6f7b"
					},
					"bindTo": "PrestazioniAVZ",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute99b6f7b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroAVZ",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoute99b6f7b"
					},
					"bindTo": "AltroAVZ",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute99b6f7b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup441b7567",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup441b7567GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout5667ba35",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup441b7567",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniAVI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout5667ba35"
					},
					"bindTo": "PrestazioniAVI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout5667ba35",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroAVI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout5667ba35"
					},
					"bindTo": "AltroAVI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout5667ba35",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup2e1c8940",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup2e1c8940GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup2e1c8940",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RCCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "RCCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "AltroCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PerditaPerIterruzioneDesercizioCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "PerditaPerIterruzioneDesercizioCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "RotturaVetriCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "RotturaVetriCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "FurtoCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "FurtoCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "IncendioCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "IncendioCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "DanniCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabcaf03072TabLabelGridLayoute501bbf2"
					},
					"bindTo": "DanniCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute501bbf2",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup365a64ca",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup365a64caGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup365a64ca",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DanniCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc62125c2"
					},
					"bindTo": "DanniCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DanniCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc62125c2"
					},
					"bindTo": "FurtoCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IncendioCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc62125c2"
					},
					"bindTo": "IncendioCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "RCCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc62125c2"
					},
					"bindTo": "RCCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AltroCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc62125c2"
					},
					"bindTo": "AltroCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "RotturaVetriCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoutc62125c2"
					},
					"bindTo": "RotturaVetriCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutc62125c2",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup8970016c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup8970016cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout2ae04808",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup8970016c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniCO",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout2ae04808"
					},
					"bindTo": "PrestazioniCO",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout2ae04808",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroCO",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout2ae04808"
					},
					"bindTo": "AltroCO",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout2ae04808",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup6fa9d850",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup6fa9d850GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout7971fe9e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup6fa9d850",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComplementareLAINF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout7971fe9e"
					},
					"bindTo": "ComplementareLAINF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout7971fe9e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EccendetarioLAINF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout7971fe9e"
					},
					"bindTo": "EccendetarioLAINF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout7971fe9e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AltroAIC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout7971fe9e"
					},
					"bindTo": "AltroAIC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout7971fe9e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup19a0c656",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup19a0c656GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout07cfeec8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup19a0c656",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniGD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout07cfeec8"
					},
					"bindTo": "PrestazioniGD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout07cfeec8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroGD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout07cfeec8"
					},
					"bindTo": "AltroGD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout07cfeec8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup40482a32",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup40482a32GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutfed6c4dd",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup40482a32",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniIETI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutfed6c4dd"
					},
					"bindTo": "PrestazioniIETI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutfed6c4dd",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroIETI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutfed6c4dd"
					},
					"bindTo": "AltroIETI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutfed6c4dd",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupf7ff28df",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupf7ff28dfGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout97bab71f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupf7ff28df",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DanniCMD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout97bab71f"
					},
					"bindTo": "DanniCMD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout97bab71f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IncendioCMD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout97bab71f"
					},
					"bindTo": "IncendioCMD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout97bab71f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FurtoCMD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout97bab71f"
					},
					"bindTo": "FurtoCMD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout97bab71f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "RotturaVetriCMD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout97bab71f"
					},
					"bindTo": "RotturaVetriCMD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout97bab71f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AltroCMD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout97bab71f"
					},
					"bindTo": "AltroCMD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout97bab71f",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "RCPrivataCMD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout97bab71f"
					},
					"bindTo": "RCPrivataCMD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout97bab71f",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup75724c84",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup75724c84GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout6dd339ab",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup75724c84",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniIT",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout6dd339ab"
					},
					"bindTo": "PrestazioniIT",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout6dd339ab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroIT",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout6dd339ab"
					},
					"bindTo": "AltroIT",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout6dd339ab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup4e2e93ac",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup4e2e93acGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout177c2bab",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup4e2e93ac",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniTM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout177c2bab"
					},
					"bindTo": "PrestazioniTM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout177c2bab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroTM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout177c2bab"
					},
					"bindTo": "AltroTM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout177c2bab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup5531a832",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup5531a832GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 17
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout36e326d1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup5531a832",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniPG",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout36e326d1"
					},
					"bindTo": "PrestazioniPG",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout36e326d1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroPG",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout36e326d1"
					},
					"bindTo": "AltroPG",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout36e326d1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AssistenzaPG",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout36e326d1"
					},
					"bindTo": "AssistenzaPG",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout36e326d1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup14ab7821",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup14ab7821GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 18
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutaf93acaa",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup14ab7821",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniRCD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutaf93acaa"
					},
					"bindTo": "PrestazioniRCD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutaf93acaa",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRCD",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutaf93acaa"
					},
					"bindTo": "AltroRCD",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutaf93acaa",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup8d6c4038",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup8d6c4038GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 19
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout3dfd7216",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup8d6c4038",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniRCA",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout3dfd7216"
					},
					"bindTo": "PrestazioniRCA",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout3dfd7216",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRCA",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout3dfd7216"
					},
					"bindTo": "AltroRCA",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout3dfd7216",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup348bd7c7",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup348bd7c7GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 20
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutded424c3",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup348bd7c7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniRCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutded424c3"
					},
					"bindTo": "PrestazioniRCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutded424c3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRCI",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutded424c3"
					},
					"bindTo": "AltroRCI",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutded424c3",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupe28b6ab0",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupe28b6ab0GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 21
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoute11b460f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupe28b6ab0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniRCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoute11b460f"
					},
					"bindTo": "PrestazioniRCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute11b460f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRCC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoute11b460f"
					},
					"bindTo": "AltroRCC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoute11b460f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup5122d761",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup5122d761GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 22
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayouta65994f5",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup5122d761",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniRCP",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayouta65994f5"
					},
					"bindTo": "PrestazioniRCP",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayouta65994f5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRCP",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayouta65994f5"
					},
					"bindTo": "AltroRCP",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayouta65994f5",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupd6a92cc8",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupd6a92cc8GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 23
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout7fe45ba1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupd6a92cc8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniRCProf",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout7fe45ba1"
					},
					"bindTo": "PrestazioniRCProf",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout7fe45ba1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroRCProf",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout7fe45ba1"
					},
					"bindTo": "AltroRCProf",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout7fe45ba1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroupaefe9460",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroupaefe9460GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 24
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout4b4b67f0",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroupaefe9460",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniTA",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout4b4b67f0"
					},
					"bindTo": "PrestazioniTA",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout4b4b67f0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroTA",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout4b4b67f0"
					},
					"bindTo": "AltroTA",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout4b4b67f0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup0b86614b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup0b86614bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 25
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout04c86996",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup0b86614b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniTF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout04c86996"
					},
					"bindTo": "PrestazioniTF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout04c86996",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroTF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout04c86996"
					},
					"bindTo": "AltroTF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout04c86996",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup0e542b87",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup0e542b87GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 26
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout8d59b448",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup0e542b87",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniTU",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout8d59b448"
					},
					"bindTo": "PrestazioniTU",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout8d59b448",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroTU",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout8d59b448"
					},
					"bindTo": "AltroTU",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout8d59b448",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup853563fc",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup853563fcGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 27
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutd525e225",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup853563fc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BaseLC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd525e225"
					},
					"bindTo": "BaseLC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd525e225",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComplementareLC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd525e225"
					},
					"bindTo": "ComplementareLC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd525e225",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IncendioLC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd525e225"
					},
					"bindTo": "IncendioLC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd525e225",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AltroLC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd525e225"
					},
					"bindTo": "AltroLC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd525e225",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "RCMaitreLC",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd525e225"
					},
					"bindTo": "RCMaitreLC",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd525e225",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup5f96a3f8",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup5f96a3f8GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 28
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout23164fd1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup5f96a3f8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ResponsabilitaVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "ResponsabilitaVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CascoVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "CascoVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CascoParVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "CascoParVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "OccupantiVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "OccupantiVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AssistenzaVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "AssistenzaVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "AltroVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "AltroVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ProtezioneVF",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabcaf03072TabLabelGridLayout23164fd1"
					},
					"bindTo": "ProtezioneVF",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23164fd1",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup1ce35b9b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup1ce35b9bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 29
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup1ce35b9b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ResponsabilitaVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "ResponsabilitaVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CascoVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "CascoVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CascoParVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "CascoParVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "OccupantiVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "OccupantiVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AssistenzaVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "AssistenzaVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "AltroVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "AltroVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ProtezioneVM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabcaf03072TabLabelGridLayoutd7ce1012"
					},
					"bindTo": "ProtezioneVM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayoutd7ce1012",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup9dac6f66",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup9dac6f66GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 30
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup9dac6f66",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DanniCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "DanniCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DanniMobCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "DanniMobCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FurtoCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "FurtoCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FurtoMobMV",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "FurtoMobMV",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "RCCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "RCCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "RCMovCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "RCMovCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "IncendioCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "IncendioCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "IncendioMobCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "IncendioMobCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "RotturaCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "RotturaCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "RotturaMobCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "RotturaMobCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "AltroCM",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tabcaf03072TabLabelGridLayout23bd87ad"
					},
					"bindTo": "AltroCM",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout23bd87ad",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup097c5328",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup097c5328GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 31
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup097c5328",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ResponsabilitaCR",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout9cef2bfa"
					},
					"bindTo": "ResponsabilitaCR",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ProtezioneCR",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout9cef2bfa"
					},
					"bindTo": "ProtezioneCR",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GestioneCR",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout9cef2bfa"
					},
					"bindTo": "GestioneCR",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProprioCR",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabcaf03072TabLabelGridLayout9cef2bfa"
					},
					"bindTo": "ProprioCR",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "InterruzioneCR",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout9cef2bfa"
					},
					"bindTo": "InterruzioneCR",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "AltroCR",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabcaf03072TabLabelGridLayout9cef2bfa"
					},
					"bindTo": "AltroCR",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout9cef2bfa",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGroup941ee588",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabcaf03072TabLabelGroup941ee588GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabcaf03072TabLabel",
				"propertyName": "items",
				"index": 32
			},
			{
				"operation": "insert",
				"name": "Tabcaf03072TabLabelGridLayout064b68fa",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabcaf03072TabLabelGroup941ee588",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PrestazioniGA",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout064b68fa"
					},
					"bindTo": "PrestazioniGA",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout064b68fa",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AltroGA",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabcaf03072TabLabelGridLayout064b68fa"
					},
					"bindTo": "AltroGA",
					"enabled": true
				},
				"parentName": "Tabcaf03072TabLabelGridLayout064b68fa",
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
