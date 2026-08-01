 define("ContactAddressDetailV2", ["ContactAddressDetailV2Resources", "ModalBox"], function (resources, ModalBox) {
	return {
		entitySchemaName: "ContactAddress",
		messages: {
			"DataContactAddressModalPage": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateContactAddressDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		attributes: {},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			// #region
			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("DataContactAddressModalPage", function (arg) {
					this.insertFromModal(arg);
				}, this, ["DataContactAddressModalPage"]);
			},

			loadMyModal: function () {
				var sandbox = this.sandbox;
				var config = {
					heightPixels: 300,
					widthPixels: 660
				};
				var moduleName = "ContactAddressModule";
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
				const contactId = historyState.hash.recordId;

				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ContactAddress"
				});
				insert.setParameterValue("Contact", contactId, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Country", arg.Country, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Region", arg.Region, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("City", arg.City, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Address", arg.Address, this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("AddressType", arg.AddressType, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Zip", arg.Zip, this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Primary", arg.Primary, this.Terrasoft.DataValueType.BOOLEAN);
				insert.execute(function (result) {
					if (!result.success) {
						console.log("bad request insertFromModal")
					}
					else {
						this.showInformationDialog(resources.localizableStrings.SaveMessage_Success);
						this.sandbox.publish("UpdateContactAddressDetail", {}, ["UpdateContactAddressDetail"]);
					}
				}, this);
            },

			onAddTypedRecordButtonClick: function () {
				this.loadMyModal();
			},
			// #endregion
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "AddTypedRecordButton",
				"values": {
					"click": { "bindTo": "onAddTypedRecordButtonClick" }
                }
            }
		]/**SCHEMA_DIFF*/
	};
});
