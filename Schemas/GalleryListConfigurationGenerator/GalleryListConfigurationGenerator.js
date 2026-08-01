 define("GalleryListConfigurationGenerator", ["ContainerList", "BaseModule"], function() {

	/**
	 * @class Terrasoft.configuration.GalleryListConfigurationGenerator.
	 * Класс генератора конфигурационных элементов.
	 */
	Ext.define("Terrasoft.configuration.GalleryListConfigurationGenerator", {
		alternateClassName: "Terrasoft.GalleryListConfigurationGenerator",
		extend: "Terrasoft.BaseModule",

		Ext: null,
		sandbox: null,
		Terrasoft: null,

		/**
		 * Генерирует конфигурацию компонента ContainerList.
		 * @protected
		 * @param {Object} config Конфигурация, которая содержит свойства для генерации ContainerList.
		 * @returns {Object} Конфигурация компонента ContainerList.
		 */
		generateContainerList: function(config) {
			return {
				className: "Terrasoft.ContainerList",
				id: config.name + "ContainerList",
				idProperty: config.idProperty,
				selectors: {wrapEl: "#" + config.name + "ContainerList"},
				collection: {bindTo: config.collection},
				observableRowNumber: config.observableRowNumber,
				onGetItemConfig: {bindTo: config.onGetItemConfig},
				afterrender: (config.afterrender) ? {bindTo: config.afterrender} : null,
				afterrerender: (config.afterrerender) ? {bindTo: config.afterrerender} : null
			};
		}
	});

	return Ext.create("Terrasoft.GalleryListConfigurationGenerator");
});