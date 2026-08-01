define("ContactAnniversaryDetailV2", ["ModalBox"], function (ModalBox) {
    return {
        entitySchemaName: "ContactAnniversary",
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        diff: /**SCHEMA_DIFF*/[
            {
                "operation": "merge",
                "name": "AddRecordButton",
                "values": {
                    "click": { "bindTo": "addRecordButtonClick" },
                }
            },
            {
                "operation": "merge",
                "name": "AddTypedRecordButton",
                "values": {
                    "click": { "bindTo": "addRecordButtonClick" },
                }
            },
        ]/**SCHEMA_DIFF*/,
        methods: {
            addRecordButtonClick: function () {
                var sandbox = this.sandbox;
                var config = {
                    heightPixels: 514,
                    widthPixels: 424
                };
                var moduleName = "ContactAnniversaryModalPageModule";
                var moduleId = sandbox.id + "_" + moduleName;
                var renderTo = ModalBox.show(config, function () {
                    sandbox.unloadModule(moduleId, renderTo);
                });

                sandbox.loadModule(moduleName, {
                    id: moduleId,
                    renderTo: renderTo,
                    parameters: {
                        recordId: this.values.MasterRecordId
                    }
                });
            },
        }
    };
});
