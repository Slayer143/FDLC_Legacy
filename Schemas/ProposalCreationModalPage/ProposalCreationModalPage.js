  define("ProposalCreationModalPage", ["ModalBox", "css!ProposalCreationModalModule"],
	 function (ModalBox) {
		return {
			attributes: {
				"OpportunityId": {
					"dataValueType": Terrasoft.DataValueType.GUID,
				    "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				},
				"Number": {
					"dataValueType": Terrasoft.DataValueType.TEXT,
				    "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				},
				"ProposalType": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
				    "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
					"referenceSchemaName": "ProposalType"
				},
				"SellerMemo": {
					"dataValueType": Terrasoft.DataValueType.TEXT,
				    "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				}
			},
			methods: {
				close: function () {
					ModalBox.close();
                },

				onSaveButtonClick: function () {
					var context = this;
					if (this.get("Number")?.length > 0) {
						var insert = Ext.create("Terrasoft.InsertQuery", {
							rootSchemaName: "Proposal"
						});

						insert.setParameterValue("Nubmer", this.get("Number"), Terrasoft.DataValueType.TEXT);
						insert.setParameterValue("SellerMemo", this.get("SellerMemo"), Terrasoft.DataValueType.TEXT);
						insert.setParameterValue("Opportunity", this.get("OpportunityId"), Terrasoft.DataValueType.GUID);
						insert.setParameterValue("ProposalType", this.get("ProposalType"), Terrasoft.DataValueType.GUID);

						insert.execute();
						context.close();
						context.sandbox.publish("CallReloadGridData", null, ["CallReloadGridData"]);
                    }
				}
			},
			diff: [
				{
					"operation": "insert",
					"name": "MainContainer",
					"propertyName": "items",
					"values": {
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"items": []
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainer",
					"propertyName": "items",
					"name": "MainGridContainer",
					"values": {
						"itemType": Terrasoft.ViewItemType.GRID_LAYOUT,
						"items": []
					}
				},
				{
					"operation": "insert",
					"parentName": "MainGridContainer",
					"propertyName": "items",
					"name": "Number",
					"values": {
						"bindTo": "Number",
						"caption": {
							"bindTo": "Resources.Strings.NumberCaption"
						},
						"layout": {
							"column": 0, 
							"row": 0, 
							"colSpan": 13
						},
					}
				},
				{
					"operation": "insert",
					"parentName": "MainGridContainer",
					"propertyName": "items",
					"name": "ProposalType",
					"values": {
						"bindTo": "ProposalType",
						"caption": {
							"bindTo": "Resources.Strings.ProposalTypeCaption"
						},
						"layout": {
							"column": 0,
							"row": 1,
							"colSpan": 13
						},
						"contentType": Terrasoft.ContentType.ENUM,
					}
				},
				{
					"operation": "insert",
					"parentName": "MainGridContainer",
					"propertyName": "items",
					"name": "SellerMemo",
					"values": {
						"bindTo": "SellerMemo",
						"caption": {
							"bindTo": "Resources.Strings.SellerMemoCaption"
						},
						"layout": {
							"column": 0,
							"row": 2,
							"colSpan": 13
						},
						"contentType": Terrasoft.ContentType.LONG_TEXT,
					}
				},
				{
					"operation": "insert",
					"parentName": "MainGridContainer",
					"name": "SaveButton",
					"propertyName": "items",
					"values": {
						"itemType": Terrasoft.ViewItemType.BUTTON,
						"style": Terrasoft.controls.ButtonEnums.style.BLUE,
						"click": {
							bindTo: "onSaveButtonClick"
						},
						"caption": {
							bindTo: "Resources.Strings.SaveButtonCaption"
						},
						"layout": { 
							"column": 5, 
							"row": 3, 
							"colSpan": 13
						}
					}
				}
			]
		};
	});