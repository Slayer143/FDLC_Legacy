define("PortalManagerModule", ["BaseSchemaModuleV2"], function() {

	Ext.define("Terrasoft.configuration.PortalManagerModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.PortalManagerModule",

		useHistoryState: false,

		initSchemaName: function() {
			this.schemaName = "PortalManagerSchema";
		}
	});
	return Terrasoft.PortalManagerModule;
});
