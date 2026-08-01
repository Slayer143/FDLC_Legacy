define("InvoicesPage", [], function () {
    return {
        entitySchemaName: "Invoices",
        attributes: {},
        modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
        messages: {
            "PaymentInvoicesDetailGridLoaded": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"GetMasterRecordClientId": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"CallReloadEntity": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
			}
        },
        details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "InvoicesFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Invoices"
				}
			},
			"VisaDetail": {
				"schemaName": "VisaDetailV2",
				"entitySchemaName": "InvoicesVisa",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Invoices"
				}
			},
			"InvoicesContractsDetail": {
				"schemaName": "InvoicesContractsDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Account",
					"masterColumn": "Account"
				}
			},
			"PaymentInvoicesDetail": {
				"schemaName": "PaymentInvoicesDetail",
				"entitySchemaName": "PaymentInvoices",
				"filter": {
					"detailColumn": "Invoices",
					"masterColumn": "Id"
				}
			},
			"ProposalDetail": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			},
			"OrdersDetail": {
				"schemaName": "OrdersDetail",
				"entitySchemaName": "Order",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			},
			"MailDetailb7472032": {
				"schemaName": "MailDetail",
				"entitySchemaName": "Mail",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV217986526": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Invoices",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail281ab93f": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
        businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"PrimaryContact": {
				"f310b937-4151-4099-8769-72d31a30ab2c": {
					"uId": "f310b937-4151-4099-8769-72d31a30ab2c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "BilledTo",
							"attributePath": "PrimaryContact"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "BilledTo"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
        methods: {
            // @override:
            onEntityInitialized: function () {
                this.callParent(arguments);

                this.sandbox.subscribe("PaymentInvoicesDetailGridLoaded", function (result) {
                    this.set("Subtotal", result.subtotal);
                    this.set("Vat", result.subtotal * 0.01 * this.get("Tax"));
                    this.set("TOTAL", result.subtotal + this.get("Vat"));
                    this.save();
				}, this, ["PaymentInvoicesDetailGridLoaded"]);

				this.sandbox.subscribe("GetMasterRecordClientId", function () {
					return this.get("Client");
				}, this, ["GetMasterRecordClientId"]);

				this.sandbox.subscribe("CallReloadEntity", function () {
					this.reloadEntity();
				}, this, ["CallReloadEntity"]);

                this.on("change:Account", function () {
                    this.updateDetail({ "detail": "InvoicesContractsDetail" });
                }, this);

                this.on("change:Tax", function () {
                    this.set("Vat", this.get("Subtotal") * 0.01 * this.get("Tax") );
                    this.set("TOTAL", this.get("Subtotal") + this.get("Vat"));
                    this.save();
                }, this);
            }
        },
        dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
        diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name70367c36-0e85-41a7-bc74-47e22c95e82c",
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
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Owner"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ContractStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ContractStatus"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUP722681c4-bb12-4e54-b865-0517952222d4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUP6ba1d5ab-48cd-483a-b210-83323d293d6c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "LoyaltyCard",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Client5f6083e6-bd74-40d4-b910-f3225f625d5f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Opportunity338d7698-6902-458c-a2d5-7b0904d47754",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Opportunity"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2c883155TabLabelTabCaption"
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
				"name": "Tab2c883155TabLabelGroup2f99f6f2",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2c883155TabLabelGroup2f99f6f2GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGridLayout4c1899db",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2c883155TabLabelGroup2f99f6f2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RemindOwner4079f2db-bee2-4f40-bf88-a6508baabd41",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayout4c1899db"
					},
					"bindTo": "RemindOwner"
				},
				"parentName": "Tab2c883155TabLabelGridLayout4c1899db",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RemindOn67f869c1-32bc-4dee-ab0a-5c26db0df073",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayout4c1899db"
					},
					"bindTo": "RemindOn"
				},
				"parentName": "Tab2c883155TabLabelGridLayout4c1899db",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InvoicesContractsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGroup275ebb31",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2c883155TabLabelGroup275ebb31GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2c883155TabLabelGroup275ebb31",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP33f24d34-6b58-45bd-8243-af4f069fa9e1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "From",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPd29a74ec-8775-4894-9735-f2ef5621afc7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "Region",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DATETIME04a9509d-d05c-4b6a-9de2-532a190bb09e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "DateBilInv",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP71288cac-ff52-486b-a03d-6779405b7c53",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "City",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER8aee5575-e5d7-4557-9e6a-aabf9ae1424e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "InvoiceNr",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING1c94c1e9-0edc-4ae3-9996-560cbe041231",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "Code",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUP9024ff08-39b2-4458-bfb8-4088548ee896",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "Currency",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "STRINGcc8c2053-6fdb-41bd-bcd0-0a2aef480f13",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "Street",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "LOOKUP97b79589-f253-45a1-9541-501f0307bd9e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "Country",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "STRINGe869ef14-2d69-48e0-91ba-2cf94eba6795",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab2c883155TabLabelGridLayoutb8e0dce4"
					},
					"bindTo": "ZIP",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb8e0dce4",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGroup704f82a7",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2c883155TabLabelGroup704f82a7GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2c883155TabLabelGroup704f82a7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPc470f655-b6b0-45ea-b600-1981f7161801",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "BilledTo",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPa860db1a-7f12-4059-8206-3e2b1b19a59d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "StateProvince",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PrimaryContact8db9ebd0-14a1-49dd-96ef-180da35dbdda",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "PrimaryContact"
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP531de03f-55f5-474f-9008-8a51c6d4cf49",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "CityFor",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER8d5020d7-86cf-442c-a119-b00856a996ad",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "KVK",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING5681290b-b608-4c24-95da-d062031d852b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "CodeFor",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "INTEGER2cbdbfa5-e974-465b-8e8f-eef810945c11",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "VATID",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "STRINGc49853ff-372d-49ab-8689-37220c2d0305",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "StreetFor",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "STRING83b909db-c3dc-4296-9e8c-49c327fd20e0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "For",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "STRING7e20c08d-4fd1-43ed-a073-ccf4f449ab61",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "ZipFor",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "LOOKUP59557db7-348d-40ca-96ea-3a83b86a8a8d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tab2c883155TabLabelGridLayoutb43f0f8f"
					},
					"bindTo": "CountryFor",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2c883155TabLabelGridLayoutb43f0f8f",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "PaymentInvoicesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGroupc5e08e7c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2c883155TabLabelGroupc5e08e7cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGridLayout87cda14e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2c883155TabLabelGroupc5e08e7c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER1c63c313-9c97-478b-8483-dc3949ee1a7a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayout87cda14e"
					},
					"bindTo": "Subtotal",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayout87cda14e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER18337c02-ee8b-4ee8-8424-a93cb04196be",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab2c883155TabLabelGridLayout87cda14e"
					},
					"bindTo": "Tax",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayout87cda14e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER8641a76b-135e-443f-9806-3473078dbf7b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab2c883155TabLabelGridLayout87cda14e"
					},
					"bindTo": "Vat",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayout87cda14e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FLOATd87866a4-2e55-4c9b-b6a2-b89432dbb69c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab2c883155TabLabelGridLayout87cda14e"
					},
					"bindTo": "Discount",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayout87cda14e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERa91f749f-5d24-4b3f-bb9d-3eccd8251622",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab2c883155TabLabelGridLayout87cda14e"
					},
					"bindTo": "TOTAL",
					"enabled": true
				},
				"parentName": "Tab2c883155TabLabelGridLayout87cda14e",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGroup8a019915",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2c883155TabLabelGroup8a019915GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab2c883155TabLabelGridLayout5c3d63e2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2c883155TabLabelGroup8a019915",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING7c43f64c-23d6-41b3-a01f-d4df8ebcb1ad",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2c883155TabLabelGridLayout5c3d63e2"
					},
					"bindTo": "ReverseCharge",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab2c883155TabLabelGridLayout5c3d63e2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING9c03eba8-f749-4cc5-8126-196c515154d0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2c883155TabLabelGridLayout5c3d63e2"
					},
					"bindTo": "PaymentTerms",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab2c883155TabLabelGridLayout5c3d63e2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ProposalDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "OrdersDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab2c883155TabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab29189175TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab29189175TabLabelTabCaption"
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
				"name": "MailDetailb7472032",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab29189175TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV217986526",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab29189175TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail281ab93f",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab29189175TabLabel",
				"propertyName": "items",
				"index": 2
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
			},
			{
				"operation": "insert",
				"name": "ApprovalsTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabVisaCaption"
					},
					"items": [],
					"order": 4
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "VisaDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ApprovalsTab",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_DIFF*/
    };
});
