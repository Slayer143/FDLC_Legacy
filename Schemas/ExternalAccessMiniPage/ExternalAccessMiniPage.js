 define("ExternalAccessMiniPage", ["ExternalAccessMiniPageResources", "BaseFiltersGenerateModule",
	"css!ExternalAccessMiniPageCSS"],
		function(resources, BaseFiltersGenerateModule) {
	return {
		entitySchemaName: "ExternalAccess",
		attributes: {},
		properties: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function(callback, scope) {
				this.callParent();
				this.set("AccessInfoCaption", "You are about to grant the  support team access to your application. This will speed up your case resolution and technical maintenance. Please specify your access parameters. \u003Ca target=\u0022_blank\u0022 rel=\u0022noopener noreferrer\u0022 href=\u0022{0}\u0022\u003ERead more...\u003C/a\u003E");
			},
			
			_setupAcademyUrl: function(callback, scope) {
				Terrasoft.AcademyUtilities.getUrl({
					contextHelpId: this._contextHelpId,
					scope: this,
					callback: function(url) {
						const template = resources.localizableStrings.InfoLabelCaption;
						this.$AccessInfoCaption = Ext.String.format(template, "");
						Ext.callback(callback, scope);
					}
				});
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});

