define("OpportunityModalModule", ["ModalBox", "css!BaseModalBoxMiniPageCSS"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.OpportunityModalModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.OpportunityModalModule",
		createViewModel: function () {
			var viewModel = this.callParent(arguments);
			var parameters = this.parameters;
			if (parameters) {
			}
			return viewModel;
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#generateViewContainerId
			* @overridden
			*/
		generateViewContainerId: false,
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initSchemaName
			* @overridden
			*/
		initSchemaName: function() {
			this.schemaName = "OpportunityModalPage";
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
		initHistoryState: Terrasoft.emptyFn,
	});
	return Terrasoft.OpportunityModalModule;
});