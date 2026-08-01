 define("ContactAddressModalPage", ["ContactAddressModalPageResources", "ModalBox"],
	function (resources, ModalBox) {
		return {
			attributes: {
				"Country": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"referenceSchemaName": "Country"
				},
				"Region": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"referenceSchemaName": "Region"
				},
				"City": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"referenceSchemaName": "City"
				},
				"Address": {
					"dataValueType": Terrasoft.DataValueType.TEXT,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				},
				"AddressType": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"referenceSchemaName": "AddressType"
				},
				"Zip": {
					"dataValueType": Terrasoft.DataValueType.TEXT,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				},
				"Primary": {
					"dataValueType": Terrasoft.DataValueType.BOOLEAN,
					"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				}
			},
			messages: {
				"DataContactAddressModalPage": {
					mode: Terrasoft.MessageMode.PTP,
					direction: Terrasoft.MessageDirectionType.PUBLISH
				}
			},
			methods: {
				onCloseButtonClick: function () {
					this.sandbox.publish("DataContactAddressModalPage", {
						Country: this.get("Country"),
						Region: this.get("Region"),
						City: this.get("City"),
						Address: this.get("Address"),
						AddressType: this.get("AddressType"),
						Zip: this.get("Zip"),
						Primary: this.get("Primary")
					}, ["DataContactAddressModalPage"]);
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
					"parentName": "MainContainer",
					"propertyName": "items",
					"name": "MainContainerGridLayout",
					"values": {
						"itemType": Terrasoft.ViewItemType.GRID_LAYOUT,
						"items": []
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "Country",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 0,
							"row": 0,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.CountryCaption" },
						"contentType": Terrasoft.ContentType.ENUM,
						"bindTo": "Country"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "Region",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 0,
							"row": 1,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.RegionCaption" },
						"contentType": Terrasoft.ContentType.ENUM,
						"bindTo": "Region"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "City",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 0,
							"row": 2,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.CityCaption" },
						"contentType": Terrasoft.ContentType.ENUM,
						"bindTo": "City"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "AddressType",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 11,
							"row": 0,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.AddressTypeCaption" },
						"contentType": Terrasoft.ContentType.ENUM,
						"bindTo": "AddressType"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "Address",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 11,
							"row": 1,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.AddressCaption" },
						"contentType": Terrasoft.ContentType.TEXT,
						"bindTo": "Address"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "Zip",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 11,
							"row": 2,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.ZipCaption" },
						"bindTo": "Zip"
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainerGridLayout",
					"propertyName": "items",
					"name": "Primary",
					"values": {
						"layout": {
							"colSpan": 11,
							"rowSpan": 1,
							"column": 11,
							"row": 3,
							"layoutName": "MainContainerGridLayout"
						},
						"caption": { "bindTo": "Resources.Strings.PrimaryCaption" },
						"bindTo": "Primary"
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
					"name": "CloseButton",
					"values": {
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"wrapClass": ["close-button"],
						"items": [
							{
								"itemType": Terrasoft.ViewItemType.BUTTON,
								"classes": { "textClass": ["gki-grey-btn-style", "customize-button "] },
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