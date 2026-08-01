[
	{
		"operation": "insert",
		"name": "settings",
		"values": {
			"entitySchemaName": "Proposal",
			"details": [],
			"columnSets": [],
			"localizableStrings": {
				"SocialMessageDetailCaptionProposal_caption": "Feed",
				"primaryColumnSetProposal_caption": "General information"
			},
			"settingsType": "RecordPage",
			"operation": "insert"
		}
	},
	{
		"operation": "insert",
		"name": "SocialMessageDetailV2StandardDetail",
		"values": {
			"caption": "SocialMessageDetailCaptionProposal_caption",
			"entitySchemaName": "SocialMessage",
			"showForVisibleModule": true,
			"filter": {
				"detailColumn": "EntityId",
				"masterColumn": "Id"
			},
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "details",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "primaryColumnSet",
		"values": {
			"items": [],
			"rows": 1,
			"entitySchemaName": "Proposal",
			"caption": "primaryColumnSetProposal_caption",
			"position": 0,
			"operation": "insert"
		},
		"parentName": "settings",
		"propertyName": "columnSets",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "42e68880-b5b6-4163-8d66-e7afe5280447",
		"values": {
			"row": 0,
			"content": "Nubmer",
			"columnName": "Nubmer",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 0
	},
	{
		"operation": "insert",
		"name": "4a7e87f9-f1dd-43cb-942b-9da62b6eef37",
		"values": {
			"row": 1,
			"content": "Account",
			"columnName": "Account",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 1
	},
	{
		"operation": "insert",
		"name": "cc089110-8f6a-4155-a277-8f11cb438561",
		"values": {
			"row": 2,
			"content": "Actual date",
			"columnName": "ActualDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 2
	},
	{
		"operation": "insert",
		"name": "793e80b6-379c-4a0c-bf14-3aa01899561a",
		"values": {
			"row": 3,
			"content": "Contact",
			"columnName": "Contact",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 3
	},
	{
		"operation": "insert",
		"name": "ef8bb934-4e51-4daa-a17c-bbccce5d4ac1",
		"values": {
			"row": 4,
			"content": "Created by",
			"columnName": "CreatedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 4
	},
	{
		"operation": "insert",
		"name": "ca794004-37da-4ea6-a92c-f5d73dee750f",
		"values": {
			"row": 5,
			"content": "Created on",
			"columnName": "CreatedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 5
	},
	{
		"operation": "insert",
		"name": "b0608755-cdc8-4e4e-880d-118b0b239f77",
		"values": {
			"row": 6,
			"content": "Currency",
			"columnName": "Currency",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 6
	},
	{
		"operation": "insert",
		"name": "7592def1-12d4-4aa4-b37e-785c75341370",
		"values": {
			"row": 7,
			"content": "Currency payment",
			"columnName": "CurrencyPayment",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 7
	},
	{
		"operation": "insert",
		"name": "ac44d320-1c7a-408e-bcfd-702e4c738547",
		"values": {
			"row": 8,
			"content": "Currency total",
			"columnName": "CurrencyTotal",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 8
	},
	{
		"operation": "insert",
		"name": "57cbb0a9-de29-45e7-814c-460e451380dc",
		"values": {
			"row": 9,
			"content": "Date",
			"columnName": "Date",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 9
	},
	{
		"operation": "insert",
		"name": "61ebc715-183b-42da-924a-944a7f69270d",
		"values": {
			"row": 10,
			"content": "Delivery address",
			"columnName": "DeliveryAddress",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 10
	},
	{
		"operation": "insert",
		"name": "3eb49ef2-1029-4849-87c4-f2b3b50e16a2",
		"values": {
			"row": 11,
			"content": "Delivery status",
			"columnName": "DeliveryStatus",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 11
	},
	{
		"operation": "insert",
		"name": "82964540-e9c4-42be-9bab-8af9a8067e54",
		"values": {
			"row": 12,
			"content": "Delivery type",
			"columnName": "DeliveryType",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 12
	},
	{
		"operation": "insert",
		"name": "0d16c33a-ad51-4919-a034-13488379d930",
		"values": {
			"row": 13,
			"content": "Exchange rate",
			"columnName": "ExchangeRate",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 13
	},
	{
		"operation": "insert",
		"name": "4a57596b-784a-4ef2-9f04-f20f0db732ae",
		"values": {
			"row": 14,
			"content": "Id",
			"columnName": "Id",
			"dataValueType": 0,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 14
	},
	{
		"operation": "insert",
		"name": "9de7e5da-0244-4d84-aab4-66f7167a2d6f",
		"values": {
			"row": 15,
			"content": "Modified by",
			"columnName": "ModifiedBy",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 15
	},
	{
		"operation": "insert",
		"name": "92143bc1-0bd5-47f1-bab6-417833c12b8e",
		"values": {
			"row": 16,
			"content": "Modified on",
			"columnName": "ModifiedOn",
			"dataValueType": 7,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 16
	},
	{
		"operation": "insert",
		"name": "5ab78a1e-4fbb-49d8-9033-1fc14a421a71",
		"values": {
			"row": 17,
			"content": "Notes",
			"columnName": "Notes",
			"dataValueType": 1,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 17
	},
	{
		"operation": "insert",
		"name": "1f398967-51f0-42ff-a17b-b1701dabd817",
		"values": {
			"row": 18,
			"content": "Owner",
			"columnName": "Owner",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 18
	},
	{
		"operation": "insert",
		"name": "dbe33efb-09e5-4dd0-8834-28258e23391a",
		"values": {
			"row": 19,
			"content": "Payment amount",
			"columnName": "PaymentAmount",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 19
	},
	{
		"operation": "insert",
		"name": "8a9b238b-793a-4473-a8ae-1b9954c56ddc",
		"values": {
			"row": 20,
			"content": "Payment status",
			"columnName": "PaymentStatus",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 20
	},
	{
		"operation": "insert",
		"name": "f5d86d1f-7e6c-49fa-a3d3-0f2e757d8c0b",
		"values": {
			"row": 21,
			"content": "Payment type",
			"columnName": "PaymentType",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 21
	},
	{
		"operation": "insert",
		"name": "335e5fd2-7bbb-4e1e-9b3c-0a7dd04902d9",
		"values": {
			"row": 22,
			"content": "Planned date",
			"columnName": "PlannedDate",
			"dataValueType": 8,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 22
	},
	{
		"operation": "insert",
		"name": "7e6537f0-7c4b-4633-801e-44a5c2abfabc",
		"values": {
			"row": 23,
			"content": "Status",
			"columnName": "Status",
			"dataValueType": 10,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 23
	},
	{
		"operation": "insert",
		"name": "f14c8690-3890-4f33-88b9-84f33da79e02",
		"values": {
			"row": 24,
			"content": "Total",
			"columnName": "Total",
			"dataValueType": 6,
			"operation": "insert"
		},
		"parentName": "primaryColumnSet",
		"propertyName": "items",
		"index": 24
	}
]