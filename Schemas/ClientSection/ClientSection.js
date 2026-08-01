define("ClientSection", [], function() {
	return {
		entitySchemaName: "Client",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			init: function () {
				this.callParent(arguments);
				this.set("UseStaticFolders", true);
            }
		}
	};
});
