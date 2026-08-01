define("ContactPropertyDetail", ["ModalBox"], function(ModalBox) {
	return {
		entitySchemaName: "ContactProperty",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "AddRecordButton",
				"parentName": "Detail",
				"propertyName": "tools",
				"values": {
					"click": { "bindTo": "addRecordButtonClick" },
				}
			},
		]/**SCHEMA_DIFF*/,
		methods: {
			addRecordButtonClick: function () {				
				var sandbox = this.sandbox;
				var config = {
					heightPixels: 264,
					widthPixels: 424
				};
				var moduleName = "ContactPropertyModalPageModule";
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
