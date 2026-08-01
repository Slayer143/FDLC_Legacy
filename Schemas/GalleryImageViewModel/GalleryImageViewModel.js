define("GalleryImageViewModel", [],
	function() {
		Ext.define("Terrasoft.configuration.GalleryImageViewModel", {
			alternateClassName: "Terrasoft.GalleryImageViewModel",
			extend: "Terrasoft.BaseViewModel",

			messages: {
				"SetPhotoFromGallery": {
					mode: this.Terrasoft.MessageMode.PTP,
					direction: this.Terrasoft.MessageDirectionType.PUBLISH
				}
			},
			
			/**
			 * Возвращает ссылку на изображение.
			 * @returns {String} Ссылка на изображение.
			 */
			getEntityImage: function() {
				var ourUrl = this.getImageUrl(this.entitySchema.name, this.get("Id"), "Data");
				return this.get("Link") ? this.get("Link") : ourUrl;
			},
			getPreviewPicture: function() {
				var ourUrl = this.getImageUrl(this.entitySchema.name, this.get("Id"), "PreviewPicture");
				return this.get("Link") ? this.get("Link") : ourUrl;
			},
			getData: function() {
				var ourUrl = this.getImageUrl(this.entitySchema.name, this.get("Id"), "Data");
				return this.get("Link") ? this.get("Link") : ourUrl;
			},
			/**
			 * Формирует маркер по имени файла и его позиции.
			 * @returns {string}
			 */
			getImageMarkerValue: function() {
				return this.get("Name") + " " + this.get("Position");
			},
			/**
			 * Returns image Url.
			 * @param {String} entitySchemaName Entity schema name.
			 * @param {Guid} Id Image identifier.
			 * @returns {String} Image Url.
			 */
			getImageUrl: function(entitySchemaName, Id, fieldName) {
				fieldName = fieldName || "Data";
				return Terrasoft.ImageUrlBuilder.getUrl({
					source: Terrasoft.ImageSources.ENTITY_COLUMN,
					params: {
						schemaName: entitySchemaName,
						columnName: fieldName,
						primaryColumnValue: Id
					}
				});
			},
			/**
			 * Обработчик кнопки удалить изображение.
			 */
			onImageDeleteClick: function() {
				var currentImageId = this.get("Id");
				this.deleteImage(currentImageId, function() {
					var images = this.collection;
					if (images.get(currentImageId)) {
						images.removeByKey(currentImageId);
					}
					this.updateParentImage();
				});
			},
			/**
			 * Returns true if index in collection bounds.
			 * @param {Number} shift Count of positions for shifting.
			 * @returns {boolean} True if index in collection bounds.
			 */
			getIsInBounds: function(shift) {
				var imagesCollection = this.collection;
				var imagesCount = imagesCollection.getCount();
				var currentIndex = imagesCollection.indexOf(this);
				return shift > 0 ? currentIndex < imagesCount : currentIndex > 0;
			},
			/**
			 * Returns query for update image position.
			 * @param {Object} config Query config.
			 * @returns {Terrasoft.UpdateQuery} Query for update image position.
			 */
			getUpdatePositionQuery: function(config) {
				var update = Ext.create("Terrasoft.UpdateQuery", {
					rootSchemaName: this.entitySchema.name
				});
				update.filters.add("IdFilter",
					update.createColumnFilterWithParameter(Terrasoft.ComparisonType.EQUAL, "Id", config.id));
				update.setParameterValue("Position", config.position, Terrasoft.DataValueType.INTEGER);
				return update;
			},
			/**
			 * Run queries for update image positions.
			 * @param {Object} config Config with queries for update image position.
			 * @param {Function} callback Callback function.
			 */
			updatePosition: function(config, callback) {
				var bq = Ext.create("Terrasoft.BatchQuery");
				for (var property in config) {
					bq.add(this.getUpdatePositionQuery(config[property]));
				}
				bq.execute(function() {
					if (callback) {
						callback.call(this);
					}
				}, this);
			},
			/**
			 * Updates positions for current and neighbor images.
			 * @param {Number} shift Count of positions for shifting.
			 */
			onMoveClick: function(shift) {
				var imagesCollection = this.collection;
				var currentIndex = imagesCollection.indexOf(this);
				var position = this.get("Position");
				if (this.getIsInBounds(shift)) {
					var neighboringElement = imagesCollection.getByIndex(currentIndex + shift);
					if (neighboringElement) {
						neighboringElement.set("Position", position);
						this.set("Position", position + shift);
						imagesCollection.remove(this);
						imagesCollection.insert(currentIndex + shift, this.get("Id"), this);
						Ext.getCmp("GalleryContainerContainerList").reRender();
						this.updateWholeGalleryPosition(function() {
							this.updateParentImage();
						}, this);
					}
				}
			},
			/**
			 * Обработчик нажатия кнопки перемещения изображения вправо.
			 * Вызывает метод, обновляющий позиции перещаемого и соседнего изображений.
			 */
			onMoveRightClick: function() {
				this.onMoveClick(1);
			},
			/**
			 * Обработчик нажатия кнопки перемещения изображения влево.
			 * Вызывает метод, обновляющий позиции перещаемого и соседнего изображений.
			 */
			onMoveLeftClick: function() {
				this.onMoveClick(-1);
			},
			/**
			 * Удаляет изображение.
			 * @param {String} imageId идетификатор изображения.
			 * @param {Function} callback функция пост обработки.
			 */
			deleteImage: function(imageId, callback) {
				var deleteQuery = Ext.create("Terrasoft.DeleteQuery", {
					rootSchemaName: this.entitySchema.name
				});
				deleteQuery.filters.addItem(Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "Id", imageId));
				deleteQuery.execute(function(response) {
					if (response.success && callback) {
						callback.call(this);
					}
				}, this);
			},
			/**
			 * Decorates gallery.
			 */
			decorateGallery: function() {
				if (this.collection.getCount() === this.get("Position") + 1) {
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
				}
			},
			/**
			 * Updates the whole gallery
			 */
			updateWholeGalleryPosition: function(callback, scope) {
				var imagesCollection = this.collection;
				var updatePositionArgument = {};
				imagesCollection.each(
					function(item, index, length) {
						updatePositionArgument[index] = {
							id: item.get("Id"),
							position: index
						};
					}
				);
				this.updatePosition(updatePositionArgument, callback, scope);
			},
			
			updateParentImage: function() {
				var imagesCollection = this.collection;
				var items = imagesCollection.collection.items;
				if (items && items.length > 0) {
					var imageId = items[0].values.Id;
					this.sandbox.publish("SetPhotoFromGallery", imageId, [this.sandbox.id]);
				} else {
					this.sandbox.publish("SetPhotoFromGallery", null, [this.sandbox.id]);
				}
			},
			
			/**
			 * Set image as main
			 */
			makeImageAsMain: function() {
				var imagesCollection = this.collection;
				if (imagesCollection && imagesCollection.getCount() > 1) {
					var currentPosition = this.get("Position");
					if (currentPosition === 0) {
						// Делаем главной первое изображение, если что-то не проставилось
						Ext.getCmp("GalleryContainerContainerList").reRender();
						this.updateParentImage();
						return;
					}
					
					for (var i = 0; i < currentPosition; i++) {
						var element = imagesCollection.getByIndex(i);
						if (element) {
							element.set("Position", i + 1);
						}
					}
					
					this.set("Position", 0);
					imagesCollection.remove(this);
					imagesCollection.insert(0, this.get("Id"), this);
					Ext.getCmp("GalleryContainerContainerList").reRender();
					this.updateWholeGalleryPosition(function() {
						this.updateParentImage();
					}, this);
				}
			}
		});
	});
