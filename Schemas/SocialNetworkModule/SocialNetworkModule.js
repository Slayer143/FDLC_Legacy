define("SocialNetworkModule", ["ModalBox", "BaseSchemaModuleV2"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.SocialNetworkModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.SocialNetworkModule",
		createViewModel: function () {
			var viewModel = this.callParent(arguments);
			var parameters = this.parameters;
			if (parameters) {
				viewModel.set("SocialNetwork", parameters?.socialNetwork);
				viewModel.set("OpenWindow", parameters?.openWindow);
				viewModel.set("DataFromContactModal", parameters?.dataFromContactModule);
				viewModel.set("ContactId", parameters?.contactId);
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
			this.schemaName = "SocialNetworkModalPage";
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
		initHistoryState: Terrasoft.emptyFn,
	});
	return Terrasoft.SocialNetworkModule;
});