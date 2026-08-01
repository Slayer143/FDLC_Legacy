define("MailPage", ["ConfigurationConstants", "FDLCConstants"], function (ConfigurationConstants, FDLCConstants) {
	return {
		entitySchemaName: "Activity",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			init: function () {
				if (location.hash.includes("new"))
					this.set("Operation", Terrasoft.ConfigurationEnums.CardOperation.ADD);

				this.callParent(arguments);

				if (this.isAddMode()) {
					this.setInitialColumnValues();
                }
			},

			saveEntity: function () {
				this.set("ActivityCategory", {
					value: FDLCConstants.ActivityCategory.Email,
					displayValue: "Email"
				});
				this.set("Type", {
					value: FDLCConstants.ActivityType.Email,
					displayValue: "Email"
				});
				this.callParent(arguments);
            },

			setInitialColumnValues: function () {
				this.set("Id", Terrasoft.generateGUID());
            },

			getAddButtonMenuVisible: function () {
				return false;
            }
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
