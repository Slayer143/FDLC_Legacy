define("AccountAssetsModalPage", ["AccountAssetsModalPageResources", "ModalBox"],
	function (resources, ModalBox) {
		return {
			attributes: {
				"AssetComments": {
					dataValueType: Terrasoft.DataValueType.TEXT,
					type: Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				},
				"AssetDescription": {
					dataValueType: Terrasoft.DataValueType.TEXT,
					type: Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				},
				"Name": {
					dataValueType: Terrasoft.DataValueType.TEXT,
					type: Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				}
			},
			messages: {
				"DataAccountAssetsModalPage": {
					mode: Terrasoft.MessageMode.PTP,
					direction: Terrasoft.MessageDirectionType.PUBLISH
				}
			},
			methods: {
				onCloseButtonClick: function() {
					this.sandbox.publish("DataAccountAssetsModalPage", {
						Name: this.get("Name"),
						AssetDescription: this.get("AssetDescription"),
						AssetComments: this.get("AssetComments")
					}, ["DataAccountAssetsModalPage"]);
					ModalBox.close();
				},
				onCancelButtonClick: function () {
					ModalBox.close();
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
					"name": "AssetComments",
					"values": {
						"caption": { "bindTo": "Resources.Strings.AssetComments" },
						"contentType": 0,
						"bindTo": "AssetComments"
					},
					"parentName": "MainContainer",
					"propertyName": "items",
				},
				{
					"operation": "insert",
					"name": "AssetDescription",
					"values": {
						"caption": { "bindTo": "Resources.Strings.AssetDescription" },
						"contentType": 0,
						"bindTo": "AssetDescription"
					},
					"parentName": "MainContainer",
					"propertyName": "items",
				},
				{
					"operation": "insert",
					"name": "Name",
					"values": {
						"caption": { "bindTo": "Resources.Strings.Name" },
						"bindTo": "Name"
					},
					"parentName": "MainContainer",
					"propertyName": "items",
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
					"name": "CloseButton",
					"values": {
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"wrapClass": ["close-button"],
						"items": [
							{
								"itemType": Terrasoft.ViewItemType.BUTTON,
								"classes": { "textClass": ["gki-grey-btn-style", "customize-button"] },
								"click": { "bindTo": "onCloseButtonClick" },
								"markerValue": "CloseButton",
								"caption": { "bindTo": "Resources.Strings.CloseButton" }
							}
						]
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
								"caption": { "bindTo": "Resources.Strings.CancelButton" },
							}
						]
					}
				},
			]
		};
});