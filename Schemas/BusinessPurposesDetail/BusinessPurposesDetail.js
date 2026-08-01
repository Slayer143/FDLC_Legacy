 define("BusinessPurposesDetail", ["css!Style"], function () {
	return {
		entitySchemaName: "BusinessPurpose",
		attributes: {},
		messages: {
			"UpdateBusinessPurposesDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		methods: {
			init: function () {
				this.callParent(arguments);

				var map = new Ext.util.KeyMap({
					target: "Projects1PageBusinessPurposesDetailContainer",
					key: Ext.EventObject.ENTER,
					fn: this.onEnterKeyPressed,
					scope: this
				});
			},

			onEnterKeyPressed: function () {
				const input = this.get("BusinessPurpose") ? this.get("BusinessPurpose") : null;
				if (!input) return;
				const self = this;
				const historyState = this.sandbox.publish("GetHistoryState");
				const projectId = historyState.hash.recordId;
				
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.entitySchemaName
				});
				insert.setParameterValue("ProjectId", projectId, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("BusinessPurpose", input, this.Terrasoft.DataValueType.TEXT);
				insert.execute(function (result) {
					if (result.success) {
						this.sandbox.publish("UpdateBusinessPurposesDetail", {}, ["UpdateBusinessPurposesDetail"]);
						self.set("BusinessPurpose", null);
					}
				}, this);
            }
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"parentName": "Detail",
				"propertyName": "items",
				"name": "BusinessPurpose",
				"values": {
					"contentType": Terrasoft.ContentType.LONG_TEXT,
					"bindTo": "BusinessPurpose"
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