 define("PortalManagerSchema", ["css!PortalManagerSchema"], function() {
	return {
		entitySchemaName: "Client",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		attributes: {
			/**
			 * Manager email.
			 * @type {STRING}
			 */
			"Email": {
				"dataValueType": Terrasoft.DataValueType.STRING
			},

			/**
			 * Manager email.
			 * @type {BOOLEAN}
			 */
			"EmailToVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN
            },
			/**
			 * Manager email.
			 * @type {STRING}
			 */
			"Name": {
				"dataValueType": Terrasoft.DataValueType.STRING
			},
			/**
			 * Manager photo.
			 * @type: {Terrasoft.DataValueType.LOOKUP}
			 */
			"ManagerPhotoId": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"value": "00000000-0000-0000-0000-000000000000"
			}
		},
		methods: {
			/**
			 * Gets Manager photo config.
			 * @private
			 * @return {Object} Photo config.
			 */
			getManagerPhoto: function() {
				var photoId = this.get("ManagerPhotoId");
				if (this.Terrasoft.isEmptyGUID(photoId)) {
					return this.get("Resources.Images.OwnerEmptyPhoto");
				}
				var photoConfig = {
					source: this.Terrasoft.ImageSources.ENTITY_COLUMN,
					params: {
						schemaName: "SysImage",
						columnName: "Data",
						primaryColumnValue: photoId
					}
				};
				return {
					source: this.Terrasoft.ImageSources.URL,
					url: this.Terrasoft.ImageUrlBuilder.getUrl(photoConfig)
				};
			},

			/**
			 * Sets manager data from response.
			 * @param {Object} response Response of manager data from service item.
			 * @protected
			 */
			onPartnerServiceResponse: function(response) {
				if (response) {
					this.set("ManagerPhotoId", response.photoId);
					this.set("Email", response.email);
					this.set("Name", response.name);
					response.email ? this.set("EmailToVisible", true) : this.set("EmailToVisible", false);
				}
			},

			/**
			 * Creates email for partner manager
			 * @param {String} mailActionType Type of mail action to be performed
			 * @protected
			 */
			callMailTo: function() {
				var mailTo = this.Ext.String.format("mailto:{0}", this.get("Email") || "");
				window.open(mailTo, "_self");
			},

			/**
			 * Returns service config.
			 * @protected
			 * @return {Object} Service PartnerManagerService config.
			 */
			getPartnerManagerServiceData: function(callback) {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});
				esq.addColumn("Owner.Photo.Id", "PhotoId");
				esq.addColumn("Owner.Email", "Email");
				esq.addColumn("Owner.Name", "Name");
				esq.getEntity(Terrasoft.SysValue.CURRENT_USER_CONTACT.value, function (result) {
					const {success, entity} = result;
					var config;
					if (success) {
						config = {
							photoId: entity.get("PhotoId") || "00000000-0000-0000-0000-000000000000",
							email: entity.get("Email"),
							name: entity.get("Name"),
						};
					}
					callback.call(this, config);
				}, this);
			},

			/**
			 * @inheritdoc Terrasoft.BasePageV2#init
			 * @overridden
			 */
			init: function() {
				this.callParent(arguments);	
				this.getPartnerManagerServiceData(this.onPartnerServiceResponse);
			}
		},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"propertyName": "items",
				"name": "MainContainer",
				"values": {
					"layout": {"column": 0, "row": 0, "colSpan": 24},
					"itemType": this.Terrasoft.ViewItemType.CONTAINER,
					"classes": {"wrapClassName": ["manager-main-widget-metrics-container"]},
					"items": []
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "DataContainer",
				"values": {
					"layout": {"column": 0, "row": 0, "colSpan": 24},
					"itemType": this.Terrasoft.ViewItemType.CONTAINER,
					"classes": {"wrapClassName": ["manager-widget-metrics-container"]},
					"items": []
				}
			},
			{
				"operation": "insert",
				"parentName": "DataContainer",
				"propertyName": "items",
				"name": "ManagerProfileContainer",
				"values": {
					"items": [],
					"itemType": this.Terrasoft.ViewItemType.CONTAINER,
					"classes": {"wrapClassName": ["manager-profile-margin"]}
				}
			},
			{
				"operation": "insert",
				"parentName": "ManagerProfileContainer",
				"propertyName": "items",
				"name": "ManagerTextCaption",
				"values": {
					"caption": { "bindTo": "Resources.Strings.YuorOwnerText" },
					"classes": { "labelClass": ["manager-name-label"] },
					"itemType": this.Terrasoft.ViewItemType.LABEL
				}
			},
			{
				"operation": "insert",
				"name": "ManagerProfileButton",
				"parentName": "ManagerProfileContainer",
				"propertyName": "items",
				"values": {
					"id": "manager-profile-user-button",
					"itemType": this.Terrasoft.ViewItemType.BUTTON,
					"selectors": {
						wrapEl: "#manager-profile-manager-button"
					},
					"classes": {
						"wrapperClass": ["photo-icon-wrapper", "photo-icon-float"],
						"imageClass": ["photo-icon"],
						"markerClass": ["profile-photo-btn-marker-class"]
					},
					"controlConfig": {
						"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
						"iconAlign": this.Terrasoft.controls.ButtonEnums.iconAlign.LEFT,
						"imageConfig": {
							"bindTo": "getManagerPhoto"
						}
					},
					"markerValue": "ManagerProfileButton"
				}
			},
			{
				"operation": "insert",
				"parentName": "ManagerProfileContainer",
				"propertyName": "items",
				"name": "CaptionContainer",
				"values": {
					"items": [],
					"itemType": this.Terrasoft.ViewItemType.CONTAINER
				}
			},
			{
				"operation": "insert",
				"parentName": "CaptionContainer",
				"propertyName": "items",
				"name": "ManagerNameCaptionContainer",
				"values": {
					"items": [],
					"itemType": this.Terrasoft.ViewItemType.CONTAINER
				}
			},
			{
				"operation": "insert",
				"name": "Chats",
				"parentName": "ManagerProfileContainer",
				"propertyName": "items",
				"values": {
					"itemType": this.Terrasoft.ViewItemType.BUTTON,
					"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"classes": {
						"wrapperClass": ["chats-btn"]
					},
					"imageConfig": { "bindTo": "Resources.Images.Chats" },
					"caption": { "bindTo": "Test" },
					"click": { "bindTo": "callChats" }
				}
			},
			{
				"operation": "insert",
				"name": "MailTo",
				"parentName": "ManagerProfileContainer",
				"propertyName": "items",
				"values": {
					"itemType": this.Terrasoft.ViewItemType.BUTTON,
					"style": this.Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"classes": {
						"wrapperClass": ["mail-to-btn"]
					},
					"imageConfig": {"bindTo":"Resources.Images.Email"},
					"caption": {"bindTo": "Test"},
					"click": {"bindTo": "callMailTo"},
					"visible": { "bindTo": "EmailToVisible" }
				}
			},
			{
				"operation": "insert",
				"parentName": "CaptionContainer",
				"propertyName": "items",
				"name": "ProfileCaptionContainer",
				"values": {
					"items": [],
					"itemType": this.Terrasoft.ViewItemType.CONTAINER
				}
			},
			{
				"operation": "insert",
				"parentName": "ProfileCaptionContainer",
				"propertyName": "items",
				"name": "ManagerNameCaption",
				"values": {
					"caption": {"bindTo": "Name"},
					"classes": {"labelClass": ["manager-name-caption-label"]},
					"itemType": this.Terrasoft.ViewItemType.LABEL
				}
			}
		]/**SCHEMA_DIFF*/,
		rules: {}
	};
});
