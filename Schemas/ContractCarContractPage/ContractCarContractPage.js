define("ContractCarContractPage", [], function() {
	return {
		entitySchemaName: "ContractCarContract",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);

				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ContractCarContract"
				});

				insert.setParameterValue("ContractId", this.get("DefaultValues")[0].value, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("CarContractId", this.get("Id"), this.Terrasoft.DataValueType.GUID);

				insert.execute(function (result) {
					if (result.success) {
						window.open("/Nui/ViewModule.aspx#CardModuleV2/CarContract1Page/edit/" + this.get("Id"), "self");
					}					
				}, this);
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
