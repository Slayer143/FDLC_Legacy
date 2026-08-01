define("GlbExtLightbox", ["GlbExtLightboxResources", "css!GlbExtLightbox"], function(resources) {

	Ext.define("Terrasoft.configuration.Lightbox", {
		extend: "Ext.Component",
		alias: "Terrasoft.Lightbox",

		id: "ux-lightbox",

		activeImage: undefined,

		animate: true,

		borderSize: 10,

		overlayOpacity: 0.6,

		renderTo: Ext.getBody(),

		resizeSpeed: 400,

		containerTag: ".image-view-class.selectable",

		selector: "img.entity-image-view-class:not([src*=\"FileExtension\"]):not([src$=\"DefaultIcon\"])",

		childEls: ["outerImageContainer", "imageContainer", "image", "hoverNav", "navPrev", "navNext",
			"outerDataContainer", "dataContainer", "data", "details", "caption", "imageNumber", "bottomNav", "navClose"],

		initComponent: function() {
			var me = this;
			this.renderTpl = undefined;
			Ext.applyIf(me, {
				renderTpl: [
					"<div id=\"ux-lightbox-outerImageContainer\">",
					"    <div id=\"ux-lightbox-imageContainer\">",
					"        <img id=\"ux-lightbox-image\">",
					"            <div id=\"ux-lightbox-hoverNav\">",
					"                <a href=\"#\" id=\"ux-lightbox-navPrev\"></a>",
					"                <a href=\"#\" id=\"ux-lightbox-navNext\"></a>",
					"            </div>",
					"    </div>",
					"</div>",
					"<div id=\"ux-lightbox-outerDataContainer\">",
					"    <div id=\"ux-lightbox-dataContainer\">",
					"        <div id=\"ux-lightbox-data\">",
					"            <div id=\"ux-lightbox-details\">",
					"                <span id=\"ux-lightbox-caption\"></span>",
					"                <span id=\"ux-lightbox-imageNumber\"></span>",
					"            </div>",
					"            <div id=\"ux-lightbox-bottomNav\">",
					"                <a href=\"#\" id=\"ux-lightbox-navClose\"></a>",
					"            </div>",
					"        </div>",
					"    </div>",
					"</div>"
				],
				images: [],
				listeners: {
					beforerender: {
						fn: me.onComponentBeforeRender,
						scope: me
					},
					afterrender: {
						fn: me.onComponentAfterRender,
						scope: me
					}
				}
			});
			if (this.renderTo !== Ext.getBody()) {
				this.renderTo.setStyle({position: "relative"});
			}
			this.thumbnailContainer = Ext.getBody("ImageManagerContainerContainerList");
			this.resizeDuration = this.animate ? this.resizeSpeed : 0;
			this.overlayDuration = this.animate ? 200 : 0;
			this.addEvents("open", "close");
			this.callParent(arguments);
		},
		onComponentBeforeRender: function() {
			this.overlay = Ext.DomHelper.append(this.renderTo, {
				id: "ux-lightbox-overlay"
			}, true);
		},
		onComponentAfterRender: function(container, position) {
			Ext.each([this.overlay, this.el], function(el) {
				el.setVisibilityMode(Ext.Element.DISPLAY).hide();
			});
			this.setVisible(false).setPosition(0, 20);
			var size = (this.animate ? 250 : 1);
			this.outerImageContainer.setSize(size, size);
			this.outerDataContainer.setWidth(size).hide();
			var close = function(ev) {
				ev.preventDefault();
				this.close();
			};
			this.overlay.on("click", close, this);
			this.navClose.on("click", close, this);
			this.el.on("click", function(ev) {
				if (ev.getTarget().id === this.getId()) {
					this.close();
				}
			}, this);
			this.navPrev.on("click", function(ev) {
				ev.preventDefault();
				this.setImage(this.activeImage - 1);
			}, this);
			this.navNext.on("click", function(ev) {
				ev.preventDefault();
				this.setImage(this.activeImage + 1);
			}, this);
		},
		register: function() {
			Ext.select(this.selector, true, this.thumbnailContainer.dom).on("click", this.click, this);
		},
		click: function(ev) {
			if (ev.target) {
				this.open(ev.target);
			}
		},
		open: function(image) {
			if (this.isVisible()) {
				Ext.callback(this.close, this, [this.open, image]);
				return;
			}
			this.setViewSize();
			this.overlay.setTop(0);
			this.overlay.setLeft(0);
			this.overlay.show();
			this.overlay.setOpacity(0);
			this.overlay.fadeIn({
				duration: this.overlayDuration,
				opacity: this.overlayOpacity,
				callback: function() {
					this.images = [];
					var index = 0;
					var setItems = Ext.query(this.selector, this.thumbnailContainer.dom);
					Ext.each(setItems, function(item) {
						this.images.push([item.src, this.getTitle(item)]);
					}, this);
					while (index < this.images.length && this.images[index][0] !== image.src) {
						index++;
					}
					var size = this.getViewSize();
					this.setSize(size, true);
					this.setVisible(true);
					this.setImage(index);
					this.fireEvent("open", index === this.images.length ? undefined : this.images[index]);
				},
				scope: this
			});
		},
		getTitle: function(image) {
			var up = Ext.get(image).up(this.containerTag);
			return up && up.dom.getAttribute("data-item-marker");
		},
		remove: function() {
			this.clear();
			Ext.enableNestedListenerRemoval = true;
			if (this.overlay && !this.isNested) {
				Ext.removeNode(this.overlay.dom);
			}
			this.destroy();
		},
		clear: function() {
			this.close();
			this.images = [];
			Ext.select(this.selector, true, this.thumbnailContainer.dom).un("click", this.click, this);
		},
		setViewSize: function() {
			var viewSize = this.getViewSize();
			this.overlay.setStyle({
				width: viewSize.width + "px",
				height: viewSize.height + "px"
			});
		},
		setImage: function(index) {
			this.activeImage = index;
			this.disableKeyNav();
			if (this.animate) {
				this.showMask();
			}
			this.image.fadeOut({
				duration: this.resizeDuration,
				scope: this,
				callback: function() {
					this.image.hide();
					this.hoverNav.hide();
					this.navPrev.hide();
					this.navNext.hide();
					this.dataContainer.setOpacity(0.0001);
					this.imageNumber.hide();
					var imageSrc = (this.activeImage >= this.images.length) ? null
						: this.images[this.activeImage][0];
					this.preview = Ext.create("Ext.Img", {
						src: imageSrc,
						hidden: true,
						renderTo: Ext.getBody(),
						listeners : {
							load : {
								element : "el",
								fn : function() {
									this.image.dom.src = this.preview.src;
									this.resizeImage(this.preview.el.dom.width, this.preview.el.dom.height);
									Ext.removeNode(this.preview.el.dom);
									delete this.preview;
								},
								scope: this
							}
						}
					});
				}
			});
		},
		resizeImage: function(w, h) {
			this.hideMask();
			var wCur = this.outerImageContainer.getWidth();
			var hCur = this.outerImageContainer.getHeight();
			var guesstimateDetailsSize = 60;
			var size = this.getViewSize();
			while ((w + this.borderSize * 2 > size.width) || (h + this.borderSize * 2 + guesstimateDetailsSize > size.height)) {
				var wtemp, htemp;
				if (w + this.borderSize * 2 > size.width) {
					wtemp = size.width - this.borderSize * 2;
					htemp = Math.abs(wtemp / w * h);
					w = wtemp;
					h = htemp;
				}
				if (h + this.borderSize * 2 + guesstimateDetailsSize > size.height) {
					htemp = size.height - guesstimateDetailsSize - this.borderSize * 2;
					wtemp = Math.abs(htemp / h * w);
					w = wtemp;
					h = htemp;
				}
			}
			var wNew = (w + this.borderSize * 2);
			var hNew = (h + this.borderSize * 2);
			var wDiff = wCur - wNew;
			var hDiff = hCur - hNew;
			var afterResize = function() {
				this.outerDataContainer.setWidth(wNew + "px");
				this.outerDataContainer.show();
				this.showImage(w, h);
			};
			if (hDiff !== 0 || wDiff !== 0) {
				this.outerImageContainer.animate({
					height: hNew,
					width: wNew,
					duration: this.resizeDuration,
					scope: this,
					callback: afterResize,
					delay: 50
				});
			} else {
				afterResize.call(this);
			}
		},
		hideMask: function() {
			this.imageContainer.unmask();
		},
		showMask: function() {
			this.imageContainer.mask(resources.localizableStrings.Loading);
		},
		showImage: function(w, h) {
			this.image.setSize(w, h, true);
			this.image.setOpacity(0);
			this.image.show({
				duration: this.resizeDuration,
				scope: this,
				callback: this.updateDetails()
			});
		},
		updateDetails: function() {
			this.caption.update((this.activeImage >= this.images.length) ? "" : this.images[this.activeImage][1]);
			this.caption.show();
			if (this.images.length > 1) {
				this.imageNumber.update(Ext.String.format(resources.localizableStrings.ImageCaptionTemplate,
				this.activeImage + 1, this.images.length));
				this.imageNumber.show();
			}
			this.dataContainer.fadeIn({
				duration: this.resizeDuration / 2,
				scope: this,
				callback: function() {
					var viewSize = this.getViewSize();
					this.overlay.setHeight(viewSize.height + "px");
					var total = this.outerDataContainer.getHeight() + this.outerImageContainer.getHeight();
					this.setHeight(total);
					var position = this.getPosition(true);
					var distance = Math.abs((this.getViewSize().height - total) / 2) - position[1];
					this.el.move("b", distance, {
						duration: this.resizeDuration,
						scope: this,
						callback: this.updateNav()
					});
				}
			});
		},
		updateNav: function() {
			this.enableKeyNav();
			this.hoverNav.show();
			if (this.activeImage > 0) {
				this.navPrev.show();
			}
			if (this.activeImage < (this.images.length - 1)) {
				this.navNext.show();
			}
		},
		enableKeyNav: function() {
			Ext.fly(this.renderTo.dom).on("keydown", this.keyNavAction, this);
		},
		disableKeyNav: function() {
			Ext.fly(this.renderTo.dom).un("keydown", this.keyNavAction, this);
		},
		keyNavAction: function(ev) {
			var keyCode = ev.getKey();
			if (keyCode === 27) {
				this.close();
			} else if (keyCode === 37) {
				if (this.activeImage !== 0) {
					this.setImage(this.activeImage - 1);
				}
			} else if (keyCode === 39) {
				if (this.activeImage !== (this.images.length - 1)) {
					this.setImage(this.activeImage + 1);
				}
			}
		},
		close: function() {
			if (!this.isVisible()) {
				return;
			}
			this.hideMask();
			this.disableKeyNav();
			this.setVisible(false);
			this.overlay.fadeOut({
				duration: this.overlayDuration,
				stopAnimation: true,
				scope: this,
				callback: function() {
					if (this.overlay) {
						this.overlay.hide();
						var size = (this.animate ? 250 : 1);
						this.image.dom.removeAttribute("src");
						this.image.dom.removeAttribute("style");
						this.outerImageContainer.setSize(size, size);
						this.outerDataContainer.setWidth(size);
						this.imageNumber.update("");
						this.caption.update("");
						this.dataContainer.setOpacity(0.0001);
					}
				}
			});
			this.fireEvent("close", this.activeImage);
		},
		getViewSize: function() {
			return {
				width: this.renderTo.getWidth(),
				height: this.renderTo.getHeight()
			};
		}
	});
});