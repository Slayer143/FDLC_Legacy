 define("GalleryDetail", ["GalleryDetailResources", "ViewUtilities", "ConfigurationEnums", "ConfigurationFileApi",
		"GalleryImageViewModel", "BaseDetailV2", "css!GalleryDetailCss", "LinkedImageView", "jQuery", "FlipLightBoxPlugin"],
	function(resources, ViewUtilities, ConfigurationEnums) {
		return {
			messages: {
				/**
				 * @message GetPhoto
				 * Сообщает данные по основному изображению листинга
				 */
				"GetPhoto": {
					mode: this.Terrasoft.MessageMode.PTP,
					direction: this.Terrasoft.MessageDirectionType.PUBLISH
				},
				"SetPhotoFromGallery": {
					mode: this.Terrasoft.MessageMode.PTP,
					direction: this.Terrasoft.MessageDirectionType.PUBLISH
				}
			},
			attributes: {
				/**
				 * Название модели представления изображения галлереи.
				 */
				RowViewModelClassName: {dataValueType: Terrasoft.DataValueType.STRING},
				/**
				 * Ширина контейнера изображения галлереи.
				 */
				GalleryImageWrapContainerWidth: {dataValueType: Terrasoft.DataValueType.FLOAT},
				/**
				 * Ширина контейнера изображения галлереи.
				 */
				IsCollectionEmpty: {dataValueType: Terrasoft.DataValueType.BOOLEAN}
			},
			methods: {
				/**
				 * Обновляет деталь согласно переданным параметрам
				 * @protected
				 * @virtual
				 * @param {Object} config конфигурация обновления детали
				 */
				updateDetail: function() {
					var collection = this.get("Collection");
					collection.clear();
					var detailInfo = this.sandbox.publish("GetDetailInfo", null, [this.sandbox.id]) || {};
					this.set("MasterRecordId", detailInfo.masterRecordId);
					this.loadData(this.onInitDataLoaded);
				},
				/**
				 *
				 * @returns {Array|string|*}
				 */
				getUpdateDetailSandboxTags: function() {
					var tags = this.callParent(arguments);
					return tags.concat(this.getEditPagesSandboxIds());
				},
				/**
				 *
				 * @returns {*[]}
				 */
				getEditPagesSandboxIds: function() {
					return [this.sandbox.id + this.get("SchemaCardName")];
				},
				/**
				 * Возвращает истину, если деталь развёрнута.
				 * @returns {boolean} Значение, определяющее развёрнута ли деталь.
				 */
				getToolsVisible: function() {
					return !this.get("IsDetailCollapsed");
				},
				/**
				 * Устанавливает значение, определяющее развёрнута ли деталь.
				 * @protected
				 */
				initDetailOptions: function() {
					this.set("IsDetailCollapsed", false);
				},
				/**
				 * Формирует конфигурацию представления элемента в зависимости от раздела.
				 * @param {Object} itemConfig Ссылка на конфигурацию элемента в ContainerList.
				 */
				getItemViewConfig: function(itemConfig) {
					var itemViewConfig = this.get("itemViewConfig");
					if (itemViewConfig) {
						itemConfig.config = itemViewConfig;
						return;
					}
					var imageWrapContainer = ViewUtilities.getContainerConfig("image-wrapper",
						["image-wrapper"]);
					var toolsContainer = ViewUtilities.getContainerConfig("image-tools-container",
						["image-tools-container"]);
					var imageContainer = ViewUtilities.getContainerConfig("image-container",
						["image-container-class"]);
					var imageViewConfig = {
						className: "Terrasoft.LinkedImageView",
						imageSrc: {"bindTo": "getEntityImage"},
						previewPicture: {"bindTo": "getPreviewPicture"},
						classes: {wrapClass: ["image-view-class"]}
					};
					var deleteButtonConfig = {
						className: "Terrasoft.Button",
						style: Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						iconAlign: Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						imageConfig: {
							source: this.Terrasoft.ImageSources.URL,
							url: this.Terrasoft.ImageUrlBuilder.getUrl(
								resources.localizableImages.DeleteIcon)
						},
						click: {bindTo: "onImageDeleteClick"},
						classes: {wrapperClass: ["image-delete-btn"]},
						tag: "delete-button"
					};
					var moveLeftButtonConfig = {
						className: "Terrasoft.Button",
						style: Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						iconAlign: Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						imageConfig: {
							source: this.Terrasoft.ImageSources.URL,
							url: this.Terrasoft.ImageUrlBuilder.getUrl(
								resources.localizableImages.MoveLeftIcon)
						},
						click: {bindTo: "onMoveLeftClick"},
						classes: {wrapperClass: ["image-move-btn"]},
						tag: "move-left"
					};
					var moveRightButtonConfig = {
						className: "Terrasoft.Button",
						style: Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						iconAlign: Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						imageConfig: {
							source: this.Terrasoft.ImageSources.URL,
							url: this.Terrasoft.ImageUrlBuilder.getUrl(
								resources.localizableImages.MoveRightIcon)
						},
						click: {bindTo: "onMoveRightClick"},
						classes: {wrapperClass: ["image-move-btn"]},
						tag: "move-right"
					};
					var mainButtonConfig = {
						className: "Terrasoft.Button",
						style: Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						iconAlign: Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						imageConfig: {
							source: this.Terrasoft.ImageSources.URL,
							url: this.Terrasoft.ImageUrlBuilder.getUrl(
								resources.localizableImages.MainButtonImage)
						},
						click: {bindTo: "makeImageAsMain"},
						classes: {wrapperClass: ["image-move-main-btn"]},
						hint: resources.localizableStrings.MakeMainPhotoButtonHintText
					};
					imageContainer.items.push(imageViewConfig);
					toolsContainer.items.push(deleteButtonConfig, moveLeftButtonConfig, moveRightButtonConfig,
						mainButtonConfig);
					imageContainer.afterrender = {bindTo: "decorateGallery"};
					imageWrapContainer.items.push(imageContainer, toolsContainer);
					imageWrapContainer.markerValue = {bindTo: "getImageMarkerValue"};
					itemConfig.config = imageWrapContainer;
					this.set("itemViewConfig", imageWrapContainer);
				},
				/**
				 * Обработчик события выбора файла.
				 * @overridden.
				 * @param {Object} files - выбраный лист файлов генерируемый FileAPI.
				 */
				// TODO: move to the utility class.
				onFileSelect: function(files) {
					if (files.length <= 0) {
						return;
					}
					var config = {
						onFileComplete: function(error, xhr, file, options) {
							if (!error) {
								var esq = this.getLoadDataEsq();
								this.initLoadDataQueryColumns(esq);
								this.initLoadDataQuerySorting(esq);
								var filterGroup = this.Ext.create("Terrasoft.FilterGroup");
								filterGroup.addItem(this.Terrasoft.createColumnFilterWithParameter(
									this.Terrasoft.ComparisonType.EQUAL, "Id", options.data.fileId));
								esq.filters.add("entityFilterGroup", filterGroup);
								esq.getEntityCollection(function(result) {
									if (result.success) {
										var resultCollection = result.collection;
										resultCollection.each(this.decorateItem, this);
										this.onDataLoaded(resultCollection);
									}
								}, this);
							}
						},
						onError: function() {
							this.showInformationDialog(this.get("Resources.Strings.UploadFileError"));
						},
						entitySchemaName: this.entitySchema.name,
						columnName: "Data",
						scope: this,
						parentColumnName: this.get("DetailColumnName"),
						parentColumnValue: this.get("MasterRecordId")
					};
					config.files = files;
					var cardState = this.sandbox.publish("GetCardState", null, [this.sandbox.id]);
					var isNewRecord = (cardState.state === ConfigurationEnums.CardStateV2.ADD ||
						cardState.state === ConfigurationEnums.CardStateV2.COPY);
					var uploadPhoto = function() {
						this.Terrasoft.ConfigurationFileApi.upload(config, function() {
							//Вставка картинки после первой загрузки: теперь не нужна, 
							//делается через сообщение "SetPhotoFromGallery"
							//this.sandbox.publish("GetPhoto", files[0]);
						});
					};
					if (isNewRecord) {
						var args = {
							isSilent: true,
							callback: uploadPhoto,
							messageTags: [this.sandbox.id]
						};
						this.sandbox.publish("SaveRecord", args, [this.sandbox.id]);
					} else {
						uploadPhoto();
					}
				},
				/**
				 * Возвращает имя реестра раздела, используется как ключ для получения настроек из профиля.
				 * @protected
				 * @return {string}
				 */
				getDataGridName: function() {
					return "";
				},
				/**
				 * Обработчик события нажатия кнопки "Добавить файл".
				 * @private
				 */
				onAddFileClick: this.Terrasoft.emptyFn,
				/**
				 * Инициализирует деталь.
				 */
				init: function(callback, scope) {
					this.callParent([function() {
						var collection = this.get("Collection");
						this.set("ItemNumber", 0);
						collection.on("remove", function() {
							this.toogleIsCollectionEmpty();
						}, this);
						this.setGalleryImageWrapContainerWidth();
						if (callback) {
							callback.call(scope);
						}
					}, this]);
				},
				/**
				 * Устанавливает значение ширины контейнера изображения.
				 */
				setGalleryImageWrapContainerWidth: function() {
					this.set("GalleryImageWrapContainerWidth", 106);
				},
				/**
				 * Возвращает значение ширины контейнера изображения.
				 */
				getGalleryImageWrapContainerWidth: function() {
					return this.get("GalleryImageWrapContainerWidth");
				},
				/**
				 * Инициализирует и загружает коллекцию данных.
				 * @protected
				 */
				initData: function() {
					this.callParent(arguments);
					this.loadData(this.onInitDataLoaded);
				},
				/**
				 * Загружает данные.
				 * @param {Function} callback Метод дополнительной обработки результатов запроса.
				 */
				loadData: function(callback) {
					var esq = this.getLoadDataEsq();
					this.initLoadDataQueryColumns(esq);
					this.initLoadDataQueryFilters(esq);
					this.initLoadDataQuerySorting(esq);
					this.initQueryOptions(esq);
					esq.getEntityCollection(function(result) {
						if (result.success) {
							var resultCollection = result.collection;
							resultCollection.each(this.decorateItem, this);
							if (callback) {
								callback.call(this, resultCollection);
							}
						}
					}, this);
				},
				/**
				 * Пост обработка загрузки данных.
				 * @param {Object} data Загруженные данные.
				 */
				onInitDataLoaded: function(data) {
					var collection = this.get("Collection");
					if (data) {
						collection.loadAll(data);
						this.toogleIsCollectionEmpty();
					}
				},
				/**
				 * Пост обработка загрузки данных нового елемента.
				 * @param {Object} data Загруженные данные.
				 */
				onDataLoaded: function(data) {
					this.onInitDataLoaded(data);
					if (data) {
						this.Ext.getCmp("GalleryContainerContainerList").reRender();
					}
				},
				/**
				 * Возвращает запрос на выборку данных.
				 * @returns {Terrasoft.EntitySchemaQuery}
				 */
				getLoadDataEsq: function() {
					return this.Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchema: this.entitySchema,
						rowViewModelClassName: "Terrasoft.GalleryImageViewModel"
					});
				},
				/**
				 * Инициализирует колонки экземпляра запроса.
				 * @protected
				 * @param {Terrasoft.EntitySchemaQuery} esq Запрос, в котором будут проинициализированы колонки.
				 */
				initLoadDataQueryColumns: function(esq) {
					esq.addColumn("Id");
					esq.addColumn("Name");
					esq.addColumn("Notes");
					esq.addColumn("Type");
					esq.addColumn("PreviewPicture");
					esq.addColumn("Size");
					esq.addColumn("Link");
				},
				/**
				 * Инициализирует фильтры экземпляра запроса.
				 * @protected.
				 * @param {Terrasoft.EntitySchemaQuery} esq Запрос, в котором будут инициированы фильтры.
				 */
				initLoadDataQueryFilters: function(esq) {
					var entitySchemaName = this.entitySchema.name;
					var parentSchemaName = entitySchemaName.replace("File", "");
					var masterRecordId = this.get("MasterRecordId");
					var filterGroup = this.Ext.create("Terrasoft.FilterGroup");
					filterGroup.addItem(this.getPrimaryFilter(parentSchemaName, masterRecordId));
					esq.filters.add("entityFilterGroup", filterGroup);
				},
				/**
				 * Возвращает фильтр запроса по связанной схеме.
				 * @param {String} parentSchemaName Название родительской схемы.
				 * @param {String} masterRecordId Идентификатор связанной схемы.
				 * @returns {Terrasoft.CompareFilter|*} Фильтр запроса.
				 */
				getPrimaryFilter: function(parentSchemaName, masterRecordId) {
					var historyState = this.getHistoryStateInfo();
					masterRecordId = historyState.operation === "copy" ?
						historyState.primaryColumnValue : masterRecordId;
					return this.Terrasoft.createColumnFilterWithParameter(
						this.Terrasoft.ComparisonType.EQUAL, parentSchemaName, masterRecordId);
				},
				/**
				 * Инициализирует настройки экземпляра запроса.
				 * @protected
				 * @param {Terrasoft.EntitySchemaQuery} esq Запрос, в котором будут проинициированы
				 * необходимые настройки.
				 */
				initQueryOptions: this.Terrasoft.emptyFn,
				/**
				 * Инициализирует колонки сортировки.
				 * @protected.
				 * @param {Terrasoft.EntitySchemaQuery} esq Запрос, в который будут инициализорованы опции сортировки.
				 */
				initLoadDataQuerySorting: function(esq) {
					var positionColumn = esq.addColumn("Position");
					positionColumn.orderDirection = this.Terrasoft.OrderDirection.ASC;
				},
				/**
				 * Декорирует каждый элемент свойствами.
				 * @param {Object} item Элемент контейнер листа.
				 */
				decorateItem: function(item) {
					item.entitySchema = this.entitySchema;
					item.sandbox = this.sandbox;
					item.collection = this.get("Collection");
				},
				/**
				 * Устанавливает значение скролла контейнера изображений галереи.
				 * @param {Number} distance Расстояние скролла.
				 * @param {Object} container Контейнер изображений галереи.
				 */
				scrollContainerHorizontally: function(distance, container) {
					if (!container) {
						container = this.getScrollableGalleryContainer();
					}
					if (!distance) {
						distance = this.getGalleryImageWrapContainerWidth();
					}
					if (container && container.wrapEl) {
						var containerWrapEl = container.wrapEl;
						var scrolledDistance = containerWrapEl.getScrollLeft();
						containerWrapEl.setScrollLeft(scrolledDistance + distance);
					}
				},
				/**
				 * Обработчик нажатия на кнопку галереи "Влево".
				 */
				moveLeft: function() {
					var distance = this.getGalleryImageWrapContainerWidth();
					this.scrollContainerHorizontally(-distance);
				},
				/**
				 * Обработчик нажатия на кнопку галереи "Вправо".
				 */
				moveRight: function() {
					this.scrollContainerHorizontally();
				},
				/**
				 * Возвращает контейнер изображений галереи.
				 * @returns {*|Ext.Component} Контейнер изображений галереи.
				 */
				getScrollableGalleryContainer: function() {
					return this.Ext.getCmp("GalleryDragAndDropContainer");
				},
				/**
				 * Возвращает значение, указывающее на видимость drag & drop контейнера.
				 * @param {Boolean} visible Признак, указывающий на наличие элементов в коллекции.
				 * @returns {Boolean} Признак видимости контейнера.
				 */
				getDragAndDropLabelVisible: function(visible) {
					var dragAndDropContainer = this.Ext.get("GalleryDragAndDropContainer");
					if (dragAndDropContainer) {
						if (!visible) {
							dragAndDropContainer.removeCls("drag-and-drop-container-border");
						} else {
							dragAndDropContainer.addCls("drag-and-drop-container-border");
						}
					}
					return visible;
				},
				/**
				 * Меняет значение признака наличия элементов коллекции на противоположное
				 * и устанавливает актуальное значение признака.
				 */
				toogleIsCollectionEmpty: function() {
					var collection = this.get("Collection");
					var toogle = this.get("IsCollectionEmpty");
					if (toogle !== (collection.getCount() === 0) &&
						arguments.callee.caller.$name !== "decorateGallery") {
					//Сообщение в родительскую карточку о новой картинке
						var items = collection.collection.items;
						if (items && items.length > 0) {
							var imageId = items[0].values.Id;
							this.sandbox.publish("SetPhotoFromGallery", imageId, [this.sandbox.id]);
						} else {
							this.sandbox.publish("SetPhotoFromGallery", null, [this.sandbox.id]);
						}
					}
					this.set("IsCollectionEmpty", !toogle);
					this.set("IsCollectionEmpty", collection.getCount() === 0);
				},
				/**
				 * Декорирует галлерею для каждого изображения.
				 */
				decorateGallery: function() {
					this.toogleIsCollectionEmpty();
					jQuery(".image-container-class a").flipLightBox({
						gallery: {
							enable: true
						},
						timingfunction: "ease-in-out-circ",
						closeButton: {
							enable: true,
							position: 3
						}
					});
				},
				/**
				 * Обработка событий контейнера DragAndDrop.
				 * @overridden.
				 */
				onRender: function() {
					this.callParent(arguments);
					var self = this;
					var el = document.getElementById("GalleryDragAndDropContainer");
					if (!el) {
						return;
					}
					el.onclick = function() {
						return false;
					};
					el.ondragenter = function(e) {
						e.stopPropagation();
						e.preventDefault();
						this.style.borderColor = "#4b7fc7";
					};
					el.ondragleave = function(e) {
						e.stopPropagation();
						e.preventDefault();
						this.style.borderColor = "#bbb";
					};
					el.ondragover = function(e) {
						e.stopPropagation();
						e.preventDefault();
					};
					el.ondrop = function(e) {
						e.stopPropagation();
						e.preventDefault();
						this.style.borderColor = "#bbb";
						var dataTransfer = e.dataTransfer;
						var files = [];
						Ext.apply(files, dataTransfer.files);
						if (files) {
							self.onFileSelect(files);
						}
					};
				}
			},
			diff: [
				{
					"operation": "insert",
					"name": "GalleryContainerWrap",
					"parentName": "Detail",
					"propertyName": "items",
					"values": {
						itemType: Terrasoft.ViewItemType.CONTAINER,
						wrapClass: ["gallery-wrap-container"],
						items: []
					}
				},
				{
					"operation": "insert",
					"name": "DragAndDrop Container",
					"parentName": "GalleryContainerWrap",
					"propertyName": "items",
					"values": {
						"id": "GalleryDragAndDropContainer",
						"selectors": {"wrapEl": "#GalleryDragAndDropContainer"},
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"wrapClass": ["drag-and-drop-gallery-container", "drag-and-drop-container-border"],
						"items": []
					}
				},
				{
					"operation": "insert",
					"name": "DragAndDropCaption",
					"parentName": "DragAndDrop Container",
					"propertyName": "items",
					"values": {
						labelClass: ["drag-and-drop-gallery-container-label"],
						itemType: Terrasoft.ViewItemType.LABEL,
						"caption": {"bindTo": "Resources.Strings.DragAndDropCaption"},
						"visible": {
							"bindTo": "IsCollectionEmpty",
							"bindConfig": {
								"converter": "getDragAndDropLabelVisible"
							}
						}
					}
				},
				{
					"operation": "insert",
					"name": "ArrowLeftButton",
					"parentName": "GalleryContainerWrap",
					"propertyName": "items",
					"values": {
						"itemType": Terrasoft.ViewItemType.BUTTON,
						"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						"iconAlign": Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						"imageConfig": {"bindTo": "Resources.Images.ArrowLeft"},
						"click": {"bindTo": "moveLeft"},
						"classes": {
							"wrapperClass": ["arrow-btn-class"],
							"imageClass": ["arrow-btn-image-class"]
						}
					}
				},
				{
					"operation": "insert",
					"parentName": "DragAndDrop Container",
					"name": "GalleryContainer",
					"propertyName": "items",
					"values": {
						"generator": "GalleryListConfigurationGenerator.generateContainerList",
						"idProperty": "Id",
						"collection": "Collection",
						"observableRowNumber": 100,
						"onGetItemConfig": "getItemViewConfig",
						"afterrender": "decorateGallery",
						"afterrerender": "decorateGallery",
						"classes": {"wrapperClass": ["gallery-width"]}
					}
				},
				{
					"operation": "insert",
					"name": "ArrowRightButton",
					"parentName": "GalleryContainerWrap",
					"propertyName": "items",
					"values": {
						"itemType": Terrasoft.ViewItemType.BUTTON,
						"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						"iconAlign": Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						"imageConfig": {"bindTo": "Resources.Images.ArrowRight"},
						"click": {"bindTo": "moveRight"},
						"classes": {
							"wrapperClass": ["arrow-btn-class"],
							"imageClass": ["arrow-btn-image-class"]
						}
					}
				},
				{
					"operation": "insert",
					"name": "AddRecordButton",
					"parentName": "Detail",
					"propertyName": "tools",
					"values": {
						"markerValue": "AddGalleryImage",
						"itemType": Terrasoft.ViewItemType.BUTTON,
						"imageConfig": {"bindTo": "Resources.Images.AddButtonImage"},
						"tag": "addFileButton",
						"fileUpload": true,
						"filesSelected": {"bindTo": "onFileSelect"},
						"fileTypeFilter": ["image/*"],
						"click": {"bindTo": "onAddFileClick"},
						"visible": {"bindTo": "getToolsVisible"}
					}
				}
			]
		};
	});
