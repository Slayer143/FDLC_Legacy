define("ClientGiftsSection", [], function() {
	return {
		entitySchemaName: "ClientGifts",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		messages: {
			"ReloadGiftsSectionGrid": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			//override
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("ReloadGiftsSectionGrid", function () {
					this.updateSection();
				}, this, ["ReloadGiftsSectionGrid"]);
			},
			getEditPageSchemaName: function () {
				return "ClientGiftsPage";
			},
		}
	};
});
