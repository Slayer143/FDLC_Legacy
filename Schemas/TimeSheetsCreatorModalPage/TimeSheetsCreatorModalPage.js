  define("TimeSheetsCreatorModalPage", ["ModalBox", "css!TimeSheetsCreatorModalModule"], function (ModalBox) {
	return {
		entitySchemaName: "TimeSheets",
		attributes: {
			"IsEnabledSaveButton": {
				dataValueType: Terrasoft.DataValueType.BOOLEAN,
				value: true,
			},
			"CallbackSandboxId": {
				dataValueType: Terrasoft.DataValueType.TEXT,
				value: "",
			},
		},
		methods: {
			/**
			 * @override
			 */
			init: function () {
				this.callParent(arguments);
				this.setDefaultDate();
			},
			
			/**
			 * @override
			 */
			setValidationConfig: function () {
				this.addColumnValidator("Minutes", this.timeValidator);
				this.addColumnValidator("Hours", this.timeValidator);
				this.addColumnValidator("Minutes", this.minutesValidator);
				
				this.callParent(arguments);
			},
			
			setDefaultDate: function(){
				this.set("CreatedOn", new Date());
			},
			
			minutesValidator: function(){
				var invalidMessage = "";
				const hours = this.get("Hours");
				const minutes = this.get("Minutes");
				
				if (minutes < 0 ||
					minutes >= 60) {
					invalidMessage = this.get("Resources.Strings.MinutesValidatorMessage");
				}
				
				return {
					invalidMessage: invalidMessage
				};
			},
			
			timeValidator: function(){
				var invalidMessage = "";

				const hours = this.get("Hours");
				const minutes = this.get("Minutes");

				if (hours?.match(/[^0-9]/) ||
					minutes?.match(/[^0-9]/)) {
					invalidMessage = this.get("Resources.Strings.TimeValidatorMessage");
				}
				
				return {
					invalidMessage: invalidMessage
				};
			},
			
			onSaveButtonClick: function () {
				const isNotValidTime = !(this.validateColumn("Minutes") && this.validateColumn("Hours"));
				if(isNotValidTime){
					return;
				}
				
				var insert = this.Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "TimeSheets"
				});
				
				setParameterValue.call(this, "Activity", Terrasoft.DataValueType.GUID);
				setParameterValue.call(this, "Commentary", Terrasoft.DataValueType.TEXT);
				setParameterValue.call(this, "Minutes", Terrasoft.DataValueType.TEXT);
				setParameterValue.call(this, "Hours", Terrasoft.DataValueType.TEXT);
				setParameterValue.call(this, "CreatedOn", Terrasoft.DataValueType.DATE_TIME);

				insert.execute(function (response) {
                    if (response.success) {
						ModalBox.close();
                    }
				}, this);
				
				function setParameterValue(columnName, type){
					insert.setParameterValue(
						columnName, 
						this.get(columnName), 
						type
					);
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
					"items": [],
					"collapseEmptyRow": false
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"propertyName": "items",
				"name": "CaptionModulePage",
				"values": {
					"wrapClass": ["main-header-label"],
					"itemType": Terrasoft.ViewItemType.LABEL,
					"contentType": Terrasoft.ContentType.SHORT_TEXT,
					"caption": {bindTo: "Resources.Strings.CaptionModulePageCaption"},
					"layout": {"column": 6, "row": 0},
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"propertyName": "items",
				"name": "Hours",
				"values": {
					"bindTo": "Hours",
					"layout": {"column": 1, "row": 1, "colSpan": 10}
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"propertyName": "items",
				"name": "Minutes",
				"values": {
					"bindTo": "Minutes",
					"layout": {"column": 11, "row": 1, "colSpan": 5}
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"propertyName": "items",
				"name": "CreatedOn",
				"values": {
					"bindTo": "CreatedOn",
					"enabled": false,
					"layout": {"column": 1, "row": 2, "colSpan": 23}
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"propertyName": "items",
				"name": "Commentary",
				"values": {
					"bindTo": "Commentary",
					"layout": {
						"colSpan": 22,
						"rowSpan": 1,
						"column": 1,
						"row": 3,
						"layoutName": "Header"
					},
					"contentType": 0
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"name": "SaveButton",
				"propertyName": "items",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.GREEN,
					"click": {bindTo: "onSaveButtonClick"},
					"enabled": {
						"bindTo": "IsEnabledSaveButton"
					},
					"caption": {bindTo: "Resources.Strings.SaveButtonCaption"},
					"layout": { "column": 1, "row": 6, "colSpan": 3 }
				}
			},
			{
				"operation": "insert",
				"parentName": "MainGridContainer",
				"name": "CancelButton",
				"propertyName": "items",
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"style": Terrasoft.controls.ButtonEnums.style.BLUE,
					"click": {bindTo: "close"},
					"caption": {bindTo: "Resources.Strings.CancelButtonCaption"},
					"layout": { "column": 19, "row": 6, "colSpan": 3 }
				},
			},
		]
	};
});