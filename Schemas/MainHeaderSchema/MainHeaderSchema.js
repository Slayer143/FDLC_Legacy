define("MainHeaderSchema", ["ChangeLanguageButtonsMixin"], function(ChangeLanguageButtonsMixin) {
	return {
		mixins: {
			ChangeLanguageButtonsMixin: "Terrasoft.ChangeLanguageButtonsMixin",
		},
		methods: {
			// @override:
			onLogoClick: function () {
				const former = "HomePage/PageConsultantHome";
				location.hash = Ext.String.format(former);
			},

			onInitDataViews: function (config) {
				var conf = (config && config[0].settings) ? config[0].settings : config[0];
				if (conf.hideMainHeader) {
					Terrasoft.utils.dom.setAttributeToBody("is-main-header-visible", false);
				}
				if (conf.hidePageCaption) {
					Terrasoft.utils.dom.setAttributeToBody("is-card-opened", false);
				}
				if (conf.dataViews) {
					this.setButtons(conf);
				} else {
					this.set("ViewButtons", new this.Terrasoft.Collection());
					this.setSettings(conf);
				}
				if (!this.Ext.isEmpty(conf.caption)) {
					if (conf.moduleName) {
						this.set("HeaderCaption", Terrasoft.SysValue.CURRENT_USER_CONTACT.displayValue);
					}
					else {
						this.set("HeaderCaption", conf.caption);
                    }
				}
				this.set("HeaderCaptionMarkerValue", conf.markerValue || conf.caption || "");
				this.set("ModuleName", conf.moduleName || "");
			}
        },
		diff: [].concat(
			ChangeLanguageButtonsMixin.diff
		),
	};
});
