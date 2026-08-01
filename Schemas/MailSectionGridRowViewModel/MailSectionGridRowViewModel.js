 define("MailSectionGridRowViewModel", ["ext-base", "BaseSectionGridRowViewModel"], function(Ext) {
	/**
	 * @class Terrasoft.configuration.MailSectionGridRowViewModel
	 */
	Ext.define("Terrasoft.configuration.MailSectionGridRowViewModel", {
		extend: "Terrasoft.BaseSectionGridRowViewModel",
		alternateClassName: "Terrasoft.MailSectionGridRowViewModel",

		checkVisibleMarkAsProcessedButton: function(){
			return this.get("EmailLink.IsNeedProcess");
		}
	});
	return Terrasoft.MailSectionGridRowViewModel;
});
