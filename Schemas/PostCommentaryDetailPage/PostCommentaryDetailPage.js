define("PostCommentaryDetailPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "PostCommentary",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			isCreateLeadButtonVisible: function () {
				return !this.isAddMode() &&
					this.get("RelatedUser")?.displayValue?.length > 0;
			},

			onCreateLeadButtonClick: function () {
				if (this.isCreateLeadButtonVisible()) {
					config = {
						serviceName: "LeadsCreatorService",
						methodName: "CreateLeadFromAyrshareCommentary",
						data: {
							connectedUser: this.get("RelatedUser").displayValue
						},
						callback: function (response) {
							if (response.CreateLeadFromAyrshareCommentaryResult.IsSuccess) {
								Terrasoft.showMessage(response.CreateLeadFromAyrshareCommentaryResult.Response);
								this.reloadEntity();
							}
							else
								Terrasoft.showErrorMessage(response.CreateLeadFromAyrshareCommentaryResult.Response);
						},
						scope: this
					}

					ServiceHelper.callService(config);
                }
			}
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"parentName": "LeftContainer",
				"propertyName": "items",
				"name": "CreateLeadButton",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.BLUE,
					"caption": { "bindTo": "Resources.Strings.CreateLeadButtonCaption" },
					"classes": { "textClass": "actions-button-margin-right" },
					"click": { "bindTo": "onCreateLeadButtonClick" },
					"visible": { "bindTo": "isCreateLeadButtonVisible" }
				}
			},
		]/**SCHEMA_DIFF*/
	};
});
