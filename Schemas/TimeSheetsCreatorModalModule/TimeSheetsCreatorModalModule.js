 define("TimeSheetsCreatorModalModule", ["ModalBox", "BaseSchemaModuleV2"],
	function () {
		Ext.define("Terrasoft.configuration.TimeSheetsCreatorModalModule", {
			extend: "Terrasoft.BaseSchemaModule",
			alternateClassName: "Terrasoft.TimeSheetsCreatorModalModule",
			
			generateViewContainerId: true,
			
			/**
			 * @overridden
			 */
			initSchemaName: function () {
				this.schemaName = "TimeSheetsCreatorModalPage";
			},
			
			/**
			 * @overridden
			 */
			createViewModel: function () {
				var viewModel = this.callParent(arguments);
				var parameters = this.parameters;
				if (parameters) {
					viewModel.set("Activity", parameters.activityId);
					viewModel.set("CallbackSandboxId", parameters.closeCallbackSandboxId);
				}
				return viewModel;
			},
			
			/**
			 * @overridden
			 */
			initHistoryState: Terrasoft.emptyFn,
		});
		return Terrasoft.TimeSheetsCreatorModalModule;
	});