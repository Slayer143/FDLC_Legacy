define("ContactCarSection", [], function() {
	return {
		entitySchemaName: "ContactCar",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			getEditPageSchemaName: function () {
				return "ContactCarPage";
            }
		}
	};
});
