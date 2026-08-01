define("ContactAnniversaryModalPageModule", ["ModalBox", "BaseSchemaModuleV2", "css!BaseModalBoxMiniPageCSS"],
    function () {
        Ext.define("Terrasoft.configuration.ContactAnniversaryModalPageModule", {
            extend: "Terrasoft.BaseSchemaModule",
            alternateClassName: "Terrasoft.ContactAnniversaryModalPageModule",
            createViewModel: function () {
                var viewModel = this.callParent(arguments);
                var parameters = this.parameters;
                if (parameters) {
                    viewModel.set("MasterRecordId", parameters.recordId);
                }
                return viewModel;
            },
            generateViewContainerId: true,
            initSchemaName: function () {
                this.schemaName = "ContactAnniversaryModalPage";
            },
            initHistoryState: Terrasoft.emptyFn,
        });

        return Terrasoft.ContactAnniversaryModalPageModule;
    }
);