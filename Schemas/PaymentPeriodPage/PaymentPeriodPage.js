define("PaymentPeriodPage", [], function() {
	return {
		entitySchemaName: "PaymentPeriod",
		attributes: {
		},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "PaymentPeriodFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "PaymentPeriod"
				}
			},
			"ContractCashFlowDetail": {
				"schemaName": "ContractCashFlowDetail",
				"entitySchemaName": "ContractCashFlow",
				"filter": {
					"detailColumn": "PaymentPeriod",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Sector": {
				"dfae0d49-64c0-474f-8135-aee6d5ddd0b3": {
					"uId": "dfae0d49-64c0-474f-8135-aee6d5ddd0b3",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "Sector"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"CommissioningType": {
				"44f23363-31e8-4d3e-87d6-d0c025f92fd2": {
					"uId": "44f23363-31e8-4d3e-87d6-d0c025f92fd2",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "CommissioningType"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"TacitRenewal": {
				"5831d936-c211-4770-aa61-a761646bd5b8": {
					"uId": "5831d936-c211-4770-aa61-a761646bd5b8",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "TacRen"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"AnnuallyTerminable": {
				"a35cf9b0-2ccc-4811-85e8-45493e197616": {
					"uId": "a35cf9b0-2ccc-4811-85e8-45493e197616",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "AnnuallyTerminable"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"CommissionedPolicy": {
				"bc876476-86a7-4ff0-acaf-7c3ffb836b87": {
					"uId": "bc876476-86a7-4ff0-acaf-7c3ffb836b87",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "CommissionedPolicy"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"BrokerageTarif": {
				"98adb7b8-c04a-49d5-92c6-56c5123e7e35": {
					"uId": "98adb7b8-c04a-49d5-92c6-56c5123e7e35",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "BrokerageTarif"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Owner": {
				"f194c481-9e68-453d-b029-e1b350a52ef7": {
					"uId": "f194c481-9e68-453d-b029-e1b350a52ef7",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "Owner"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Manager": {
				"99893e09-7e04-4c18-b9dc-78aee5fc701e": {
					"uId": "99893e09-7e04-4c18-b9dc-78aee5fc701e",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "ManagerEmployee"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Network": {
				"b532179a-e935-4e2c-b3a5-f909813aadab": {
					"uId": "b532179a-e935-4e2c-b3a5-f909813aadab",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "NetworkText"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Broker": {
				"95029f6d-b182-4aca-9e8f-28200be7b057": {
					"uId": "95029f6d-b182-4aca-9e8f-28200be7b057",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "BrokerEmployee"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Contributor": {
				"6e160e74-d8d9-43ed-9fa4-9fc4cb8ac91c": {
					"uId": "6e160e74-d8d9-43ed-9fa4-9fc4cb8ac91c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "ContributorContact"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Client": {
				"ceee5146-8e39-4f3b-a559-f6369be65804": {
					"uId": "ceee5146-8e39-4f3b-a559-f6369be65804",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "Client"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"ClientType": {
				"7419e16d-0655-48b5-9ff8-55e79710e3e3": {
					"uId": "7419e16d-0655-48b5-9ff8-55e79710e3e3",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "ClientTpe"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"InsuranceCompany": {
				"55c32a18-9baa-42a7-9a94-2a897345c936": {
					"uId": "55c32a18-9baa-42a7-9a94-2a897345c936",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "InsuranceCompanyLookup"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"ManagedFDL": {
				"1e64c8ab-5548-4217-9856-780a33c80387": {
					"uId": "1e64c8ab-5548-4217-9856-780a33c80387",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "ManagedFDL"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			},
			"Premium": {
				"788500ec-eba1-4bce-957d-caa0c425fec5": {
					"uId": "788500ec-eba1-4bce-957d-caa0c425fec5",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "Contract",
							"attributePath": "Premium"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "Contract"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods:
		{
			// @override
			onEntityInitialized: function () {
				this.callParent(arguments);
				this.on("change:Contract", this.checkContractEmptyValue, this);

				if (this.isAddMode()) {
					this.on("change:StartDate", this.setNumberOfDays, this);
					this.on("change:EndDate", this.setNumberOfDays, this);
                }
			},
			/*
			 * @comment: filling with Contract
			 */
			// #region
			checkContractEmptyValue: function () {
				const contractId = this.get("Contract") ? this.get("Contract").value : null;
				if (!contractId) return;

				// array[PaymentPeriod, Contract]
				let array = new Array(
					["InsuranceCompany", "InsuranceCompanyLookup"],
					["Periodicity", "Periodicity"],
					["MainTerm", "MainTerm"],
					["BrokerageRate", "BrokerageRate"],
					["EndDate", "EndDate"],
					["StartDate", "StartDate"]
				);
				for (let item of array) {
					this.updateContractEmptyValue(item[0], item[1], contractId);
				}
			},

			updateContractEmptyValue: function (currentColumn, contractColumn, contractId) {
				var self = this;
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contract"
				});
				esq.addColumn(contractColumn);
				esq.getEntity(contractId, function (result) {
					if (result.success) {
						const entity = result.entity;

						var contractColumn = entity.get(contractColumn) ? entity.get(contractColumn) : null;
						if (contractColumn) {
							self.set(currentColumn, contractColumn);
                        }					
					}
				}, this);
			},

			setNumberOfDays: function () {
				const startDate = this.checkNull("StartDate"); 
				const endDate = this.checkNull("EndDate");
				if (!startDate || !endDate) return;

				// one day in ms
				const oneDay = 1000 * 60 * 60 * 24;
				let diffInTime = endDate.getTime() - startDate.getTime();
				let diffInDays = Math.round(diffInTime / oneDay);
				this.set("NumberOfDays", diffInDays);
				this.save({ isSilent: true });
			},
			// #endregion

			checkNull: function (column) {
				return this.get(column) ? this.get(column) : null;
			}
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name0aea4765-567c-437b-bf20-dabf62993080",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPe00ca184-3b3c-44ed-adcd-4a84689d2602",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contract",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP0c58398c-e4e9-4bcd-96fc-ff9635ac4834",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUPf133e69b-8f08-4e3e-b7c9-505fec9e870a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ClientType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "InsuranceCompanyd33d6da7-86e5-44f0-9a4e-b77fb7961e1d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "InsuranceCompany"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BOOLEAN946ae25a-2064-47dd-8616-cd2174717525",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ManagedFDL",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUP5e6704a3-6a63-4a39-bc8f-e547eaac58b1",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Currency",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "INTEGER4e2e3368-1414-48f5-8860-67a69db0966f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Premium",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "EndDate78e284f9-d0bf-4aa0-a8ba-2c272857578f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "EndDate",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIME11783835-c214-43e7-831a-8cf38710cbb5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "StartDate",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Sector3b556da0-fe9c-4f4e-9030-29dcc28cced9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "Sector"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP90048e45-9b70-4719-845f-6389d13c957f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUP83bf2ee5-c561-4aea-982b-2161d055998f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "CommissioningType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LOOKUPf95255fe-a3c7-4a7a-9c69-617f673cd217",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "Manager",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "BOOLEAN3b890062-9c70-488b-bfa5-37183de3a047",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "TacitRenewal",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "STRINGb3008262-b5be-445f-92d9-053b874b575c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "Network",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "BOOLEAN2f59c780-8c80-4c85-92a4-e7030843e9c6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "AnnuallyTerminable",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "LOOKUP14236f85-19f5-48ed-98d7-3699e069be2b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "Broker",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "BOOLEAN90f3afe8-6ca1-4303-82d9-1b983f432c7c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Header"
					},
					"bindTo": "CommissionedPolicy",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "LOOKUP58a0cc16-543c-408a-93a0-b7e9e45ec205",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "Header"
					},
					"bindTo": "Contributor",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "BrokerageTarifa7aab787-2e45-4247-a530-ae66ca7a3075",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "Header"
					},
					"bindTo": "BrokerageTarif"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "LOOKUPdf40dec5-1271-4f50-a84d-a56a18984a0a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 6,
						"layoutName": "Header"
					},
					"bindTo": "PaymentPeriodType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "CashFlowInformationTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.CashFlowInformationTabLabelTabCaption"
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
				"name": "ContractCashFlowDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "CashFlowInformationTabLabel",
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
					"order": 1
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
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
					"order": 2
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
