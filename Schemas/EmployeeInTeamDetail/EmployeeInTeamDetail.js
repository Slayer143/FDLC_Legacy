define("EmployeeInTeamDetail", ["ModalBox"],
	function (ModalBox) {
	return {
		entitySchemaName: "EmployeeInTeam",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			// @override
			addRecord: function () {
				var sandbox = this.sandbox;
				var config = {
					heightPixels: 264,
					widthPixels: 424
				};
				var moduleName = "EmployeeInTeamModalModule";
				var moduleId = sandbox.id + "_" + moduleName;
				var renderTo = ModalBox.show(config, function (config) {
					sandbox.unloadModule(moduleId, renderTo);
				});
				let teamsId = this.get("MasterRecordId");
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo,
					parameters: {
						teamsId: teamsId
					}
				});
            }
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "AddRecordButton",
				"values": {
					"visible": true
                }
			}
		]/**SCHEMA_DIFF*/
	};
});