define("AccountSectionV2", ["CompaniesListHelper", "EnrichmentDataModuleMixin", "css!BaseEnrichmentSchemaCSS"],
	function () {
	return {
		entitySchemaName: "Account",
		attributes: {
			"EnrichedDataCount": {
				dataValueType: this.Terrasoft.DataValueType.INTEGER,
				value: 0
			},
			"EnrichmentOperationCode": {
				dataValueType: this.Terrasoft.DataValueType.TEXT,
				value: "CanEnrichAccountData"
			}
		},
		messages: {
			"HideEnrichmentDataModule": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"GetDetailId": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"ShowEnrichmentDataModule": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		mixins: {
			CompaniesListHelper: "Terrasoft.CompaniesListHelper",
			EnrichmentDataModuleMixin: "Terrasoft.EnrichmentDataModuleMixin"
        },
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			// @override
			init: function () {
				this.mixins.CompaniesListHelper.init.call(this);
				this.mixins.EnrichmentDataModuleMixin.init.call(this);
				this.callParent(arguments);
				this.set("UseStaticFolders", true);
			},
			// @override
			onEntityInitialized: function () {
				this.callParent(arguments);
				this.getEnrichedDataCount(this.onGetEnrichedDataCount, this);
			},
			// @override
			onSaved: function () {
				this.callParent(arguments);
				this.getEnrichedDataCount(this.onGetEnrichedDataCount, this);
			},

			// Copy with AccountPageV2 | EnrichmentDataModuleMixin
			onGetEnrichedDataCount: function (response) {
				if (response.success) {
					var selectResult = response.collection.getByIndex(0);
					var rowsCount = selectResult.get("Count");
					this.set("EnrichedDataCount", rowsCount);
				}
			},
			getEnrichedDataCountEsq: function () {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "AccountEnrichedData"
				});
				esq.addAggregationSchemaColumn("Id",
					this.Terrasoft.AggregationType.COUNT, "Count");
				esq.filters.addItem(esq.createColumnFilterWithParameter(Terrasoft.ComparisonType.EQUAL,
					"Account", this.get(this.primaryColumnName)));
				var notExistsFilter = this.Terrasoft.createNotExistsFilter(
					"[AccountCommunication:Number:Value].Id");
				var subFilter = esq.createFilter(Terrasoft.ComparisonType.EQUAL,
					"[AccountCommunication:Account:Account].Account", "Account");
				notExistsFilter.subFilters.addItem(subFilter);
				esq.filters.addItem(notExistsFilter);
				return esq;
			},

			// @override
			getSectionActions: function () {
				var actionMenuItems = this.callParent(arguments);
				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "onEnrichDataAllClick" },
					"Caption": { "bindTo": "Resources.Strings.EnrichData_All" }
				}));
				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "onEnrichDataSelectClick" },
					"Caption": { "bindTo": "Resources.Strings.EnrichData_Select" }
				}));
				return actionMenuItems;
			},

			onEnrichDataAllClick: function () {
				this.mixins.EnrichmentDataModuleMixin.loadEnrichmentModule.call(); // this.checkEnrichmentPermssions  is not function
			},
			onEnrichDataSelectClick: function () {
				this.loadEnrichmentModule(); // this.checkEnrichmentPermssions  is not function
            }
			/*
			 * EnrichmentDataModuleMixin
			 * SecurityUtilities
			 * StorageUtilities
			 * SystemOperationsPermissionsMixin
			 */
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
