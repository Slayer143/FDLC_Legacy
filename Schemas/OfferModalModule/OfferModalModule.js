   define("OfferModalModule", ["ModalBox", "css!BaseModalBoxMiniPageCSS"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.OfferModalModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.OfferModalModule",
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
			this.schemaName = "OfferModalPage";
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
		initHistoryState: Terrasoft.emptyFn,
	});
	return Terrasoft.OfferModalModule;
});