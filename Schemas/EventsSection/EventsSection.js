define("EventsSection", ["ModalBox"], function (ModalBox) {
	return {
		entitySchemaName: "Events",
		messages: {
			"BaseModalInsertExecute": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("BaseModalInsertExecute", function () {
					console.log("TEST");
					this.updateSection();
				}, this, ["BaseModalInsertExecute"]);
			},
			openEventsModal: function () {
				var sandbox = this.sandbox;
				var config = {
					heightPixels: 464,
					widthPixels: 424
				};
				var moduleName = "EventsModalModule";
				var moduleId = sandbox.id + "_" + moduleName;
				var renderTo = ModalBox.show(config, function (config) {
					sandbox.unloadModule(moduleId, renderTo);
				});
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo,
					parameters: {
						updateGrid: true
                    }
				});
            }
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "SeparateModeAddRecordButton",
				"values": {
					"click": {
						"bindTo": "openEventsModal"
                    }
                }
            }
		]/**SCHEMA_DIFF*/
	};
});
