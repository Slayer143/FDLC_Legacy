define("TimeSheetsDetail", ["ModalBox", "sandbox"], function (ModalBox) {
	return {
		entitySchemaName: "TimeSheets",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			getAddRecordButtonVisible: function () {
				return true;
			},

			addRecord: function () {
				var config = {
					heightPixels: 350,
					widthPixels: 580
				};

				var sandbox = this.sandbox;

				var moduleName = "TimeSheetsCreatorModalModule";
				var moduleId = sandbox.id + "_" + moduleName;
				var renderTo = ModalBox.show(config, function (config) {
					sandbox.unloadModule(moduleId, renderTo);
				});
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo,
					parameters: {
						activityId: this.get("MasterRecordId")
					}
				});

            }
		}
	};
});
