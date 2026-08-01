 Ext.ns("Terrasoft");
/**
 * @class Terrasoft.controls.LinkedImageView
 * Класс элемента управления для отображения картинок со ссылкой.
 */
Ext.define("Terrasoft.controls.LinkedImageView", {
	extend: "Terrasoft.ImageView",
	alternateClassName: "Terrasoft.LinkedImageView",
	previewPicture: "",
	date: "",
	/**
	 * Инициализация событий DOM.
	 * @protected
	 * @override
	 */
	initDomEvents: function() {
		this.callParent(arguments);
		var wrapEl = this.getWrapEl();
		if (wrapEl) {
			wrapEl.un({
				click: {}
			});
		}
	},
	getTplData: function() {
		var tplData = this.callParent(arguments);
		Ext.apply(tplData, this.combineClasses());
		tplData.imageSrc = this.imageSrc;
		tplData.imageTitle = this.imageTitle;
		tplData.previewPicture = this.previewPicture;
		tplData.contentBackground = this.contentBackground;
		tplData.date = this.date;
		this.updateSelectors(tplData);
		return tplData;
	},
	setPreviewPicture: function(src) {
		this.previewPicture = src || this.defaultImageSrc;
		//this.safeRerender();
	},
	setContentBackground: function (color) {
		this.contentBackground = color;
		//this.safeRerender();
	},
	setdate: function(src) {
		this.setdate = src || this.defaultImageSrc;
		//this.safeRerender();
	},
	getBindConfig: function() {
		var parentBindConfig = this.callParent(arguments);
		var bindConfig = {
			imageSrc: {changeMethod: "setImageSrc"},
			imageTitle: {changeMethod: "setImageTitle"},
			previewPicture: {changeMethod: "setPreviewPicture"},
			contentBackground: {changeMethod: "setContentBackground"},
			date: {changeMethod: "setdate"}
		};
		Ext.apply(bindConfig, parentBindConfig);
		return bindConfig;
	},
	/**
	* Шаблон элемента управления.
	* @protected
	* @overridden
	*/
	tpl: [
		/*jshint white:false */
		'<a href="{imageSrc}" title="{imageTitle}">',
		'<img id="{id}-image-view" class="{wrapClass}" src="{previewPicture}" title="{imageTitle}" data-content-background="{contentBackground}" />',
		'</a>'
		/*jshint white:true */
	]
});