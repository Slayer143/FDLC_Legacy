define("EmployeeInTeamModalModule", ["ModalBox", "css!BaseModalBoxMiniPageCSS"],
	function (ModalBox) {
		Ext.define("Terrasoft.configuration.EmployeeInTeamModalModule", {
			extend: "Terrasoft.BaseSchemaModule",
			alternateClassName: "Terrasoft.EmployeeInTeamModalModule",
			createViewModel: function () {
				var viewModel = this.callParent(arguments);
				var parameters = this.parameters;
				if (parameters) {
					viewModel.set("TeamsId", parameters?.teamsId);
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
			initSchemaName: function () {
				this.schemaName = "EmployeeInTeamModalPage";
			},
			/**
			* @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			* @overridden
			*/
			initHistoryState: Terrasoft.emptyFn,
		});
		return Terrasoft.EmployeeInTeamModalModule;
});