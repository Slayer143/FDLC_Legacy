define("OrderPage", [], function() {
	return {
		entitySchemaName: "Order",
		attributes: {},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		messages: {
			"GetMasterRecordAccountId": {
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
				"entitySchemaName": "OrderFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Order"
				}
			},
			"VisaDetailV2": {
				"schemaName": "VisaDetailV2",
				"entitySchemaName": "OrderVisa",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Order"
				}
			},
			"OrderContractsDetail": {
				"schemaName": "OrderContractsDetail",
				"entitySchemaName": "Contract",
				"filterMethod": "orderContractsDetailFilter"
			},
			"OrderProductsDetail": {
				"schemaName": "OrderProductsDetail",
				"entitySchemaName": "Products",
				"filterMethod": "orderProductsDetailFilter"
			},
			"ProposalDetail": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Opportunity",
					"masterColumn": "Opportunity"
				}
			},
			"InvoicesDetail": {
				"schemaName": "InvoicesDetail",
				"entitySchemaName": "Invoices",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			},
			"MailDetailc87228b5": {
				"schemaName": "MailDetail",
				"entitySchemaName": "Mail",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			},
			"ActivityDetailV23a848e22": {
				"schemaName": "ActivityDetailV2",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Order",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetailfd540755": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Id",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			orderContractsDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();

				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
				filterGroup.add("ClientIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"Client",
					this.get("Client")
				));

				return filterGroup;
			},

			orderProductsDetailFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();

				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
				filterGroup.add("AccountIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL,
					"ToWhomAccounts",
					this.get("Account")
				));

				return filterGroup;
			},

			// @override:
			onEntityInitialized: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("GetMasterRecordAccountId", function () {
					return this.get("Account");
				}, this, ["GetMasterRecordAccountId"]);

				this.sandbox.subscribe("GetMasterRecordClientId", function () {
					return this.get("Client");
				}, this, ["GetMasterRecordClientId"]);

				this.sandbox.subscribe("CallReloadEntity", function () {
					this.reloadEntity();
				}, this, ["CallReloadEntity"]);

				this.on("change:Account", function () {
					this.updateDetail({ "detail": "OrderContractsDetail" });
					this.updateDetail({ "detail": "OrderProductsDetail" });
				}, this);
			}
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Named8824ead-2d8b-4255-924b-a43b2a2cddf2",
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
				"name": "Client78da753f-5b1b-4369-8db8-916576779433",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Customer",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Customer",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Total",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Total",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "Status",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PaymentAmount",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "PaymentAmount",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GeneralInformationTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabeafdf559TabLabelTabCaption"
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
				"name": "GeneralInformationLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabeafdf559TabLabelGroup4b5baf9eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "GeneralInformationTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GeneralInformationLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "GeneralInformationLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Opportunity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "GeneralInformationLabelGridLayout"
					},
					"bindTo": "Opportunity",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "GeneralInformationLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OrderChannel",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "GeneralInformationLabelGridLayout"
					},
					"bindTo": "OrderChannel",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "GeneralInformationLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PlannedEndDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "GeneralInformationLabelGridLayout"
					},
					"bindTo": "PlannedEndDate",
					"enabled": true
				},
				"parentName": "GeneralInformationLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ActualEndDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "GeneralInformationLabelGridLayout"
					},
					"bindTo": "ActualEndDate",
					"enabled": true
				},
				"parentName": "GeneralInformationLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "PaymentStatus",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "GeneralInformationLabelGridLayout"
					},
					"bindTo": "PaymentStatus",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "GeneralInformationLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DeliveryStatus",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "GeneralInformationLabelGridLayout"
					},
					"bindTo": "DeliveryStatus",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "GeneralInformationLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OrderContractsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OrderProductsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTab",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ProposalDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTab",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "InvoicesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInformationTab",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DeliveryTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba2aab198TabLabelTabCaption"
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
				"name": "DeliveryTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba2aab198TabLabelGroupd7f6a960GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "DeliveryTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DeliveryTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "DeliveryTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OrderDeliveryType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "DeliveryTabLabelGridLayout"
					},
					"bindTo": "OrderDeliveryType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "DeliveryTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OrderPaymentType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "DeliveryTabLabelGridLayout"
					},
					"bindTo": "OrderPaymentType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "DeliveryTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "RecipientInformationLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba2aab198TabLabelGroupe387a07cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "DeliveryTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "RecipientInformationLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "RecipientInformationLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Phone",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "RecipientInformationLabelGridLayout"
					},
					"bindTo": "Phone",
					"enabled": true
				},
				"parentName": "RecipientInformationLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RecipientName",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "RecipientInformationLabelGridLayout"
					},
					"bindTo": "RecipientName",
					"enabled": true
				},
				"parentName": "RecipientInformationLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "RecipientInformationLabelGridLayout"
					},
					"bindTo": "Notes"
				},
				"parentName": "RecipientInformationLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab7b793c0cTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab7b793c0cTabLabelTabCaption"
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
				"name": "MailDetailc87228b5",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7b793c0cTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivityDetailV23a848e22",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7b793c0cTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "MeetingsDetailfd540755",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7b793c0cTabLabel",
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
					"order": 3
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 3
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
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 4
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
					"order": 5
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "VisaDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ApprovalsTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "RecipientInformationLabelGridLayout"
					},
					"bindTo": "Notes"
				},
				"index": 1
			}
		]/**SCHEMA_DIFF*/
	};
});
