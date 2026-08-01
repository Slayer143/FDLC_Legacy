define("AccountModalModule", ["ModalBox", "css!BaseModalBoxMiniPageCSS"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.AccountModalModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.AccountModalModule",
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
			this.schemaName = "AccountModalPage";
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
		initHistoryState: Terrasoft.emptyFn,
	});
	return Terrasoft.AccountModalModule;
});