define("ContactPropertyModalPageModule", ["ModalBox", "BaseSchemaModuleV2", "css!BaseModalBoxMiniPageCSS"],
    function () {
        Ext.define("Terrasoft.configuration.ContactPropertyModalPageModule", {
            extend: "Terrasoft.BaseSchemaModule",
            alternateClassName: "Terrasoft.ContactPropertyModalPageModule",
            createViewModel: function () {
                var viewModel = this.callParent(arguments);
                var parameters = this.parameters;
                if (parameters) {
                    viewModel.set("MasterRecordId", parameters.recordId);
                    viewModel.set("CallbackSandboxId", parameters.closeCallbackSandboxId);
                }
                return viewModel;
            },
            generateViewContainerId: true,
            initSchemaName: function () {
                this.schemaName = "ContactPropertyModalPage";
            },
            initHistoryState: Terrasoft.emptyFn,
        });

        return Terrasoft.ContactPropertyModalPageModule;
    }
);