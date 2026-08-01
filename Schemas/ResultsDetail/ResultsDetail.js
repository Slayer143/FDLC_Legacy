  define("ResultsDetail", ["css!Style"], function () {
	return {
		entitySchemaName: "Results",
		attributes: {},
		messages: {
			"UpdateResultsDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		methods: {
			init: function () {
				this.callParent(arguments);

				var map = new Ext.util.KeyMap({
					target: "Projects1PageResultsDetailContainer",
					key: Ext.EventObject.ENTER,
					fn: this.onEnterKeyPressed,
					scope: this
				});
			},

			onEnterKeyPressed: function () {
				const input = this.get("Result") ? this.get("Result") : null;
				if (!input) return;
				const self = this;
				const historyState = this.sandbox.publish("GetHistoryState");
				const projectId = historyState.hash.recordId;
				
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.entitySchemaName
				});
				insert.setParameterValue("ProjectId", projectId, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Result", input, this.Terrasoft.DataValueType.TEXT);
				insert.execute(function (result) {
					if (result.success) {
						this.sandbox.publish("UpdateResultsDetail", {}, ["UpdateResultsDetail"]);
						self.set("Result", null);
					}
				}, this);
            }
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"parentName": "Detail",
				"propertyName": "items",
				"name": "Result",
				"values": {
					"contentType": Terrasoft.ContentType.LONG_TEXT,
					"bindTo": "Result"
				},
				"index": 0
			},
			{
				"operation": "merge",
				"name": "DataGrid",
				"values": {

                },
				"index": 1
			},
			{
				"operation": "merge",
				"name": "ToolsButton",
				"values": {
					"visible": false
                }
            }
		]/**SCHEMA_DIFF*/
	};
});