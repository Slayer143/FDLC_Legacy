define("FamilyMemberDetail", [], function() {
	return {
		entitySchemaName: "FamilyMember",
		messages: {
			"FamilyMemberDetailGridLoaded": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			},
			"ReloadPageEntityMessage": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			}
        },
		attributes: {},
		mixins: {},
		methods: {
			fireDetailChanged: function () {
				this.callParent(arguments);

				this.sandbox.publish("ReloadPageEntityMessage", null, ["ReloadPageEntityMessage"]);
            },

			//onGridDataLoaded: function () {
			//	this.callParent(arguments);
			//	var records = [];

			//	Terrasoft.each(this.get("Collection").collection, function (item) {
			//		records.push(item.values.Contact.value);
			//	}, this);

			//	this.sandbox.publish(
			//		"FamilyMemberDetailGridLoaded",
			//		{ recordIds: records },
			//		["FamilyMemberDetailGridLoaded"]);
   //         },

			onActiveRowAction: function(buttonTag, primaryColumnValue) {
				this.mixins.ConfigurationGridUtilitiesV2.onActiveRowAction.call(this, buttonTag, primaryColumnValue);
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});