define("BaseProfileSchema", [], function() {
	return {
		attributes: {
			"ClearButtonBaseProfileVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": true
			}
		},
		methods: {
			// @override:
			init: function () {
				this.callParent(arguments);
				this.hideClearButton();
			},

			hideClearButton: function () {
				const historyState = this.sandbox.publish("GetHistoryState");
				const entity = historyState.hash.entityName;
				if (entity == "ContractPage") {
					this.set("ClearButtonBaseProfileVisible", false);
				}
            }
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "merge",
				"name": "ClearButton",
				"values": {
					"visible": {
						"bindTo": "ClearButtonBaseProfileVisible"
					}
                }
			}
		]/**SCHEMA_DIFF*/
	};
});
