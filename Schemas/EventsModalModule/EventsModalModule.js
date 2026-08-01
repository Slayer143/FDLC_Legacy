 define("EventsModalModule", ["ModalBox", "css!BaseModalBoxMiniPageCSS"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.EventsModalModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.EventsModalModule",
		createViewModel: function () {
			var viewModel = this.callParent(arguments);
			var parameters = this.parameters;
			if (parameters) {
				viewModel.set("UpdateGrid", parameters.updateGrid);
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
			this.schemaName = "EventsModalPage";
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
		initHistoryState: Terrasoft.emptyFn,
	});
	return Terrasoft.EventsModalModule;
});