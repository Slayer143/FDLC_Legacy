define("AccountAssetsDetail", ["AccountAssetsDetailResources", "ModalBox"], function (resources, ModalBox) {
	return {
		entitySchemaName: "AccountAssets",
		messages: {
			"DataAccountAssetsModalPage": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateAccountAssetsDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("DataAccountAssetsModalPage", function (arg) {
					this.insertFromModal(arg);
				}, this, ["DataAccountAssetsModalPage"]);
			},

			loadMyModal: function () {
				var sandbox = this.sandbox;
				var config = {
					heightPixels: 250,
					widthPixels: 560
				};
				var moduleName = "AccountAssetsModule";
				var moduleId = sandbox.id + "_" + moduleName;
				var renderTo = ModalBox.show(config, function () {
					sandbox.unloadModule(moduleId, renderTo);
				});
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo
				});
			},

			insertFromModal: function (arg) {
				const historyState = this.sandbox.publish("GetHistoryState");
				const accountId = historyState.hash.recordId;

				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "AccountAssets"
				});
				insert.setParameterValue("Account", accountId, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("AssetComments", arg.AssetComments, this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("AssetDescription", arg.AssetDescription, this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Name", arg.Name, this.Terrasoft.DataValueType.TEXT);
				insert.execute(function (result) {
					if (!result.success) {
						console.log("bad request insertFromModal")
					}
					else {
						this.showInformationDialog(resources.localizableStrings.SaveMessage_Success);
						this.sandbox.publish("UpdateAccountAssetsDetail", {}, ["UpdateAccountAssetsDetail"]);
                    }
				}, this);
			},

			addRecordButtonClick: function () {
				this.loadMyModal();
			},

			onEntityInitialized: function () {
				this.callParent(arguments);
			}
		},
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
		]/**SCHEMA_DIFF*/
	};
});
