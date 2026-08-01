define("BaseModalBoxMiniPage", ["BaseModalBoxMiniPageResources", "ModalBox", "NetworkUtilities", "sandbox"],
	function (resources, ModalBox, NetworkUtilities, Sandbox) {
	return {
		entitySchemaName: "Contact",
		attributes: {
			"IsOpenCurrentEntity": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"IsListener": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"SocialNetworkVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"CurrentOwnertVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": true
			},
			"DueDateVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": true
            }
		},
		messages: {
			"BaseModalInsertExecute": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		methods: {
			/*
			* Button click: "Save & Open entity"
			*/
			onOpenCurrentEntityPageClick: function () {
				this.set("IsOpenCurrentEntity", true);
				this.onSaveButtonClick(true);
			},

			/*
			* Button click: "Save"
			*/
			onSaveButtonClick: function (isOpenCurrentEntity) {
				if (!isOpenCurrentEntity) this.set("IsOpenCurrentEntity", false);
				let array = this.getInsertColumns();
				this._insertQuery(array);
			},

			/*
			* Button click: "Cancel"
			*/
			onCancelButtonClick: function () {
				ModalBox.close();
			},

			/*
			* Icon click: "Facebook"
			*/
			onFacebookButtonClick: function () {
				this._loadSocialNetwork("Facebook");
			},

			/*
			* Icon click: "Instagram"
			*/
			onInstagramButtonClick: function () {
				this._loadSocialNetwork("Instagram");
			},

			/*
			* Show social network
			*/
			showSocialNetwork: function () {
				this.set("SocialNetworkVisible", true);
			},

			/*
			* Data for button's logic
			* Example:
			*	var array = ["ColumnName"];
			*	return array;
			*/
			getInsertColumns: function () {
				console.log("Enter an array, override: getInsertColumns");
				return null;
			},

			/*
			* Change Header Caption
			*/
			changeHeaderCaption: function (value) {
				this.set("HeaderCaption", value);
            },

			/*
			* Add logic in insert.execute()
			*/
			insertExecute: function (response) {

            },

			/*
			* insertBody
			*/
			insertBody: function (insert, array, self) {
				insert.setParameterValue("Id", Terrasoft.generateGUID(), Terrasoft.DataValueType.GUID);
				for (const item of array) {
					if (self._getColumnValue(item)) {
						switch (self._getDataValueType(item)) {
							case Terrasoft.DataValueType.GUID:
								insert.setParameterValue(item, self._getColumnValue(item).value, Terrasoft.DataValueType.GUID);
								break;
							case Terrasoft.DataValueType.TEXT:
								insert.setParameterValue(item, self._getColumnValue(item), Terrasoft.DataValueType.TEXT);
								break;
							case Terrasoft.DataValueType.BOOLEAN:
								insert.setParameterValue(item, self._getColumnValue(item), Terrasoft.DataValueType.BOOLEAN);
								break;
							case Terrasoft.DataValueType.DATE:
								insert.setParameterValue(item, self._getColumnValue(item), Terrasoft.DataValueType.DATE);
								break;
						}
					}
				}
			},

			_loadSocialNetwork: function (socialNetwork) {
				ModalBox.close();
				const sandbox = Sandbox.prototype;
				var config = {
					heightPixels: 250,
					widthPixels: 560
				};
				var moduleName = "SocialNetworkModule";
				var moduleId = sandbox.id + "_" + moduleName;
				var renderTo = ModalBox.show(config, function () {
					sandbox.unloadModule(moduleId, renderTo);
				});
				var dataFromContactModule = this._getContactDataFromModal();
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo,
					parameters: {
						socialNetwork: socialNetwork,
						dataFromContactModule: dataFromContactModule
					}
				});
            },

			_getContactDataFromModal: function () {
				const array = this.getInsertColumns();
				let result = [];

				for (const item of array) {
					let value = this._getColumnValue(item);
					if (value) {
						result.push(item);
						result.push(this._getColumnValue(item));
                    }
				}
				return result;
            },

			_subscribeEvents: function () {
				this.set("IsListener", true);
			},

			_getOpenEntityPageConfig: function (esq, self) {
				var config = {
					entityId: esq?.columnValues?.collection?.items[0]?.parameterValue,
					entitySchemaName: self.entitySchemaName,
					typeId: self.getTypeColumnValue(self),
					sandbox: self.sandbox
				};
				Ext.apply(config);
				return config;
			},

			_getColumnValue: function (item) {
				return this.get(item) ? this.get(item) : null;
			},

			_getDataValueType: function (item) {
				if (this.get(item) == true || this.get(item) == false) return Terrasoft.DataValueType.BOOLEAN;
				else if (this.get(item)?.value) return Terrasoft.DataValueType.GUID;
				else if (this.get(item) instanceof Date) return Terrasoft.DataValueType.DATE;
				else if (this.get(item)) return Terrasoft.DataValueType.TEXT;
			},

			_insertQuery: function (array) {
				if (!array) {
					console.error("Need data for _insertQuery");
					return;
				}
				var self = this;
				var insert = this.Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.entitySchemaName
				});
				this.insertBody(insert, array, self);

				insert.execute(function (response) {
					self.insertExecute(response);

					if (response.success) {
						if (self.get("IsOpenCurrentEntity")) {
							NetworkUtilities.openEntityPage(self._getOpenEntityPageConfig(insert, self));
						}
						if (self.get("IsListener")) {
							this.sandbox.publish("BaseModalInsertExecute", {}, ["BaseModalInsertExecute"]);
						}
						ModalBox.close();
					} else {
						self.showInformationDialog(response.errorInfo.message);
					}
				}, this);
			}
		},
		diff: [
			{
				"operation": "insert",
				"name": "MainContainer",
				"propertyName": "items",
				"values": {
					"wrapClass": ["main-container"],
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"items": []
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "HeaderCaptionContainer",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"wrapClass": ["main-label"],
					"items": [
						{
							"itemType": Terrasoft.ViewItemType.LABEL,
							"caption": { "bindTo": "Resources.Strings.HeaderCaption" }
						}
					]
				}
			},
			{
				"operation": "insert",
				"parentName": "MainContainer",
				"propertyName": "items",
				"name": "CloseButtonContainer",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"wrapClass": ["close-btn-container"],
					"items": []
				}
			},
			{
				"operation": "insert",
				"name": "CurrentOwner",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onCurrentOwnerClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.CurrentOwnerImage" },
					"classes": { "wrapperClass": ["close-btn"] },
					"visible": { "bindTo": "CurrentOwnertVisible" },
					"showTooltip": true,
					"tooltipText": { "bindTo": "Resources.Strings.CurrentOwnerTip" },
					"bindTo": "CurrentOwner"
				}
			},
			{
				"operation": "insert",
				"name": "DueToday",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onDueTodayClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.DueTodayImage" },
					"classes": { "wrapperClass": ["close-btn"] },
					"visible": { "bindTo": "DueDateVisible" },
					"showTooltip": true,
					"tooltipText": { "bindTo": "Resources.Strings.DueTodayTip" },
					"bindTo": "DueToday"
				}
			},
			{
				"operation": "insert",
				"name": "DueTommorow",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onDueTommorowClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.DueTommorowImage" },
					"classes": { "wrapperClass": ["close-btn"] },
					"visible": { "bindTo": "DueDateVisible" },
					"showTooltip": true,
					"tooltipText": { "bindTo": "Resources.Strings.DueTommorowTip" },
					"bindTo": "DueTommorow"
				}
			},
			{
				"operation": "insert",
				"name": "Facebook",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onFacebookButtonClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.FacebookImage" },
					"classes": { "wrapperClass": ["close-btn"] },
					"visible": { "bindTo": "SocialNetworkVisible" },
					"bindTo": "Facebook"
				}
			},
			{
				"operation": "insert",
				"name": "Instagram",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onInstagramButtonClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.InstagramImage" },
					"classes": { "wrapperClass": ["close-btn"] },
					"visible": { "bindTo": "SocialNetworkVisible" },
					"bindTo": "Instagram"
				}
			},
			{
				"operation": "insert",
				"name": "OpenCurrentEntityPage",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onOpenCurrentEntityPageClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.OpenCurrentEntityPageImage" },
					"classes": { "wrapperClass": ["close-btn"] }
				}
			},
			{
				"operation": "insert",
				"name": "CloseButton",
				"parentName": "CloseButtonContainer",
				"propertyName": "items",
				"values": {
					"click": { "bindTo": "onCancelButtonClick" },
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.CloseButtonImage" },
					"classes": { "wrapperClass": ["close-btn"] }
				}
			},
			{
				"operation": "insert",
				"name": "ButtonContainer",
				"parentName": "MainContainer",
				"propertyName": "items",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"wrapClass": ["button-container"],
					"items": []
				}
			},
			{
				"operation": "insert",
				"propertyName": "items",
				"parentName": "ButtonContainer",
				"name": "SaveButton",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"wrapClass": ["save-button"],
					"items": [
						{
							"itemType": Terrasoft.ViewItemType.BUTTON,
							"classes": { "textClass": ["gki-grey-btn-style", "customize-button "] },
							"click": { "bindTo": "onSaveButtonClick" },
							"markerValue": "SaveButton",
							"caption": { "bindTo": "Resources.Strings.SaveButtonCaption" }
						}
					]
				}
			},
			{
				"operation": "merge",
				"name": "CloseButton",
				"values": {
					"click": { "bindTo": "onCancelButtonClick" }
				}
			},
			{
				"operation": "insert",
				"propertyName": "items",
				"parentName": "ButtonContainer",
				"name": "CancelButton",
				"values": {
					"itemType": Terrasoft.ViewItemType.CONTAINER,
					"wrapClass": ["cancel-button"],
					"items": [
						{
							"itemType": Terrasoft.ViewItemType.BUTTON,
							"classes": { "textClass": ["gki-default-btn-style", "customize-button"] },
							"click": { "bindTo": "onCancelButtonClick" },
							"markerValue": "CancelButton",
							"caption": { "bindTo": "Resources.Strings.CancelButtonCaption" },
						}
					]
				}
			},
		]
	};
});