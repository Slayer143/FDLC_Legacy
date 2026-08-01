define("FileDetailV2", ["GlbExtLightbox"], function() {
	return {
		methods: {
			init: function() {
				this.callParent(arguments);
				if (Terrasoft.controls.Lightbox) {
					this.isLightboxNested = true;
				} else {
					Terrasoft.controls.Lightbox = Ext.create("Terrasoft.Lightbox");
				}
			},
			initData: function(callback, scope) {
				this.callParent([function() {
					var gridData = this.getGridData();
					gridData.on("changed", this.onGridChanged, this);
					callback.call(scope);
				}, this]);
			},
			onGridChanged: function() {
				var mode = this.get("Mode");
				if (mode === Terrasoft.GridType.TILED) {
					if (Terrasoft.controls.Lightbox) {
						Terrasoft.controls.Lightbox.register();
					}
				}
			},
			destroy: function() {
				if (!this.isLightboxNested) {
					Terrasoft.controls.Lightbox.remove();
					Terrasoft.controls.Lightbox = null;
				}
				this.callParent(arguments);
			}
		}
	};
});