define("ContactAnniversaryPage", ["FDLCConstants"], function(constants) {
	return {
		entitySchemaName: "ContactAnniversary",
		attributes: {},
		messages: {
			"GetContactId": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
            }
        },
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ContactAnniversaryFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "ContactAnniversary"
				}
			},
			"GiftsDetail": {
				"schemaName": "GiftsDetail",
				"entitySchemaName": "ClientGifts",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"ActivityDetail": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "ContactAnniversary",
					"masterColumn": "Id"
				}
			},
			"GiftListDetail": {
				"schemaName": "GiftListDetail",
				"entitySchemaName": "GiftList",
				"filter": {
					"detailColumn": "Responsible",
					"masterColumn": "Contact"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Account": {
				"45575c85-492e-40db-9c62-38bc3f1afef5": {
					"uId": "45575c85-492e-40db-9c62-38bc3f1afef5",
					"enabled": false,
					"removed": true,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Client",
							"attributePath": "Account"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Client"
							}
						}
					]
				},
				"dd3e3afe-0abd-41ae-ba9c-2e578c57b7f3": {
					"uId": "dd3e3afe-0abd-41ae-ba9c-2e578c57b7f3",
					"enabled": true,
					"removed": true,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Client",
							"attributePath": "Account"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Client"
							}
						}
					]
				},
				"2b06b8b3-21d4-4483-aff1-c15fb3ffd45c": {
					"uId": "2b06b8b3-21d4-4483-aff1-c15fb3ffd45c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Client",
							"attributePath": "Account"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Client"
							}
						}
					]
				}
			},
			"Contact": {
				"6565d5ed-0e72-4616-a7d6-94b007013597": {
					"uId": "6565d5ed-0e72-4616-a7d6-94b007013597",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Client",
							"attributePath": "Contact"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Client"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			onEntityInitialized: function () {
				this.callParent(arguments);

				this.on("change:Contact", this.onChangedContactOrAccount, this);
				this.on("change:Account", this.onChangedContactOrAccount, this);
				this.on("change:AnniversaryType", this.onChangedContactOrAccount, this);

				this.onChangedContactOrAccount();
			},

			onChangedContactOrAccount: function () {
				var typeId = this.get("AnniversaryType")?.value;
				var type = this.get("AnniversaryType")?.displayValue;
				var contact = this.get("Contact")?.displayValue;
				var account = this.get("Account")?.displayValue;

				var resultNameString = "";

                if (type)
					resultNameString += type;

				if (typeId == constants.AnniversaryType.CompanyFoundationDay) {
					if (account)
						resultNameString += " " + account;
				}
				else {
					if (contact)
						resultNameString += " " + contact;
                }

				this.set("Name", resultNameString);
            },

			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("GetContactId", function () {
					return this.get("Contact");
				}, this, ["GetContactId"]);
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Date",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Date"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AnniversaryType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AnniversaryType"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NoteworthyEventsStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "NoteworthyEventsStatus"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "AnniversaryType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AnniversaryType"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Client",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Account2033a046-a516-41e8-91fa-8c1d8f6d7fc2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tabdf3156b7TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdf3156b7TabLabelTabCaption"
					},
					"items": [],
					"order": 0
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabdf3156b7TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GiftsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabdf3156b7TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabdf3156b7TabLabelGroup81b0c2f4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabdf3156b7TabLabelGroup81b0c2f4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabdf3156b7TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabdf3156b7TabLabelGridLayoutf3c74d3c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabdf3156b7TabLabelGroup81b0c2f4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Tabdf3156b7TabLabelGridLayoutf3c74d3c"
					},
					"bindTo": "Notes",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabdf3156b7TabLabelGridLayoutf3c74d3c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EventResult",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 3,
						"layoutName": "Tabdf3156b7TabLabelGridLayoutf3c74d3c"
					},
					"bindTo": "EventResult",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabdf3156b7TabLabelGridLayoutf3c74d3c",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GiftListTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GiftListTabLabelTabCaption"
					},
					"items": [],
					"order": 1
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GiftListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GiftListTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
					},
					"items": [],
					"order": 2
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Files",
				"values": {
					"itemType": 2
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesControlGroup",
				"values": {
					"itemType": 15,
					"caption": {
						"bindTo": "Resources.Strings.NotesGroupCaption"
					},
					"items": []
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"bindTo": "Notes",
					"dataValueType": 1,
					"contentType": 4,
					"layout": {
						"column": 0,
						"row": 0,
						"colSpan": 24
					},
					"labelConfig": {
						"visible": false
					},
					"controlConfig": {
						"imageLoaded": {
							"bindTo": "insertImagesToNotes"
						},
						"images": {
							"bindTo": "NotesImagesCollection"
						}
					}
				},
				"parentName": "NotesControlGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 3
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
