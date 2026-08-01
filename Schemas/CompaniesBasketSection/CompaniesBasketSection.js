define("CompaniesBasketSection", [], function() {
	return {
		entitySchemaName: "CompaniesBasket",
		attributes: {
			"IsFilterCompaniesButtonVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
            }
        },
		messages: {
			"CallFilterCompanies": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},
			"CallIsFilterCompaniesButtonVisible": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			init: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("CallIsFilterCompaniesButtonVisible", function (result) {
					this.set("IsFilterCompaniesButtonVisible", result.isVisible);
				}, this, ["CallIsFilterCompaniesButtonVisible"]);
            },

			filterCompanies: function () {
				this.sandbox.publish(
					"CallFilterCompanies",
					null,
					["CallFilterCompanies"]);
			}
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "FilterCompaniesButton",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"visible": { "bindTo": "IsFilterCompaniesButtonVisible" },
					"caption": { "bindTo": "Resources.Strings.FilterCompaniesButtonCaption" },
					"click": { "bindTo": "filterCompanies" }
				},
				"parentName": "CombinedModeActionButtonsCardLeftContainer",
				"propertyName": "items"
			}
		]/**SCHEMA_DIFF*/
	};
});
