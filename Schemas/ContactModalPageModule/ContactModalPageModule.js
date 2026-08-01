define("ContactModalPageModule", ["ModalBox", "BaseSchemaModuleV2"],
    function () {
        Ext.define("Terrasoft.configuration.ContactModalPageModule", {
            extend: "Terrasoft.BaseSchemaModule",
            alternateClassName: "Terrasoft.ContactModalPageModule",

            createViewModel: function () {
                var viewModel = this.callParent(arguments);
                var parameters = this.parameters;
                if (parameters) {
                    viewModel.set("CallbackSandboxId", parameters.closeCallbackSandboxId);
                }
                return viewModel;
            },

            generateViewContainerId: true,

            initSchemaName: function () {
                this.schemaName = "ContactMiniPage";
            },

            initHistoryState: Terrasoft.emptyFn,
        });

        return Terrasoft.ContactModalPageModule;
    });