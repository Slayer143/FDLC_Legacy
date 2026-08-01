  define("MeetingModalModule", ["ModalBox", "css!BaseModalBoxMiniPageCSS"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.MeetingModalModule", {
		extend: "Terrasoft.BaseSchemaModule",
		alternateClassName: "Terrasoft.MeetingModalModule",
		createViewModel: function () {
			var viewModel = this.callParent(arguments);
			var parameters = this.parameters;
			if (parameters) {
				viewModel.set("DataFromMeetingModal", parameters?.dataFromMeetingModal);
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
			this.schemaName = "MeetingModalPage";
		},
		/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
		initHistoryState: Terrasoft.emptyFn,
	});
	return Terrasoft.MeetingModalModule;
});