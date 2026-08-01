define('GalleryModule', ['GalleryModuleResources'], function(resources) {
	function galleryModule(context) {
		var Ext = context.Ext;
		var Terrasoft = context.Terrasoft;
		var sandbox = context.sandbox;

		function prepareGallery() {			
			this.getFiles();
		}

		function getFiles() {
			var recordInfo = sandbox.publish('GetRecordInfo', null, [sandbox.id]);
			var primaryColumnValue = recordInfo.primaryColumnValue;
			var schemaName = recordInfo.schemaName;
			var esq = Ext.create('Terrasoft.EntitySchemaQuery', {rootSchemaName: schemaName + 'File'});
			esq.addColumn('Name');
			esq.addColumn('Notes');
			var propertyFilter = Terrasoft.createColumnFilterWithParameter(Terrasoft.ComparisonType.EQUAL,
				schemaName, primaryColumnValue);
			esq.filters.add('propertyFilter', propertyFilter);
			esq.getEntityCollection(function(response) {
				if (!response.success) {
					return;
				}
				var responseCollection = response.collection;
				var responseItems = responseCollection.getItems();
				var images = this.getImages(schemaName, responseItems);
				this.loadGalleria(images);
			}, this);
		}

		function getImages(schemaName, files) {			
			var images = [];
			Terrasoft.each(files, function(file) {
				var id = file.get('Id');
				var name = file.get('Name');
				var notes = file.get('Notes');
				images.push({
					image: this.getImageUrl(schemaName, id),
					title: name,
					description: notes
				});
			}, this);
			return images;
		}

		function getImageUrl(schemaName, imageId) {
			var imageConfig = {
				source: Terrasoft.ImageSources.ENTITY_COLUMN,
				params: {
					schemaName: schemaName + 'File',
					primaryColumnValue: imageId,
					columnName: 'Data'
				}
			};
			return Terrasoft.ImageUrlBuilder.getUrl(imageConfig);
		}

		function loadGalleriaTheme() {			
			sandbox.requireModuleDescriptors(['GalleriaClassicTheme'], function(requestedDescriptors) {
				var descriptor = requestedDescriptors.GalleriaClassicTheme;
				var validPath = descriptor.path.slice(3);
				Galleria.loadTheme(validPath + '/GalleriaClassicTheme.js');
			}, this);
		}

		function loadGalleria(images) {			
			var self = this;
			requirejs(['jQuery'], function() {
				requirejs(['Galleria'], function() {
					requirejs(['GalleriaClassicTheme'], function() {
						self.loadGalleriaTheme();
						self.configureGalleria();
						Galleria.run('#galleria-container', {
							dataSource: images
						});
					});
				});
			});
		}

		function configureGalleria() {
			Galleria.configure({
				lightbox: true
			});
		}

		function getView() {
			var galleriaContainer = {
				className: 'Terrasoft.Container',
				id: 'galleria-container',
				selectors: {wrapEl: '#galleria-container'},
				classes: {wrapClassName: 'galleria-container'}
			};
			return Ext.create('Terrasoft.Container', {
				id: 'galleria-view',
				selectors: {wrapEl: '#galleria-view'},
				classes: {wrapClassName: 'galleria-view'},
				items: [galleriaContainer]
			});
		}

		function getViewModel() {
			return Ext.create('Terrasoft.BaseViewModel', {
				name: 'PropertyGalleryViewModel',
				methods: {
					prepareGallery: prepareGallery,
					getFiles: getFiles,
					getImages: getImages,
					getImageUrl: getImageUrl,
					loadGalleriaTheme: loadGalleriaTheme,
					loadGalleria: loadGalleria,
					configureGalleria: configureGalleria
				}
			});
		}

		function init() {
			var viewModel = this.viewModel = getViewModel();
			prepareGallery.call(viewModel);
			sandbox.subscribe("RerenderModule", function(config) {
				this.render(Ext.get(config.renderTo));
				return true;
			}, this, [sandbox.id]);
			sandbox.subscribe("InitModuleViewModel", function() {
				render();
				return true;
			}, this, [sandbox.id]);
		};

		function render(renderTo) {
			var viewModel = this.viewModel;
			var view = this.view;
			if (!view || view.destroyed) {
				view = this.view = getView();
				view.bind(viewModel);
				view.render(renderTo);
			} else {
				view.reRender(0, renderTo);
			}
		};

		return Ext.define("GalleryModule", {
			init: init,
			render: render
		});
	}
	return galleryModule;
});