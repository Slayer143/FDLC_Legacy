define("ContractPage", ["ServiceHelper", "Contract1PageResources", "FDLCConstants", "css!Style"], function (ServiceHelper, resources, FDLCConstants) {
	return {
		entitySchemaName: "Contract",
		attributes: {
			"CompletenesValue": {
				"dataValueType": Terrasoft.DataValueType.INTEGER,
				"value": 0
			},
			"ClientProfileVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"AccountProfileVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"ClientContact": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": null
			},
			"ClientAccount": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": null
			},
			"Manager": {
				"lookupListConfig": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
					"filter": function () {
						return this.getManagerFilter();
					}
				}
			},
			"Contributor": {
				"caption": { "bindTo": "Resources.Strings.ContributorCaption" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"multiLookupColumns": ["ContributorContact", "ContributorAccount"],
			},
			"Broker": {
				"caption": { "bindTo": "Resources.Strings.BrokerCaption" },
				"dataValueType": this.Terrasoft.DataValueType.LOOKUP,
				"multiLookupColumns": ["BrokerContact", "BrokerAccount"],
			},
			"Owner": {
				"lookupListConfig": {
					"dataValueType": Terrasoft.DataValueType.LOOKUP,
					"filter": function () {
						return this.getOwnerFilter();
					}
				}
			},
			"Client": {
				"lookupListConfig": {
					"columns": ["Contact", "Account"]
				}
			},
			"Client.Account": {
				"lookupListConfig": {
					"columns": ["PrimaryContact"]
				}
			}
		},
		modules: /**SCHEMA_MODULES*/{
			"ClientProfile": {
				"config": {
					"isSchemaConfigInitialized": true,
					"useHistoryState": false,
					"schemaName": "ContactProfileSchema",
					"parameters": {
						"viewModelConfig": {
							"masterColumnName": "ClientContact",
							"profileColumnName": "Client"
						}
					}
				}
			},
			"AccountProfile": {
				"config": {
					"schemaName": "AccountProfileSchema",
					"isSchemaConfigInitialized": true,
					"useHistoryState": false,
					"parameters": {
						"viewModelConfig": {
							"masterColumnName": "ClientAccount",
							"profileColumnName": "Account"
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "ContractFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Contract"
				}
			},
			"CarContractDetail": {
				"schemaName": "CarContractDetail",
				"entitySchemaName": "CarContract",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"CalculationCarContractDetail": {
				"schemaName": "CalculationCarContractDetail",
				"entitySchemaName": "CalculationCarContract",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"CarContractDetail2": {
				"schemaName": "CarContractDetail",
				"entitySchemaName": "CarContract",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"CalculationCarContractDetail2": {
				"schemaName": "CalculationCarContractDetail",
				"entitySchemaName": "CalculationCarContract",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContractCarContractDetail2": {
				"schemaName": "ContractCarContractDetail",
				"entitySchemaName": "ContractCarContract",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"ContractCarContractDetail": {
				"schemaName": "ContractCarContractDetail",
				"entitySchemaName": "ContractCarContract",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"PaymentPeriodDetail": {
				"schemaName": "PaymentPeriodDetail",
				"entitySchemaName": "PaymentPeriod",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"InsuredEstateDetailCombiHousehold": {
				"schemaName": "InsuredEstateDetail",
				"entitySchemaName": "InsuredEstate",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"InsuredEstateDetailBuildingEnsurance": {
				"schemaName": "InsuredEstateDetail",
				"entitySchemaName": "InsuredEstate",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"InsuredEstateDetailCRBuildings": {
				"schemaName": "InsuredEstateDetail",
				"entitySchemaName": "InsuredEstate",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"InsuredEstateDetailPropsHousehold": {
				"schemaName": "InsuredEstateDetail",
				"entitySchemaName": "InsuredEstate",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"MedicineInsuranceDetailHealthIndividualFund": {
				"schemaName": "MedicineInsuranceDetail",
				"entitySchemaName": "MedicineInsurance",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"MedicineInsuranceDetailHealthAccidentLoss": {
				"schemaName": "MedicineInsuranceDetail",
				"entitySchemaName": "MedicineInsurance",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"MedicineInsuranceDetailHealthDailyBenefits": {
				"schemaName": "MedicineInsuranceDetail",
				"entitySchemaName": "MedicineInsurance",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"LifeInsuranceDetailLifeInsuranceCapital": {
				"schemaName": "LifeInsuranceDetail",
				"entitySchemaName": "LifeInsurance",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"MedicineInsuranceDetailHealthCollective": {
				"schemaName": "MedicineInsuranceDetail",
				"entitySchemaName": "MedicineInsurance",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"LifeInsuranceDetailLifeInsurancePension": {
				"schemaName": "LifeInsuranceDetail",
				"entitySchemaName": "LifeInsurance",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail9c7c56e1": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Contract",
					"masterColumn": "Id"
				}
			},
			"ContactCarDetail": {
				"schemaName": "ContactCarDetail",
				"entitySchemaName": "ContactCar",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"OpportunitiesDetail9c4c702a": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "Contracts",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Agency": {
				"29f8451c-9bdc-4acc-b62e-66fcc1757eba": {
					"uId": "29f8451c-9bdc-4acc-b62e-66fcc1757eba",
					"enabled": true,
					"removed": false,
					"ruleType": 1,
					"baseAttributePatch": "Type",
					"comparisonType": 3,
					"autoClean": false,
					"autocomplete": false,
					"type": 0,
					"value": "57412fad-53e6-df11-971b-001d60e938c6",
					"dataValueType": 10
				}
			},
			"Tabe38c7925TabLabel": {
				"e988112a-e6c3-4019-8c13-f63e8afbebe8": {
					"uId": "e988112a-e6c3-4019-8c13-f63e8afbebe8",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "8f0d5194-259f-4ec3-94c7-9d5fd87f5674",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Broker": {
				"992e5de6-9909-4614-9c0e-b001da33e3ef": {
					"uId": "992e5de6-9909-4614-9c0e-b001da33e3ef",
					"enabled": true,
					"removed": true,
					"ruleType": 1,
					"baseAttributePatch": "Type",
					"comparisonType": 3,
					"autoClean": false,
					"autocomplete": false,
					"type": 0,
					"value": "57412fad-53e6-df11-971b-001d60e938c6",
					"dataValueType": 10
				}
			},
			"Owner": {
				"ab795a06-dcd2-4a2d-bf0b-9f1d37297cdd": {
					"uId": "ab795a06-dcd2-4a2d-bf0b-9f1d37297cdd",
					"enabled": true,
					"removed": false,
					"ruleType": 1,
					"baseAttributePatch": "Type",
					"comparisonType": 3,
					"autoClean": false,
					"autocomplete": false,
					"type": 0,
					"value": "60733efc-f36b-1410-a883-16d83cab0980",
					"dataValueType": 10
				}
			},
			"Contributor": {
				"f3f24482-5afd-4586-812c-4518f7bef3c8": {
					"uId": "f3f24482-5afd-4586-812c-4518f7bef3c8",
					"enabled": true,
					"removed": true,
					"ruleType": 1,
					"baseAttributePatch": "Type",
					"comparisonType": 3,
					"autoClean": false,
					"autocomplete": false,
					"type": 0,
					"value": "57412fad-53e6-df11-971b-001d60e938c6",
					"dataValueType": 10
				}
			},
			"Tab3e045770TabLabel": {
				"1db8a2c4-0287-43c9-bce3-1ac8654e694f": {
					"uId": "1db8a2c4-0287-43c9-bce3-1ac8654e694f",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "312c26b7-7805-405a-ab3a-1f84751f4d67",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab52f4cb95TabLabel": {
				"7fac7a07-01ce-4e95-92a6-e32a9f6640c3": {
					"uId": "7fac7a07-01ce-4e95-92a6-e32a9f6640c3",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "a70faece-1e86-4ef5-8117-7b0fbb7977f6",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab4fa1cc9bTabLabel": {
				"373745e9-301f-4564-be29-9aaf595c35e2": {
					"uId": "373745e9-301f-4564-be29-9aaf595c35e2",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "f031d2b7-4025-4fc9-be1d-24b18f4192ff",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabd96849fcTabLabel": {
				"3d44d29c-bb1b-4cf0-bb85-29625a3eda1a": {
					"uId": "3d44d29c-bb1b-4cf0-bb85-29625a3eda1a",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "5eb3b05b-dcd9-47ff-9af3-ee399d727c8e",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab148305f2TabLabel": {
				"662f1579-0d0f-4233-bf2c-391de389efb8": {
					"uId": "662f1579-0d0f-4233-bf2c-391de389efb8",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "2653c27c-fa52-4680-bc49-de39c6279038",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabb7293349TabLabel": {
				"d68f6bb5-7b95-41b2-aa68-608b6ca872e4": {
					"uId": "d68f6bb5-7b95-41b2-aa68-608b6ca872e4",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "ade36cec-49e5-48a3-9b41-08b6d3347a79",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabfcfc33fdTabLabel": {
				"0681ae1f-d495-4ad6-bd68-021b0b011338": {
					"uId": "0681ae1f-d495-4ad6-bd68-021b0b011338",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "24c43223-bbc0-4f3c-9f61-d142e4310277",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabba9c2cf4TabLabel": {
				"ab1237f9-d39c-4366-b426-79462eeaf17f": {
					"uId": "ab1237f9-d39c-4366-b426-79462eeaf17f",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "90c0f740-2ada-48f2-b4d9-cab2fa066d7f",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab20056193TabLabel": {
				"2ffae20f-c52a-481f-8f13-fd20d515fa57": {
					"uId": "2ffae20f-c52a-481f-8f13-fd20d515fa57",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "7b5c668e-4e97-4118-8120-d795ebf256b9",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab0616ecd8TabLabel": {
				"f97e92f6-3058-49c1-aecb-4d2ac81c060e": {
					"uId": "f97e92f6-3058-49c1-aecb-4d2ac81c060e",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "b970c7ec-2b05-4c98-af6d-5ec911d620fb",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab70c01d81TabLabel": {
				"15f4e003-a368-45c6-a362-0ccb18957d94": {
					"uId": "15f4e003-a368-45c6-a362-0ccb18957d94",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "8a1651a7-f601-45e4-81d0-d88c811f5d1e",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab93c21c76TabLabel": {
				"f1ee18b6-4590-4029-80dd-7288d819ad1f": {
					"uId": "f1ee18b6-4590-4029-80dd-7288d819ad1f",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "7401f524-2e9f-45f0-94e0-d1c0379d5785",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab9648c662TabLabel": {
				"ea18d7f4-af57-4031-867c-504b401bab88": {
					"uId": "ea18d7f4-af57-4031-867c-504b401bab88",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "c83220a5-d45c-4f17-bcbf-d8cc426e9f09",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabd3d46c5fTabLabel": {
				"c783e826-e358-4af3-bf8c-abbc7f6031ac": {
					"uId": "c783e826-e358-4af3-bf8c-abbc7f6031ac",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "2b4f4b5d-f887-42aa-af15-3bc0be096fe6",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab8f62c714TabLabel": {
				"5a098229-e9b7-470d-97fa-9038dee05a54": {
					"uId": "5a098229-e9b7-470d-97fa-9038dee05a54",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "c748315a-230e-42d0-9774-985ef25b050f",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab68d264a9TabLabel": {
				"cfc25032-31fe-4bd2-ba40-80a35626a75f": {
					"uId": "cfc25032-31fe-4bd2-ba40-80a35626a75f",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "26c7e1cc-2ca0-4a6d-86f3-5678969a4e01",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab2b51d505TabLabel": {
				"51687010-2d8e-40c9-888c-2959703f6cf4": {
					"uId": "51687010-2d8e-40c9-888c-2959703f6cf4",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "4302a3f0-4d03-4dc8-a479-87503c6784ed",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab45e2a9dbTabLabel": {
				"eced5c00-b815-4b8e-87cc-f99466068e34": {
					"uId": "eced5c00-b815-4b8e-87cc-f99466068e34",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "02bd65c9-8985-4958-a0ed-b8825eae7b88",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabc63aefecTabLabel": {
				"15432770-5cc8-43fd-b96a-697dc409140a": {
					"uId": "15432770-5cc8-43fd-b96a-697dc409140a",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "f610ab7f-39b9-428b-9c58-12785b9cc0c4",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab5eb54924TabLabel": {
				"f981642f-6039-4c3e-ab57-f6e4189d5d21": {
					"uId": "f981642f-6039-4c3e-ab57-f6e4189d5d21",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "ab929afc-bc30-41c3-8f50-3213e784f525",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab79944c52TabLabel": {
				"b0e61f02-1423-4193-ad84-b55d84bd4289": {
					"uId": "b0e61f02-1423-4193-ad84-b55d84bd4289",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "3896e3a4-a0e8-48a8-ab4e-f7861d70ab78",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabed22e0e9TabLabel": {
				"7e469f51-9bb9-459e-b6ac-ec583a91fbe6": {
					"uId": "7e469f51-9bb9-459e-b6ac-ec583a91fbe6",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "309c1ff3-d716-4410-b1cf-c6ac0ff2ca42",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabbc8df417TabLabel": {
				"4f127243-2e98-4704-8967-fcb0923d8c65": {
					"uId": "4f127243-2e98-4704-8967-fcb0923d8c65",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "ef4d7b48-13b0-4c02-8579-adf4e6f8a381",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabb394d5baTabLabel": {
				"92239023-2a56-4f8f-affa-de155dbeb78f": {
					"uId": "92239023-2a56-4f8f-affa-de155dbeb78f",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "759bcd60-6608-4470-860d-7248b7a1594c",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab0684c89bTabLabel": {
				"51b14c44-2ff1-49ba-865a-859141dc58e4": {
					"uId": "51b14c44-2ff1-49ba-865a-859141dc58e4",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "8261ef60-a1a5-4bad-a5a2-118b239c09ed",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabbe877540TabLabel": {
				"23f4d354-6b0c-40ff-a5f5-4f47c6eb3526": {
					"uId": "23f4d354-6b0c-40ff-a5f5-4f47c6eb3526",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "234332c0-ce59-4338-bf1a-dfa49cfa4ffa",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab74f8d3caTabLabel": {
				"d616d413-d15c-4ced-97e0-fff4206ce248": {
					"uId": "d616d413-d15c-4ced-97e0-fff4206ce248",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "0d25e207-4c38-4301-8a6d-f8a1f65e20a3",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabf5bfe625TabLabel": {
				"3423f8a4-3283-49cd-89c9-b4b2d283fa8b": {
					"uId": "3423f8a4-3283-49cd-89c9-b4b2d283fa8b",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "5cb8cee3-5ba8-4c0b-857e-d941f4245e2b",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab65354d92TabLabel": {
				"36640e06-08c6-4cf7-95ff-ca07ff10377c": {
					"uId": "36640e06-08c6-4cf7-95ff-ca07ff10377c",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "a8b72b39-2186-49a2-8577-00d534b60f8c",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab6c0b50a5TabLabel": {
				"2b060fa5-3680-46e1-ab15-458abc1e77c4": {
					"uId": "2b060fa5-3680-46e1-ab15-458abc1e77c4",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "b05dc7b5-196b-4078-836e-e91c8398c1d6",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab6c0f4ce3TabLabel": {
				"866c5b96-de72-463e-ae33-75da3896a0c9": {
					"uId": "866c5b96-de72-463e-ae33-75da3896a0c9",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "90452a22-eb14-4eb2-80e8-dcc35def8594",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab818f8bb4TabLabel": {
				"b35c7951-03ac-4c84-b651-1952029c2ba1": {
					"uId": "b35c7951-03ac-4c84-b651-1952029c2ba1",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "79574e8d-d6ca-4920-ac1d-bc6283bfb91f",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab117a3858TabLabel": {
				"dd9ab0e0-6923-47e2-85c2-bce7116618e1": {
					"uId": "dd9ab0e0-6923-47e2-85c2-bce7116618e1",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "9f97afce-ac26-4712-9295-de04a6aa4074",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab18e72d23TabLabel": {
				"74cef5d1-0cd4-41f0-b377-cd4a51275912": {
					"uId": "74cef5d1-0cd4-41f0-b377-cd4a51275912",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "b0dc3627-99b9-42a5-a021-54f0f79acc8a",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab465314e9TabLabel": {
				"41838e4c-7c3d-4c74-b9a0-6e160982d9f4": {
					"uId": "41838e4c-7c3d-4c74-b9a0-6e160982d9f4",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "f600bce5-8277-4a0f-b513-ea7c6eff18be",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Taba163323fTabLabel": {
				"2c0aa18e-dda5-4b39-b67d-b5005e17d9fe": {
					"uId": "2c0aa18e-dda5-4b39-b67d-b5005e17d9fe",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "80711749-3218-471f-a650-363612c2224f",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab4b3245bfTabLabel": {
				"ea9c6028-01df-44c8-be4e-5e7da0bd2888": {
					"uId": "ea9c6028-01df-44c8-be4e-5e7da0bd2888",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "8e60d0bb-95c0-4bab-9805-3020e3939883",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tabced9f6faTabLabel": {
				"761d427b-72ee-4ede-8d04-e985a22a8c40": {
					"uId": "761d427b-72ee-4ede-8d04-e985a22a8c40",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "914c3a89-afdd-47c6-925d-01fdd40409d0",
								"dataValueType": 10
							}
						}
					]
				}
			},
			"Tab7db23ec4TabLabel": {
				"50e5e55c-caa8-4f63-9981-e59b1b4359d0": {
					"uId": "50e5e55c-caa8-4f63-9981-e59b1b4359d0",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 0,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 3,
							"leftExpression": {
								"type": 1,
								"attribute": "Sector"
							},
							"rightExpression": {
								"type": 0,
								"value": "02e7a105-9f4b-49e9-aaa2-c02f40556c84",
								"dataValueType": 10
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			// @override:
			init: function () {
				this.set("MissingParametersCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
				this.callParent(arguments);
				this.changeBroker();
			},

			// @override:
			onEntityInitialized: function () {
				this.callParent(arguments);
				this.fillingCompletenesIndicator();
				this.setClientProfile();
				this.on("change:Name", function () {
					this.fillingCompletenesIndicator();
				}, this);
				this.on("change:Client", function () {
					this.fillingCompletenesIndicator();
					this.setClientProfile();
				}, this);
				this.on("change:ClientTpe", function () {
					this.fillingCompletenesIndicator();
				}, this);
				this.on("change:ManagedFDL", function () {
					this.fillingCompletenesIndicator();
				}, this);
				this.on("change:Currency", function () {
					this.fillingCompletenesIndicator();
				}, this);
				this.on("change:Premium", function () {
					this.fillingCompletenesIndicator();
				}, this);
				this.on("change:NoticePeriod", function () {
					this.changeStatusInNotice();
				}, this);
			},
			// @override:
			setValidationConfig: function () {
				this.callParent(arguments);
				this.addColumnValidator("NoticePeriod", this.noticeValidator);
				this.addColumnValidator("MainTerm", this.deadlineValidator);
			},

			setClientProfile: function () {
				// @comment: Personal Client
				var contact = this.checkNull("Client") ? this.get("Client").Contact : null;
				if (contact) {
					this.set("ClientContact", contact);
					this.set("ClientProfileVisible", true);
					this.set("AccountProfileVisible", false);
					return;
				}

				// @comment: Entity Client
				var account = this.checkNull("Client") ? this.get("Client").Account : null;
				if (!account) return;

				var self = this;
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Account"
				});
				esq.addColumn("PrimaryContact");
				esq.getEntity(account?.value, function (result) {
					if (result.success) {
						const entity = result.entity;

						contact = entity.get("PrimaryContact");
						if (contact) {
							self.set("ClientContact", contact);
							self.set("ClientProfileVisible", true);
						}
						else {
							self.set("ClientProfileVisible", false);
						}
					}
				}, this);

				if (account) {
					this.set("ClientAccount", account);
					this.set("AccountProfileVisible", true);
				}
				else {
					this.set("AccountProfileVisible", false);
				}
			},

			changeBroker: function () {
				var broker = this.checkNull("Broker");

				if (broker)
					this.set("BrokerText", broker);
			},
			getOwnerFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

				var idFilter = Terrasoft.createColumnInFilterWithParameters("Id",
					["68531ff8-5298-4a27-ad9e-0c14983682f2",
						//"eaa9cfd6-0be9-427a-891e-866a87e61099",
						"f54dca53-a264-4367-9163-04e4c11d4ce5",
						"c86ca0e8-0175-4745-ad60-6c48da1b5cfe",
						"87042790-2ce3-47fe-bd55-830767c794ca",
						//"520a09eb-471f-4cc7-837c-57a3af26fcd7",
						//"490e0f51-de40-40e2-ae72-422da3e2abe7"
					]);
				idFilter.comparisonType = Terrasoft.ComparisonType.EQUAL;

				filterGroup.add(idFilter);

				return filterGroup;
			},
			getManagerFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.add(Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "Type", FDLCConstants.ContactType.Employee));
				return filterGroup;
			},

			// #region
			fillingCompletenesIndicator: function () {
				var completeness = 0;
				var self = this;
				let array = new Array(
					"Name", "Client", "ClientTpe",
					"ManagedFDL", "Currency", "Premium"
				);
				array.forEach(function (item) {
					if (self.checkNull(item)) ++completeness;
				});

				completeness /= array.length;
				completeness = Math.floor(completeness * 100);

				this.cssCompletenesChanger(completeness);
			},

			cssCompletenesChanger: function (completeness) {
				const indicator = document.getElementById("CompletenessValue-rect");
				const percent = document.getElementById('CompletenessValue-overlay')?.getElementsByClassName('caption')[0];
				if (!indicator || !percent) return;

				let color;
				if (completeness < 40) color = "#007175"
				else if (completeness < 80) color = "#15307F"
				else if (completeness <= 100) color = "#4B1E7B"
				if (!color) return;

				indicator.style.backgroundColor = color;
				indicator.style.width = completeness + '%';
				percent.style.color = color;
				percent.textContent = completeness + '%';
			},
			// #endregion

			checkNull: function (column) {
				return this.get(column) ? this.get(column) : null;
			},

			changeStatusInNotice: function () {
				const currentDate = this.getSysDefaultValue(Terrasoft.SystemValueType.CURRENT_DATE_TIME);
				const startDate = this.checkNull("StartDate");
				var notice = this.checkNull("NoticePeriod");
				var deadline = this.checkNull("MainTerm");
				if (!notice && !deadline && !startDate) return;

				var deadlineDate;

				if (deadline &&
					notice &&
					startDate &&
					deadline?.length > 0) {
					deadlineDate = new Date(
						startDate.getFullYear() + 1,
						deadline.split('.')[1] - 1,
						deadline.split('.')[0]
					)

					notice = parseInt(notice, 10);

					let days = this.calcDays(currentDate, deadlineDate);
					if (days <= notice + 45 && days > notice) {
						this.loadLookupDisplayValue("Status", FDLCConstants.ContractStatus.Notice);
					}
					else if (days <= notice && days >= 0) {
						this.loadLookupDisplayValue("Status", FDLCConstants.ContractStatus.Active);
					}
                }
			},

			// #region: validator's
			noticeValidator: function () {
				var invalidMessage = "";
				var notice = this.checkNull("NoticePeriod");
				switch (notice) {
					case null: invalidMessage = ''; break;
					case "30": invalidMessage = ''; break;
					case "90": invalidMessage = ''; break;
					case "180": invalidMessage = ''; break;
					default: invalidMessage = this.get("Resources.Strings.NoticeValidator"); break;
				}
				return { invalidMessage: invalidMessage };
			},

			deadlineValidator: function () {
				var invalidMessage = "";
				var deadline = this.checkNull("MainTerm");
				if (deadline == null) { }
				else if (!/^\d{2}\.\d{2}$/.test(deadline)) invalidMessage = this.get("Resources.Strings.DeadlineValidator");
				return { invalidMessage: invalidMessage };
			},
			// #endregion: validator's

			calcDays: function (startDate, endDate) {
				const oneDay = 1000 * 60 * 60 * 24;
				let diffInTime = endDate.getTime() - startDate.getTime();
				let diffInDays = Math.round(diffInTime / oneDay);
				return diffInDays;
			},

			formPaymentPeriodsButtonClick: function () {
				if (this.get("Periodicity") &&
					this.get("MainTerm") &&
					this.get("StartDate") &&
					this.get("Premium") > 0) {
					ServiceHelper.callService("PaymentPeriodsControlService", "ProcessContract", function (result) {
						Terrasoft.showInformation(`${result.ProcessContractResult}`);
					}, { contractId: this.get("Id") }, this);
				}
				else
					Terrasoft.showInformation("Please fill in necessary fields");
			},

			getIsFormPaymentPeriodsButtonVisible: function(){
				return this.get("CommissioningType")?.value == FDLCConstants.CommissioningType.COU &&
					this.get("StartDate") &&
					this.get("EndDate") &&
					this.get("Premium") > 0 &&
					this.get("Periodicity") &&
					this.get("MainTerm") &&
					!this.isAddMode();
			}
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "FormPaymentPeriodsModalPageButton",
				"values": {
					"itemType": 5,
					"style": "blue",
					"click": {
						"bindTo": "formPaymentPeriodsButtonClick"
					},
					"visible": {
						"bindTo": "getIsFormPaymentPeriodsButtonVisible"
					},
					"caption": {
						"bindTo": "Resources.Strings.FormPaymentPeriodsModalPageButtonCaption"
					},
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CompletenessValue",
				"values": {
					"generator": "ConfigurationRectProgressBarGenerator.generateProgressBar",
					"controlConfig": {
						"value": {
							"bindTo": "CompletenesValue"
						},
						"horizontal": true
					},
					"horizontal": "ConfigurationRectProgressBarGenerator.generateProgressBar",
					"tips": [],
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Client",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Client"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "LOOKUPf8f25364-c0d5-4917-966a-c1838b643b41",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ClientTpe",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": false,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Proposalb4f4c471-0b13-47ef-9122-536edf4bcd8f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Proposal"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "LOOKUP42285738-b33c-4aca-b0d7-0a6ad435a7ba",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "InsuranceCompanyLookup",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ManagedFDL",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ManagedFDL"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "LOOKUPde4fafee-f95d-4f46-b8ef-c4b7ed81364b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Currency",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "FLOAT9eada719-285c-4e8b-ab96-942886595850",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 10,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Premium",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "ClientProfile",
				"values": {
					"itemType": 4,
					"visible": {
						"bindTo": "ClientProfileVisible"
					}
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AccountProfile",
				"values": {
					"itemType": 4,
					"visible": {
						"bindTo": "AccountProfileVisible"
					}
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Sector",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Sector",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPb060c22e-f4d1-441e-9101-7c87db921457",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "StartDatec3835b41-f4ee-4521-a82e-e5cd868f4bb1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "StartDate",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ManagerEmployeed812175d-46ad-44c5-ab99-fee2887ef741",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "ManagerEmployee"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "EndDate3e69d9f2-f0da-4de4-bb9a-307cf768ace4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "EndDate",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "NetworkTexta4b5be31-3f13-4f78-8a40-c9ab75d15026",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "NetworkText"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "SignatureDate401bfd0c-fb87-41b1-9dcc-6124a717b449",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "SignatureDate",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "BrokerEmployee4f604a49-694b-40be-802f-190572d12b5d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "BrokerEmployee"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "BrokerageTarif5833630c-985c-47f1-a4d7-c7bd19c6aac2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "BrokerageTarif",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "ContributorContact4f0158df-bcc2-4621-86b1-3dcf1d77a912",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "ContributorContact"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4cc4cdddTabLabelTabCaption"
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
				"name": "Tab4cc4cdddTabLabelGroup99f70c5f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4cc4cdddTabLabelGroup99f70c5fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGridLayout0fe904c1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabelGroup99f70c5f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CommissioningType18b5fbfe-3a29-490e-a855-c1da26495722",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout0fe904c1"
					},
					"bindTo": "CommissioningType"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout0fe904c1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CommissionedPolicybe0264b1-6d80-4803-85b2-3c38dae45f86",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout0fe904c1"
					},
					"bindTo": "CommissionedPolicy"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout0fe904c1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AnnuallyTerminableb723923f-dc4c-4b73-8b29-666ece9d0719",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout0fe904c1"
					},
					"bindTo": "AnnuallyTerminable"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout0fe904c1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TacRen9b3440fd-5cdf-43ba-b9ef-5bf4be35b100",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout0fe904c1"
					},
					"bindTo": "TacRen"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout0fe904c1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGroup91cc809d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4cc4cdddTabLabelGroup91cc809dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGridLayout046f8ede",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabelGroup91cc809d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING3901f439-0c0d-4f58-b6ea-a42a81e7ca67",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout046f8ede"
					},
					"bindTo": "NoticePeriod",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout046f8ede",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "InitialDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout046f8ede"
					},
					"bindTo": "InitialDate",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout046f8ede",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Periodicity69e8a1b5-de19-4689-8d76-cb237802684e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout046f8ede"
					},
					"bindTo": "Periodicity"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout046f8ede",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGbcb33f36-a4b8-4bf2-b9e5-c065e79003df",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout046f8ede"
					},
					"bindTo": "MainTerm",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout046f8ede",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGroupc59700a1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4cc4cdddTabLabelGroupc59700a1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGridLayouta24e642f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabelGroupc59700a1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Notes750cf3e0-0c14-4e57-a045-3074b53bee7e",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta24e642f"
					},
					"bindTo": "Notes",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta24e642f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGroupff4b6012",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4cc4cdddTabLabelGroupff4b6012GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGridLayout6f15271a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabelGroupff4b6012",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANc6d6cc46-93d6-4340-887e-450da0f80905",
				"values": {
					"layout": {
						"colSpan": 9,
						"rowSpan": 1,
						"column": 15,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout6f15271a"
					},
					"bindTo": "ScanArchived",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout6f15271a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DATETIMEaf0d95cd-4e8f-4c8b-8912-1bee52642d19",
				"values": {
					"layout": {
						"colSpan": 15,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout6f15271a"
					},
					"bindTo": "ReceivedCompany",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout6f15271a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DATETIMEc5e073b6-bbf8-4c5b-b277-c066dea95bf8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout6f15271a"
					},
					"bindTo": "SentCompany",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout6f15271a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP7b8fd6bf-bc41-4677-8a10-135e3744e00c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayout6f15271a"
					},
					"bindTo": "OriginalTransport",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayout6f15271a",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGroup5fb243a2",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4cc4cdddTabLabelGroup5fb243a2GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4cc4cdddTabLabelGroup5fb243a2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING7da5ba8c-8b7a-4ff3-8f9c-53cb682e8c11",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "IDHard",
					"enabled": true
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CreatedBy4263f564-5f71-47c3-a2fc-b31a432cb91f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "CreatedBy"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CreatedOn447b0320-d1ac-416e-ba36-31d0e5b0c814",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "CreatedOn"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ModifiedBydd546a15-b6f1-4410-8199-159dc2683eaa",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "ModifiedBy"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ModifiedOn71d4cd2f-ba8b-4e1b-a2bb-cbcb2d9171fd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "ModifiedOn"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "OldID695305ec-ec05-421e-b9fb-63c7fc8fbd36",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "OldID"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "InternalRef58a02e57-e96b-4787-8664-7e260d5ee190",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab4cc4cdddTabLabelGridLayouta0d346fc"
					},
					"bindTo": "InternalRef"
				},
				"parentName": "Tab4cc4cdddTabLabelGridLayouta0d346fc",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail9c7c56e1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail9c4c702a",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4cc4cdddTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ExpectedRevenueTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ExpectedRevenueTabTabCaption"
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
				"name": "PaymentPeriodDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "ExpectedRevenueTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4b3245bfTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4b3245bfTabLabelTabCaption"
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
				"name": "MedicineInsuranceDetailHealthCollective",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab4b3245bfTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelTabCaption"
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
				"name": "Taba163323fTabLabelGroup1f9196ca",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelGroup1f9196caGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba163323fTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGridLayoutc26f195f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba163323fTabLabelGroup1f9196ca",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING034fbe88-933e-4f8e-b177-0e1949234ab4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayoutc26f195f"
					},
					"bindTo": "ObjectZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc26f195f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANae791bdc-4bc9-45b9-970e-bc2efc56722f",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Taba163323fTabLabelGridLayoutc26f195f"
					},
					"bindTo": "PrivatePersonZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc26f195f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEANd88c4a6c-5cd9-4aed-a7d4-b8da561c0b6e",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 1,
						"layoutName": "Taba163323fTabLabelGridLayoutc26f195f"
					},
					"bindTo": "VehicleZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc26f195f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN22d4c4c4-df3b-4710-bb9c-8e68cec38718",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 1,
						"layoutName": "Taba163323fTabLabelGridLayoutc26f195f"
					},
					"bindTo": "LegalEntityZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc26f195f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGroupf81bab8b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelGroupf81bab8bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba163323fTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGridLayoutc4ef924f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba163323fTabLabelGroupf81bab8b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN5a0b48a0-46e4-4cfa-b127-b44fbe3fe90e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayoutc4ef924f"
					},
					"bindTo": "CancellationFeesZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc4ef924f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN6a087b60-89aa-4b1c-af3f-898353f9e262",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayoutc4ef924f"
					},
					"bindTo": "BreakdownServiceZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc4ef924f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN41fbad97-4dcb-4568-b511-4f02c55240cf",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Taba163323fTabLabelGridLayoutc4ef924f"
					},
					"bindTo": "TraveCoverageZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc4ef924f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN975025b8-41bf-4021-a8e8-6b72207d6663",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Taba163323fTabLabelGridLayoutc4ef924f"
					},
					"bindTo": "ReplacemenTravelZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc4ef924f",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEANe114f4af-85fd-40b9-969d-0685b04f720b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Taba163323fTabLabelGridLayoutc4ef924f"
					},
					"bindTo": "HomeAssistanceZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayoutc4ef924f",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGroupc6ed601c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelGroupc6ed601cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba163323fTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGridLayoutee6a7610",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba163323fTabLabelGroupc6ed601c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGroup58a5a00a",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelGroup58a5a00aGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba163323fTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGridLayout7e0766b1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba163323fTabLabelGroup58a5a00a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN38da3b1c-92ff-4e9a-9db0-2e7c989f94b7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayout7e0766b1"
					},
					"bindTo": "FamilyZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayout7e0766b1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANd87dfc5b-b657-4d19-976e-b64043d5a090",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayout7e0766b1"
					},
					"bindTo": "IndividualZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayout7e0766b1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGroup3c3401f1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelGroup3c3401f1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba163323fTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGridLayout947be643",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba163323fTabLabelGroup3c3401f1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANa389e17b-019c-4ff6-ab51-be02a050dc66",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayout947be643"
					},
					"bindTo": "CirculationRT",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayout947be643",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGroup242fb280",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Taba163323fTabLabelGroup242fb280GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Taba163323fTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Taba163323fTabLabelGridLayout3b2239e1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Taba163323fTabLabelGroup242fb280",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING732b6d33-8b77-40b9-9785-c3de29172977",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayout3b2239e1"
					},
					"bindTo": "GKInoActivityInsuredZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayout3b2239e1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN89918958-cdde-4b7c-aecf-cf5ceabb0200",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Taba163323fTabLabelGridLayout3b2239e1"
					},
					"bindTo": "ChoixContratsZX",
					"enabled": true
				},
				"parentName": "Taba163323fTabLabelGridLayout3b2239e1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab465314e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab465314e9TabLabelTabCaption"
					},
					"items": [],
					"order": 4
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LifeInsuranceDetailLifeInsuranceCapital",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab465314e9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab7db23ec4TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab7db23ec4TabLabelTabCaption"
					},
					"items": [],
					"order": 5
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LifeInsuranceDetailLifeInsurancePension",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7db23ec4TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab18e72d23TabLabelTabCaption"
					},
					"items": [],
					"order": 6
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGroup56f8301c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab18e72d23TabLabelGroup56f8301cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab18e72d23TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGridLayoutec69a574",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab18e72d23TabLabelGroup56f8301c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER8b48baf7-d770-4a44-a42c-aed65e22004a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "IndexRR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN34503f02-222e-44eb-b4cb-0d06b8012ef9",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "IndexingRRv",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN583c691a-85ae-4e3d-a60e-c8791d0c0239",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 3,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "HydrantRR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN1c22a126-0136-4d36-b997-7a15f5564ac5",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 3,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "MassiveConstructionRR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRING32660bd8-e6ef-4c45-8704-8db353f75de8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "ValeurRR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "STRING18c37aa4-2759-44ed-86dc-9e7fd4c2ec9a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "RoofTypeRR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "BOOLEAN7b1a000c-0d49-42d7-aacb-1e8d63c0ce73",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tab18e72d23TabLabelGridLayoutec69a574"
					},
					"bindTo": "FloorHeatingRR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutec69a574",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGroup658675c5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab18e72d23TabLabelGroup658675c5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab18e72d23TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGridLayout68eb1f8c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab18e72d23TabLabelGroup658675c5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER4d3967fc-225c-4e51-a5a6-4c16ff12f0e3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayout68eb1f8c"
					},
					"bindTo": "TotaValueFF",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayout68eb1f8c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGroupc2d1630e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab18e72d23TabLabelGroupc2d1630eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab18e72d23TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab18e72d23TabLabelGroupc2d1630e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPa9442c67-116f-44f2-8b3c-9c1506ee4a55",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayoute59ce5f9"
					},
					"bindTo": "RankRT",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP63040cdc-3242-40a2-83f3-7ca371809890",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayoute59ce5f9"
					},
					"bindTo": "RatesTypeRT",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERe5b83dd1-3cc0-4a5b-a665-41f74cb19ea8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab18e72d23TabLabelGridLayoute59ce5f9"
					},
					"bindTo": "CapitalMR",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER2625622e-4fdf-4609-a87d-bc798d54920e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab18e72d23TabLabelGridLayoute59ce5f9"
					},
					"bindTo": "ValueRT",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DATETIME3b72523f-ba43-477d-b044-55c8712ef90c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoute59ce5f9"
					},
					"bindTo": "DateStartRT",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DATETIME33fa55b4-5ade-406a-9a8b-3b7cd2c80958",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoute59ce5f9"
					},
					"bindTo": "DateEndRT",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoute59ce5f9",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGroup052e929f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab18e72d23TabLabelGroup052e929fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab18e72d23TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGridLayoutf18af231",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab18e72d23TabLabelGroup052e929f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP70753cf7-5e17-45f0-a896-95039ecb1cf3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayoutf18af231"
					},
					"bindTo": "RankRT2",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutf18af231",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP18730a4c-c3a9-4821-815e-d6c2e8ee925f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayoutf18af231"
					},
					"bindTo": "RatesTypeRT2",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutf18af231",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER9ea43d94-61fa-4eb4-83b2-a15ef5ba07a5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab18e72d23TabLabelGridLayoutf18af231"
					},
					"bindTo": "CapitalRT2",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutf18af231",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERf792c1da-acc3-452d-8490-beeda426ea08",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab18e72d23TabLabelGridLayoutf18af231"
					},
					"bindTo": "ValueRT3",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutf18af231",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DATETIME705cf62d-6c3f-4215-bc08-ae97c8703023",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoutf18af231"
					},
					"bindTo": "DatetStartRT2",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutf18af231",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DATETIME75185828-dde1-48be-9430-f5769416076a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoutf18af231"
					},
					"bindTo": "DatetEndRT3",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutf18af231",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGroup599df684",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab18e72d23TabLabelGroup599df684GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab18e72d23TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab18e72d23TabLabelGroup599df684",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP455a3222-52da-4716-824c-e76ab3512269",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayoutc6a33874"
					},
					"bindTo": "RankRT3",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP6465ee27-4f26-40e3-a3c1-5b72c75981e7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab18e72d23TabLabelGridLayoutc6a33874"
					},
					"bindTo": "RatesTypeRT3",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERc63029b9-6cb8-48fd-b823-89ae9313830e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab18e72d23TabLabelGridLayoutc6a33874"
					},
					"bindTo": "CapitalRT3",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER8e66dc52-022f-488b-bb04-79e2deaf86ef",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab18e72d23TabLabelGridLayoutc6a33874"
					},
					"bindTo": "ValueRT2",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DATETIMEb2385076-443c-4505-8ca6-046c8d0d9f2c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoutc6a33874"
					},
					"bindTo": "DateStartRT3",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DATETIME53915009-c8ee-4116-8ee4-372560013d19",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab18e72d23TabLabelGridLayoutc6a33874"
					},
					"bindTo": "DateEndRT3",
					"enabled": true
				},
				"parentName": "Tab18e72d23TabLabelGridLayoutc6a33874",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelTabCaption"
					},
					"items": [],
					"order": 7
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroupf89bc7a9",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroupf89bc7a9GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayout8ac87c7d",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroupf89bc7a9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGe4381f17-6830-4e90-b7d5-8ef8e158fc19",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout8ac87c7d"
					},
					"bindTo": "CompanyNameVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout8ac87c7d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING054515be-ba0d-4002-8ec1-6f94b5e59ff3",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayout8ac87c7d"
					},
					"bindTo": "BussinessNameVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout8ac87c7d",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroup8b49082f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroup8b49082fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayout2b783339",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroup8b49082f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANd12a339f-e3d0-40f6-adf1-5af1440735d2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout2b783339"
					},
					"bindTo": "MinLPPVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout2b783339",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroupbc4ac7eb",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroupbc4ac7ebGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayout4518823a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroupbc4ac7eb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING5f0d3f06-1652-4948-9c7c-5c68805dd617",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout4518823a"
					},
					"bindTo": "InsuredVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout4518823a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING5c4688f9-2a09-442d-ac02-538a7344e841",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout4518823a"
					},
					"bindTo": "MinimumVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout4518823a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRINGbac34e38-788c-46a8-9e9d-b57d13f73b10",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayout4518823a"
					},
					"bindTo": "CoordinationVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout4518823a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRINGf78c38ef-8e68-41f7-813a-af292f2a7440",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayout4518823a"
					},
					"bindTo": "MaximumVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout4518823a",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRINGe451ce39-09e4-47dd-9b97-b83e40dec5ce",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabced9f6faTabLabelGridLayout4518823a"
					},
					"bindTo": "NotesVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout4518823a",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroup57e81710",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroup57e81710GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayoutbb43ee5f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroup57e81710",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGafbbaafc-ddeb-43a9-a801-caf11b158911",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayoutbb43ee5f"
					},
					"bindTo": "DescManVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayoutbb43ee5f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGe296a6a8-b82e-43bb-9e94-af961937be23",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayoutbb43ee5f"
					},
					"bindTo": "DescWomanVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayoutbb43ee5f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroup9f0b7e3b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroup9f0b7e3bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayouteff9936a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroup9f0b7e3b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING15646c88-5c29-4592-aa3e-00a551b9337f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayouteff9936a"
					},
					"bindTo": "BaseVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayouteff9936a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERa22d7ab4-a61b-464f-9594-1c78e4392f0a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayouteff9936a"
					},
					"bindTo": "PremiumReleasingVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayouteff9936a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERe5f4de32-e61c-4ade-84c6-ac0250a9fbdc",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayouteff9936a"
					},
					"bindTo": "WaitingPeriodVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayouteff9936a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroupd68bd1e4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroupd68bd1e4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayoutffbabc03",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroupd68bd1e4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGf4161003-94cb-41f8-aa1f-b44041cc9ca2",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayoutffbabc03"
					},
					"bindTo": "BaseVV2",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayoutffbabc03",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING3cbe8c5d-e0f1-410f-83cb-a433b61fd896",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayoutffbabc03"
					},
					"bindTo": "NotesVVV",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayoutffbabc03",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroupe6813c38",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroupe6813c38GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayoutb4968610",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroupe6813c38",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING662590c5-0118-4325-a15d-90aa945b6e14",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayoutb4968610"
					},
					"bindTo": "BaseVV3",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayoutb4968610",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGf693fe98-58c4-4898-9fce-5b44e1a086ed",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayoutb4968610"
					},
					"bindTo": "NotesVV3",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayoutb4968610",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroup6c3b9520",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroup6c3b9520GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayout28c141bb",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroup6c3b9520",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING66ed7e76-9fe3-499d-96be-e15fbcadb164",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout28c141bb"
					},
					"bindTo": "DescriptionVV3",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabced9f6faTabLabelGridLayout28c141bb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGroupf99ffb70",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabced9f6faTabLabelGroupf99ffb70GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabced9f6faTabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tabced9f6faTabLabelGridLayout12ffb5a1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabced9f6faTabLabelGroupf99ffb70",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING5ee99f76-0652-4b15-a01d-79ad9c593009",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout12ffb5a1"
					},
					"bindTo": "InsuredVV3",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout12ffb5a1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING16ef299b-65a6-4382-9d64-1e2ec5428995",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabced9f6faTabLabelGridLayout12ffb5a1"
					},
					"bindTo": "MinimumVV3",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout12ffb5a1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRINGb3df6c43-b2e8-4bac-9ade-4c7fde6c8dcb",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayout12ffb5a1"
					},
					"bindTo": "CoordinationVV3",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout12ffb5a1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING95fe12b7-ac87-49ff-91a3-3553fb092e3b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabced9f6faTabLabelGridLayout12ffb5a1"
					},
					"bindTo": "MaximumVV3",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout12ffb5a1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRINGa4180058-27c2-427e-a2de-92aa1adbcb97",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabced9f6faTabLabelGridLayout12ffb5a1"
					},
					"bindTo": "NotesVV4",
					"enabled": true
				},
				"parentName": "Tabced9f6faTabLabelGridLayout12ffb5a1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab117a3858TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab117a3858TabLabelTabCaption"
					},
					"items": [],
					"order": 8
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "MedicineInsuranceDetailHealthIndividualFund",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab117a3858TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab818f8bb4TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab818f8bb4TabLabelTabCaption"
					},
					"items": [],
					"order": 9
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "InsuredEstateDetailPropsHousehold",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab818f8bb4TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0f4ce3TabLabelTabCaption"
					},
					"items": [],
					"order": 10
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGroup4612b6ed",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0f4ce3TabLabelGroup4612b6edGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGridLayoutea91aacd",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabelGroup4612b6ed",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGroup0c2c40e2",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0f4ce3TabLabelGroup0c2c40e2GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGridLayout598223fc",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabelGroup0c2c40e2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING440bb29f-4a5e-4966-8227-25f22e65d361",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayout598223fc"
					},
					"bindTo": "TypeActivityInsuredCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayout598223fc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGroupab4f7ec4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0f4ce3TabLabelGroupab4f7ec4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGridLayoutfc662841",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabelGroupab4f7ec4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPc3b1964c-62b4-4db4-a765-b56c50c81076",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfc662841"
					},
					"bindTo": "ReferenceCRB",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfc662841",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANceaa2542-d298-4179-806f-1bb47443576d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfc662841"
					},
					"bindTo": "ExcessCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfc662841",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERcedd8c2d-1a32-4572-a6a8-0f97d7f68fd1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfc662841"
					},
					"bindTo": "AmountCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfc662841",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER8fb191c4-52fd-4a9c-9ef9-cf50a29441a7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfc662841"
					},
					"bindTo": "PercentageCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfc662841",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGroup19fb1300",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0f4ce3TabLabelGroup19fb1300GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGridLayout154116b0",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabelGroup19fb1300",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPcad0fc80-a124-48a7-ac82-628de83edb24",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayout154116b0"
					},
					"bindTo": "ReferenceCRB2",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayout154116b0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN61d6b4da-f839-4c5e-b682-8c68f0e93c4f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayout154116b0"
					},
					"bindTo": "ExcessCRB2",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayout154116b0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER27a331f9-a381-4e69-80d6-ce29154782c9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayout154116b0"
					},
					"bindTo": "AmountCRB2",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayout154116b0",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER089f4315-d38d-4055-8041-64cbe686a6c1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayout154116b0"
					},
					"bindTo": "PercentageCRB2",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayout154116b0",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGroup9a65b2d5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0f4ce3TabLabelGroup9a65b2d5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab6c0f4ce3TabLabelGroup9a65b2d5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANcc31a11b-fd64-4884-a254-613720f76ae6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1"
					},
					"bindTo": "RentedPromisesCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN9082ba67-0c96-4cc1-a5ad-ef834ce57b5f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1"
					},
					"bindTo": "ObjectsWorkedEntrustedCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN09c5a8fd-54d5-4d12-aada-76da018893f8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1"
					},
					"bindTo": "PecuniaryLossCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN5ac1f1c3-6235-462e-91e5-95a72ef71317",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1"
					},
					"bindTo": "StructuresDamagesCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEAN28d923ce-a266-4a78-bff6-bf4a70fa6c97",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1"
					},
					"bindTo": "OthersCRB",
					"enabled": true
				},
				"parentName": "Tab6c0f4ce3TabLabelGridLayoutfd84d2f1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab6c0b50a5TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c0b50a5TabLabelTabCaption"
					},
					"items": [],
					"order": 11
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "MedicineInsuranceDetailHealthAccidentLoss",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6c0b50a5TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab65354d92TabLabelTabCaption"
					},
					"items": [],
					"order": 12
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGroupa3a11d76",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab65354d92TabLabelGroupa3a11d76GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab65354d92TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGridLayoute48cb766",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab65354d92TabLabelGroupa3a11d76",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGroup191b951c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab65354d92TabLabelGroup191b951cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab65354d92TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGridLayout31d1f41b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab65354d92TabLabelGroup191b951c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERdeeb2530-c1b0-4ac4-84ba-f0dbb663544b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout31d1f41b"
					},
					"bindTo": "InsuranceAmountCYR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout31d1f41b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER972d6b1f-40d5-401f-a6fe-3c4a24a61fb1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout31d1f41b"
					},
					"bindTo": "ExcessCYR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout31d1f41b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING6f656f8e-aebd-42c3-8bc9-ae30062fe995",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab65354d92TabLabelGridLayout31d1f41b"
					},
					"bindTo": "OptionsCYR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout31d1f41b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGroup175744ed",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab65354d92TabLabelGroup175744edGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab65354d92TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGridLayout6428ae09",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab65354d92TabLabelGroup175744ed",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER1ad4e57d-ec66-4dff-a545-f0f254d07630",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout6428ae09"
					},
					"bindTo": "InsuranceAmountCYBER",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout6428ae09",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER7891b4d4-ceeb-4da3-84f2-f9d0eb09da0d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout6428ae09"
					},
					"bindTo": "ExcessCYBER",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout6428ae09",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING86c0fd02-af89-4b6a-a180-7d297ab546d5",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab65354d92TabLabelGridLayout6428ae09"
					},
					"bindTo": "NotesCYBER",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab65354d92TabLabelGridLayout6428ae09",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGroup2402786a",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab65354d92TabLabelGroup2402786aGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab65354d92TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGridLayout08399d51",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab65354d92TabLabelGroup2402786a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERe2ff1f77-edde-4ac7-bbfb-beffe7dbfaac",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout08399d51"
					},
					"bindTo": "InsuranceAmountCYBR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout08399d51",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERb358c64b-39b4-4e03-a917-f280641e8f15",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout08399d51"
					},
					"bindTo": "ExcessCYBR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout08399d51",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING866eb6da-296b-408d-9915-d2353936069f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab65354d92TabLabelGridLayout08399d51"
					},
					"bindTo": "NotesCYBR",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab65354d92TabLabelGridLayout08399d51",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGroupc86436f6",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab65354d92TabLabelGroupc86436f6GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab65354d92TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab65354d92TabLabelGridLayout12c8cc6c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab65354d92TabLabelGroupc86436f6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER906e341f-add4-483d-8f55-b750288b5ae3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout12c8cc6c"
					},
					"bindTo": "InsuranceAmountCYYR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout12c8cc6c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERd2913084-7e13-419d-950d-563ec6a52321",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab65354d92TabLabelGridLayout12c8cc6c"
					},
					"bindTo": "DurationCBR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout12c8cc6c",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER0bf7275e-2a4a-45bd-a318-0651a2a763cd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab65354d92TabLabelGridLayout12c8cc6c"
					},
					"bindTo": "TimeLimitCYBR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout12c8cc6c",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER38ff9392-a650-420f-885b-99d46845c8e5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab65354d92TabLabelGridLayout12c8cc6c"
					},
					"bindTo": "ExcessCYYBR",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout12c8cc6c",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRINGb4a7b4e8-f523-43a0-a9c0-92b85216f67c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab65354d92TabLabelGridLayout12c8cc6c"
					},
					"bindTo": "NotesCYBRS",
					"enabled": true
				},
				"parentName": "Tab65354d92TabLabelGridLayout12c8cc6c",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab74f8d3caTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab74f8d3caTabLabelTabCaption"
					},
					"items": [],
					"order": 13
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Tab74f8d3caTabLabelGroup76a7d74f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab74f8d3caTabLabelGroup76a7d74fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab74f8d3caTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab74f8d3caTabLabelGridLayoute8919348",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab74f8d3caTabLabelGroup76a7d74f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING37588c03-9e06-460c-8d38-627354ad853d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab74f8d3caTabLabelGridLayoute8919348"
					},
					"bindTo": "MachineNameGT",
					"enabled": true
				},
				"parentName": "Tab74f8d3caTabLabelGridLayoute8919348",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING97709b56-4b58-4f57-bcdb-a2189e69652f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 2,
						"layoutName": "Tab74f8d3caTabLabelGridLayoute8919348"
					},
					"bindTo": "MachineDescriptionGT",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab74f8d3caTabLabelGridLayoute8919348",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab74f8d3caTabLabelGroup8816626c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab74f8d3caTabLabelGroup8816626cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab74f8d3caTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab74f8d3caTabLabelGridLayouta9c870d9",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab74f8d3caTabLabelGroup8816626c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERbdc4a4eb-3e7f-4a6b-abe6-e00d2819c8ea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab74f8d3caTabLabelGridLayouta9c870d9"
					},
					"bindTo": "GuaranteeAmountGT",
					"enabled": true
				},
				"parentName": "Tab74f8d3caTabLabelGridLayouta9c870d9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGedf42079-716a-494e-ad80-2dbdfcedaad0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab74f8d3caTabLabelGridLayouta9c870d9"
					},
					"bindTo": "NotesGT",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab74f8d3caTabLabelGridLayouta9c870d9",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabbe877540TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabbe877540TabLabelTabCaption"
					},
					"items": [],
					"order": 14
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "MedicineInsuranceDetailHealthDailyBenefits",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabbe877540TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab0684c89bTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0684c89bTabLabelTabCaption"
					},
					"items": [],
					"order": 15
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "Tab0684c89bTabLabelGroup9033781e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0684c89bTabLabelGroup9033781eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab0684c89bTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab0684c89bTabLabelGridLayout4a54fe7a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab0684c89bTabLabelGroup9033781e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGe02289fd-05b4-4987-9c33-dd46c3d39476",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab0684c89bTabLabelGridLayout4a54fe7a"
					},
					"bindTo": "MachineNameMM",
					"enabled": true
				},
				"parentName": "Tab0684c89bTabLabelGridLayout4a54fe7a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING97712668-90f4-49d6-b705-acc20fd867f3",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 2,
						"layoutName": "Tab0684c89bTabLabelGridLayout4a54fe7a"
					},
					"bindTo": "MachineDescriptionMM",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab0684c89bTabLabelGridLayout4a54fe7a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab0684c89bTabLabelGroupc3df1835",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0684c89bTabLabelGroupc3df1835GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab0684c89bTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab0684c89bTabLabelGridLayout09e31a92",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab0684c89bTabLabelGroupc3df1835",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERcaef085a-307a-42f9-962e-3538d2ba0f5f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab0684c89bTabLabelGridLayout09e31a92"
					},
					"bindTo": "AmountGlobInsurMM",
					"enabled": true
				},
				"parentName": "Tab0684c89bTabLabelGridLayout09e31a92",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING8cada158-aad6-402a-ba83-386318a9ccbb",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab0684c89bTabLabelGridLayout09e31a92"
					},
					"bindTo": "NotesMM",
					"enabled": true
				},
				"parentName": "Tab0684c89bTabLabelGridLayout09e31a92",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ContactCarDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0684c89bTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabb394d5baTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb394d5baTabLabelTabCaption"
					},
					"items": [],
					"order": 16
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "Tabb394d5baTabLabelGroup00bc24ef",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb394d5baTabLabelGroup00bc24efGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabb394d5baTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabb394d5baTabLabelGridLayouteec29ad6",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabb394d5baTabLabelGroup00bc24ef",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGa720bd90-2047-4776-a903-ee1b8108c55b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabb394d5baTabLabelGridLayouteec29ad6"
					},
					"bindTo": "ObjectNameFT",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabb394d5baTabLabelGridLayouteec29ad6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabb394d5baTabLabelGroup829b65e8",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb394d5baTabLabelGroup829b65e8GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabb394d5baTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabb394d5baTabLabelGridLayout96678663",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabb394d5baTabLabelGroup829b65e8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TerritorialValidityActual231b3f0b-f0ce-49b9-932d-cc7a6aecbbc4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabb394d5baTabLabelGridLayout96678663"
					},
					"bindTo": "TerritorialValidityActual",
					"enabled": true
				},
				"parentName": "Tabb394d5baTabLabelGridLayout96678663",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERcb62aa50-eab2-4002-a70e-5bd7b8a5712b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabb394d5baTabLabelGridLayout96678663"
					},
					"bindTo": "ValorInsuredFT",
					"enabled": true
				},
				"parentName": "Tabb394d5baTabLabelGridLayout96678663",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabbc8df417TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabbc8df417TabLabelTabCaption"
					},
					"items": [],
					"order": 17
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 17
			},
			{
				"operation": "insert",
				"name": "Tabbc8df417TabLabelGroup5847d401",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabbc8df417TabLabelGroup5847d401GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabbc8df417TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabbc8df417TabLabelGridLayoutb50687ef",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabbc8df417TabLabelGroup5847d401",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGcfbbfcaa-6061-4a83-ab53-6855f2c8980d",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabbc8df417TabLabelGridLayoutb50687ef"
					},
					"bindTo": "MachineNameED",
					"enabled": true
				},
				"parentName": "Tabbc8df417TabLabelGridLayoutb50687ef",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING4d11796f-5651-4dbd-a823-1958e3e7966a",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabbc8df417TabLabelGridLayoutb50687ef"
					},
					"bindTo": "MachineDescriptionED",
					"enabled": true
				},
				"parentName": "Tabbc8df417TabLabelGridLayoutb50687ef",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabbc8df417TabLabelGroupabc62e26",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabbc8df417TabLabelGroupabc62e26GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabbc8df417TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabbc8df417TabLabelGridLayoutffc79750",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabbc8df417TabLabelGroupabc62e26",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERb340f82e-37c0-4324-a30a-86822288e62f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabbc8df417TabLabelGridLayoutffc79750"
					},
					"bindTo": "GuaranteeAmountED",
					"enabled": true
				},
				"parentName": "Tabbc8df417TabLabelGridLayoutffc79750",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGdcb8ed00-80f0-45c6-a0cf-0403588035f5",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabbc8df417TabLabelGridLayoutffc79750"
					},
					"bindTo": "NotesED",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabbc8df417TabLabelGridLayoutffc79750",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabed22e0e9TabLabelTabCaption"
					},
					"items": [],
					"order": 18
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 18
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabelGroupd1bc85b2",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabed22e0e9TabLabelGroupd1bc85b2GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabed22e0e9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabelGridLayoutad95ee91",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabed22e0e9TabLabelGroupd1bc85b2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP744bc226-7670-4d5e-9806-239c44b05d99",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabed22e0e9TabLabelGridLayoutad95ee91"
					},
					"bindTo": "ContactNameM",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabed22e0e9TabLabelGridLayoutad95ee91",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabelGroup25239d34",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabed22e0e9TabLabelGroup25239d34GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabed22e0e9TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabelGridLayoute75a73b9",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabed22e0e9TabLabelGroup25239d34",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN69d7a611-71d3-4d00-b330-204e4148121d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabed22e0e9TabLabelGridLayoute75a73b9"
					},
					"bindTo": "MinLPPM",
					"enabled": true
				},
				"parentName": "Tabed22e0e9TabLabelGridLayoute75a73b9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabelGroup1fb26a88",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabed22e0e9TabLabelGroup1fb26a88GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabed22e0e9TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabed22e0e9TabLabelGridLayout1b8ac493",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabed22e0e9TabLabelGroup1fb26a88",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGc6a01ff8-82b6-43b6-b60b-4b4771f2c382",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabed22e0e9TabLabelGridLayout1b8ac493"
					},
					"bindTo": "InsuredM",
					"enabled": true
				},
				"parentName": "Tabed22e0e9TabLabelGridLayout1b8ac493",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGd35f1675-727c-4b63-87f9-864b6f86e22c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabed22e0e9TabLabelGridLayout1b8ac493"
					},
					"bindTo": "MinimumM",
					"enabled": true
				},
				"parentName": "Tabed22e0e9TabLabelGridLayout1b8ac493",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING74e309aa-d0d6-4181-8d8c-da6e7bd5446b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabed22e0e9TabLabelGridLayout1b8ac493"
					},
					"bindTo": "CoordinationM",
					"enabled": true
				},
				"parentName": "Tabed22e0e9TabLabelGridLayout1b8ac493",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "STRING2fbbb349-56aa-47c5-95d9-01b48afee22e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabed22e0e9TabLabelGridLayout1b8ac493"
					},
					"bindTo": "MaximumM",
					"enabled": true
				},
				"parentName": "Tabed22e0e9TabLabelGridLayout1b8ac493",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "STRINGe6ff0a70-0495-4198-beb9-527c8cec503b",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabed22e0e9TabLabelGridLayout1b8ac493"
					},
					"bindTo": "NotesM",
					"enabled": true
				},
				"parentName": "Tabed22e0e9TabLabelGridLayout1b8ac493",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabf5bfe625TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5bfe625TabLabelTabCaption"
					},
					"items": [],
					"order": 19
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 19
			},
			{
				"operation": "insert",
				"name": "Tabf5bfe625TabLabelGroupee373189",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5bfe625TabLabelGroupee373189GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf5bfe625TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabf5bfe625TabLabelGridLayoute9ae95d1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf5bfe625TabLabelGroupee373189",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING65b8d07d-ac94-4d11-b7e8-10c64be2851f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf5bfe625TabLabelGridLayoute9ae95d1"
					},
					"bindTo": "ObjectNameST",
					"enabled": true
				},
				"parentName": "Tabf5bfe625TabLabelGridLayoute9ae95d1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabf5bfe625TabLabelGroup0ec0a526",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf5bfe625TabLabelGroup0ec0a526GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf5bfe625TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabf5bfe625TabLabelGridLayout4347a5f2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf5bfe625TabLabelGroup0ec0a526",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TerritorialValidityActual6555433d-31ec-4202-8534-27c2dc5bf5ac",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf5bfe625TabLabelGridLayout4347a5f2"
					},
					"bindTo": "TerritorialValidityActual",
					"enabled": true
				},
				"parentName": "Tabf5bfe625TabLabelGridLayout4347a5f2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER18cec491-e8a6-4867-b35a-ac19fc1a7491",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabf5bfe625TabLabelGridLayout4347a5f2"
					},
					"bindTo": "ValorInsuredST",
					"enabled": true
				},
				"parentName": "Tabf5bfe625TabLabelGridLayout4347a5f2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab5eb54924TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5eb54924TabLabelTabCaption"
					},
					"items": [],
					"order": 20
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 20
			},
			{
				"operation": "insert",
				"name": "Tab5eb54924TabLabelGroupb9faa203",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5eb54924TabLabelGroupb9faa203GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab5eb54924TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab5eb54924TabLabelGridLayouta8f19744",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab5eb54924TabLabelGroupb9faa203",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGf3b5038e-86e2-45e0-9e22-bd3f89baa899",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab5eb54924TabLabelGridLayouta8f19744"
					},
					"bindTo": "CompanyNameTC",
					"enabled": true
				},
				"parentName": "Tab5eb54924TabLabelGridLayouta8f19744",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING36c7caef-d965-4fad-be94-e763a62692bd",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab5eb54924TabLabelGridLayouta8f19744"
					},
					"bindTo": "BussinessNameTC",
					"enabled": true
				},
				"parentName": "Tab5eb54924TabLabelGridLayouta8f19744",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab5eb54924TabLabelGroup02d7d553",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab5eb54924TabLabelGroup02d7d553GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab5eb54924TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab5eb54924TabLabelGridLayoutf50cb690",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab5eb54924TabLabelGroup02d7d553",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TerritorialValidityActuald9a3109f-7d66-419c-ba2c-f29b64f9d54e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab5eb54924TabLabelGridLayoutf50cb690"
					},
					"bindTo": "TerritorialValidityActual"
				},
				"parentName": "Tab5eb54924TabLabelGridLayoutf50cb690",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN92befeb6-da3e-4900-bc5b-f3a53a787492",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab5eb54924TabLabelGridLayoutf50cb690"
					},
					"bindTo": "TravelCancellationTC",
					"enabled": true
				},
				"parentName": "Tab5eb54924TabLabelGridLayoutf50cb690",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEANfab26c3c-60c1-4a0f-af69-5398b75936ed",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab5eb54924TabLabelGridLayoutf50cb690"
					},
					"bindTo": "LuggagesTC",
					"enabled": true
				},
				"parentName": "Tab5eb54924TabLabelGridLayoutf50cb690",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEANc7acd336-53f8-47eb-a641-7acd265685e5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab5eb54924TabLabelGridLayoutf50cb690"
					},
					"bindTo": "AssistancePersonsTC",
					"enabled": true
				},
				"parentName": "Tab5eb54924TabLabelGridLayoutf50cb690",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEANb1eabe85-962a-46bc-8daa-880a7b52d9b9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab5eb54924TabLabelGridLayoutf50cb690"
					},
					"bindTo": "CarAssistanceTC",
					"enabled": true
				},
				"parentName": "Tab5eb54924TabLabelGridLayoutf50cb690",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab79944c52TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab79944c52TabLabelTabCaption"
					},
					"items": [],
					"order": 21
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 21
			},
			{
				"operation": "insert",
				"name": "Tab79944c52TabLabelGroupf52ab78f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab79944c52TabLabelGroupf52ab78fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab79944c52TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab79944c52TabLabelGridLayoute68d0fd5",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab79944c52TabLabelGroupf52ab78f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPdb5c6f70-1b1c-4c39-8a59-fb07983598ae",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab79944c52TabLabelGridLayoute68d0fd5"
					},
					"bindTo": "ContactNameTIF",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab79944c52TabLabelGridLayoute68d0fd5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab79944c52TabLabelGroup4c6131f5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab79944c52TabLabelGroup4c6131f5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab79944c52TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab79944c52TabLabelGridLayout33e0baec",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab79944c52TabLabelGroup4c6131f5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TerritorialValidityActual45597f30-b8e5-477b-9c43-18c2c5a14757",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab79944c52TabLabelGridLayout33e0baec"
					},
					"bindTo": "TerritorialValidityActual"
				},
				"parentName": "Tab79944c52TabLabelGridLayout33e0baec",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN66600145-80c0-4180-9c9d-78acbc5a2703",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab79944c52TabLabelGridLayout33e0baec"
					},
					"bindTo": "TravelCancellationTIF",
					"enabled": true
				},
				"parentName": "Tab79944c52TabLabelGridLayout33e0baec",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN357c1ba1-772c-49dd-8dc8-e2ef071a2c57",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab79944c52TabLabelGridLayout33e0baec"
					},
					"bindTo": "LuggagesTIF",
					"enabled": true
				},
				"parentName": "Tab79944c52TabLabelGridLayout33e0baec",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN5dd73f21-ee5f-41b3-9688-be09732d9715",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab79944c52TabLabelGridLayout33e0baec"
					},
					"bindTo": "AssistancePersonsTIF",
					"enabled": true
				},
				"parentName": "Tab79944c52TabLabelGridLayout33e0baec",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEANa29d0b81-bf16-4757-a9fb-62cb00d4ed03",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab79944c52TabLabelGridLayout33e0baec"
					},
					"bindTo": "CarAssistanceTIF",
					"enabled": true
				},
				"parentName": "Tab79944c52TabLabelGridLayout33e0baec",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc63aefecTabLabelTabCaption"
					},
					"items": [],
					"order": 22
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 22
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabelGroup5c2d7d05",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc63aefecTabLabelGroup5c2d7d05GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc63aefecTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabelGridLayout152f8c89",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc63aefecTabLabelGroup5c2d7d05",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING97488325-b63a-4ec9-bc1d-a8f9ad37cdc4",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc63aefecTabLabelGridLayout152f8c89"
					},
					"bindTo": "ObjectNameVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout152f8c89",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabelGroup577d002b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc63aefecTabLabelGroup577d002bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc63aefecTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabelGridLayoutf530b83f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc63aefecTabLabelGroup577d002b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERae2b1e5f-2e95-4e2e-baca-e2636382bc3c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc63aefecTabLabelGridLayoutf530b83f"
					},
					"bindTo": "GKInsuranceAmountVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayoutf530b83f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERf90c9866-7fb9-4d5a-83ee-e27d283e56c6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc63aefecTabLabelGridLayoutf530b83f"
					},
					"bindTo": "ExcessVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayoutf530b83f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabelGroup7f1f36d3",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabc63aefecTabLabelGroup7f1f36d3GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabc63aefecTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabc63aefecTabLabelGroup7f1f36d3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN3e0a8435-fa8b-484f-9eb6-87e7a35f7916",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabc63aefecTabLabelGridLayout7a190ad8"
					},
					"bindTo": "JewelryVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANc8b23595-b3ab-4fc4-87a6-68f66ab9e63e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabc63aefecTabLabelGridLayout7a190ad8"
					},
					"bindTo": "FurVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN5375f103-2a35-49e8-887c-6572b7a11977",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabc63aefecTabLabelGridLayout7a190ad8"
					},
					"bindTo": "WorkArtVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEANf9b88d57-5e8c-4c68-9468-59a20b9c9300",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabc63aefecTabLabelGridLayout7a190ad8"
					},
					"bindTo": "MusicalInstrumentsVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER0247b4ce-95f3-4bbf-a69b-264d434cf4b5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabc63aefecTabLabelGridLayout7a190ad8"
					},
					"bindTo": "SumVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BOOLEAN6c084b76-4afc-4f42-bd68-7c64ab061935",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabc63aefecTabLabelGridLayout7a190ad8"
					},
					"bindTo": "LimitationClaimVOB",
					"enabled": true
				},
				"parentName": "Tabc63aefecTabLabelGridLayout7a190ad8",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab45e2a9dbTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab45e2a9dbTabLabelTabCaption"
					},
					"items": [],
					"order": 23
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 23
			},
			{
				"operation": "insert",
				"name": "Tab45e2a9dbTabLabelGroup9b153a61",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab45e2a9dbTabLabelGroup9b153a61GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab45e2a9dbTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab45e2a9dbTabLabelGridLayoutaba09d9f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab45e2a9dbTabLabelGroup9b153a61",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP89d5963c-612c-4296-a398-c478538ca869",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab45e2a9dbTabLabelGridLayoutaba09d9f"
					},
					"bindTo": "ContactName2",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab45e2a9dbTabLabelGridLayoutaba09d9f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab45e2a9dbTabLabelGroupbd4933c6",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab45e2a9dbTabLabelGroupbd4933c6GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab45e2a9dbTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab45e2a9dbTabLabelGridLayoutc03d6351",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab45e2a9dbTabLabelGroupbd4933c6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP4fa30e2d-d13b-4fb9-a982-6e1637139377",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab45e2a9dbTabLabelGridLayoutc03d6351"
					},
					"bindTo": "Reference",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab45e2a9dbTabLabelGridLayoutc03d6351",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER793847ab-ac1b-47d6-a936-dbfc776f6747",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab45e2a9dbTabLabelGridLayoutc03d6351"
					},
					"bindTo": "PercentageCRD",
					"enabled": true
				},
				"parentName": "Tab45e2a9dbTabLabelGridLayoutc03d6351",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEANc38eb626-3378-40a1-8c6a-0f93df67f0b5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab45e2a9dbTabLabelGridLayoutc03d6351"
					},
					"bindTo": "ExcessCRD",
					"enabled": true
				},
				"parentName": "Tab45e2a9dbTabLabelGridLayoutc03d6351",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERbb52ca1e-a667-4853-90db-0423b0512c5e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab45e2a9dbTabLabelGridLayoutc03d6351"
					},
					"bindTo": "IAmountCRD",
					"enabled": true
				},
				"parentName": "Tab45e2a9dbTabLabelGridLayoutc03d6351",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab2b51d505TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2b51d505TabLabelTabCaption"
					},
					"items": [],
					"order": 24
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 24
			},
			{
				"operation": "insert",
				"name": "Tab2b51d505TabLabelGroup39a602a0",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2b51d505TabLabelGroup39a602a0GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2b51d505TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab2b51d505TabLabelGridLayout3cf24c92",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2b51d505TabLabelGroup39a602a0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Cantone",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab2b51d505TabLabelGridLayout3cf24c92"
					},
					"bindTo": "Cantone",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab2b51d505TabLabelGridLayout3cf24c92",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANbaee0ed6-db8d-4871-9126-56ad874a3a8f",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab2b51d505TabLabelGridLayout3cf24c92"
					},
					"bindTo": "Indexing22",
					"enabled": true
				},
				"parentName": "Tab2b51d505TabLabelGridLayout3cf24c92",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN581e38fb-5b01-4f81-8655-acfe893e9a34",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 2,
						"layoutName": "Tab2b51d505TabLabelGridLayout3cf24c92"
					},
					"bindTo": "Hydrant99",
					"enabled": true
				},
				"parentName": "Tab2b51d505TabLabelGridLayout3cf24c92",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER327f8a29-eb31-43c8-bff2-87cda153e0c3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2b51d505TabLabelGridLayout3cf24c92"
					},
					"bindTo": "Index7",
					"enabled": true
				},
				"parentName": "Tab2b51d505TabLabelGridLayout3cf24c92",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEAN7642b5a9-6d9a-43ab-b963-9e2e3cd1fc7a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab2b51d505TabLabelGridLayout3cf24c92"
					},
					"bindTo": "MassiveConstruction7",
					"enabled": true
				},
				"parentName": "Tab2b51d505TabLabelGridLayout3cf24c92",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab2b51d505TabLabelGroupc019184f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab2b51d505TabLabelGroupc019184fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab2b51d505TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab2b51d505TabLabelGridLayoutf37e7c4e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab2b51d505TabLabelGroupc019184f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER5f9447ca-2905-4519-a268-20179a9958e8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab2b51d505TabLabelGridLayoutf37e7c4e"
					},
					"bindTo": "GuaranteeAmount66",
					"enabled": true
				},
				"parentName": "Tab2b51d505TabLabelGridLayoutf37e7c4e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING8404600b-a04a-445a-af30-974c16e38df0",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab2b51d505TabLabelGridLayoutf37e7c4e"
					},
					"bindTo": "Notes2",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab2b51d505TabLabelGridLayoutf37e7c4e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelTabCaption"
					},
					"items": [],
					"order": 25
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 25
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGroup8678cee1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelGroup8678cee1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab68d264a9TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGridLayoutb1afdffd",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab68d264a9TabLabelGroup8678cee1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING5e5c242c-c90a-4ae5-a3a2-a492ece7451a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayoutb1afdffd"
					},
					"bindTo": "CompanyName11",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayoutb1afdffd",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGaf096d60-c9ee-498a-8836-43515c06d8d9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayoutb1afdffd"
					},
					"bindTo": "BusinessNamead",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayoutb1afdffd",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING2f76f51f-9619-48ae-b767-6e62cee50f73",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayoutb1afdffd"
					},
					"bindTo": "LAASUVA",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayoutb1afdffd",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGroup2b443e95",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelGroup2b443e95GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab68d264a9TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab68d264a9TabLabelGroup2b443e95",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER48f0905e-6153-43d5-bd49-efe188702a47",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayout94d62fbc"
					},
					"bindTo": "AVSMenad",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERde660d12-efe4-4063-9db6-f934ae774ed5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayout94d62fbc"
					},
					"bindTo": "AVSWomend",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERc4bea8e7-c275-4195-b7f6-7256c52116bd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayout94d62fbc"
					},
					"bindTo": "LAAMenda",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERa6f9fc38-6a6f-4cd4-a59e-1213a89e6045",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayout94d62fbc"
					},
					"bindTo": "LAAWomenda",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER763e7bb9-fce2-4eea-877a-8aa920412a76",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab68d264a9TabLabelGridLayout94d62fbc"
					},
					"bindTo": "MaxSalaryHommesd",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGERb64aa410-df66-4117-ab9d-92d82cde6ee9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab68d264a9TabLabelGridLayout94d62fbc"
					},
					"bindTo": "MaxFemmesad",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout94d62fbc",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGroupe41d969d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelGroupe41d969dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab68d264a9TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGridLayout59b90b58",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab68d264a9TabLabelGroupe41d969d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERaed3850b-6ad6-40c0-9399-11a33aae69c0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "Payrolld",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER3cbf1665-ad1a-4c7e-a105-2c622265d5ca",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "BenefitDuration",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER35830c4b-8285-4e1d-817b-fa7aea26cd12",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "PremiumMan2",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER324db402-af26-474b-a79a-759346bfcb06",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "Percent",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER207d96ed-006a-4541-bdc2-2299744c11e1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "WaitingPeriodd",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER36373263-8e30-44fc-b2fc-f92bfea260c7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "MaximumSalaryd",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "STRINGa36bb35d-9656-46b4-84ba-7b5176845a59",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 4,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "NotesD",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "LOOKUP185a83d0-3adb-458e-8229-9b906ba6ae76",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "FormerInsurerda",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "BOOLEANb28cdd44-2243-4024-a587-ad1ebd9c4437",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 7,
						"layoutName": "Tab68d264a9TabLabelGridLayout59b90b58"
					},
					"bindTo": "NewBussinessda",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout59b90b58",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGroupb7e6e118",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelGroupb7e6e118GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab68d264a9TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGridLayouta888d016",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab68d264a9TabLabelGroupb7e6e118",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERc731e2d4-6984-4fb8-b4d7-b0881d94012c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "DailyAlowance2",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER64ea95d8-e807-403e-947c-5ebcd66884f9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "LAASalarMax2",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERb1bed07b-60dc-4635-a764-33c7bfd5d2dc",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "SinceTheD",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER4d0158ee-8b05-4ad1-8500-c92ff3462e2a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "FirstCcoverage",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER00ac45c0-bcef-431e-9c0d-4d03adae3486",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "DisabilityCapitalw",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER30c9c3b4-e968-4c46-8fd3-b32659cd0629",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "DeathBenefitd",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LOOKUP1005923a-937b-4e37-8e8a-288b25d16898",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab68d264a9TabLabelGridLayouta888d016"
					},
					"bindTo": "MedicaFees2",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta888d016",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGroup06ad9a32",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelGroup06ad9a32GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab68d264a9TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGridLayouta555595c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab68d264a9TabLabelGroup06ad9a32",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERa88a26bd-42f2-47ab-8f9d-77c481d068b8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayouta555595c"
					},
					"bindTo": "DisabilityPensiond",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta555595c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER60c56276-464e-4b81-be4e-ab4cf0a3ff6d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayouta555595c"
					},
					"bindTo": "SurvivorsPensiond",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayouta555595c",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGroupac819521",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab68d264a9TabLabelGroupac819521GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab68d264a9TabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab68d264a9TabLabelGridLayout119f642e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab68d264a9TabLabelGroupac819521",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER5a2bc8f0-7673-4b40-b1cb-75515705dfe8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayout119f642e"
					},
					"bindTo": "ProfessionaAccidentD",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout119f642e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER65368f1c-adaf-44dc-a7b5-54e4bf843798",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab68d264a9TabLabelGridLayout119f642e"
					},
					"bindTo": "NonAccident",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout119f642e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN0679c196-b930-4354-a092-b1b37cc310d8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayout119f642e"
					},
					"bindTo": "NewBussiness",
					"enabled": true
				},
				"parentName": "Tab68d264a9TabLabelGridLayout119f642e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP282b7f0a-c318-459b-8629-b1451c395be5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab68d264a9TabLabelGridLayout119f642e"
					},
					"bindTo": "FormeInsurer",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab68d264a9TabLabelGridLayout119f642e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab8f62c714TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8f62c714TabLabelTabCaption"
					},
					"items": [],
					"order": 26
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 26
			},
			{
				"operation": "insert",
				"name": "ContractCarContractDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8f62c714TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CalculationCarContractDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8f62c714TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab8f62c714TabLabelGroup882510b7",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8f62c714TabLabelGroup882510b7GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab8f62c714TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab8f62c714TabLabelGridLayoutad97766d",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab8f62c714TabLabelGroup882510b7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabd3d46c5fTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd3d46c5fTabLabelTabCaption"
					},
					"items": [],
					"order": 27
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 27
			},
			{
				"operation": "insert",
				"name": "Tabd3d46c5fTabLabelGroupb43c9c73",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd3d46c5fTabLabelGroupb43c9c73GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabd3d46c5fTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabd3d46c5fTabLabelGridLayout1c027a00",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabd3d46c5fTabLabelGroupb43c9c73",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGe64db442-5487-4bd9-815c-60e8a7878766",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabd3d46c5fTabLabelGridLayout1c027a00"
					},
					"bindTo": "ObjectName2",
					"enabled": true
				},
				"parentName": "Tabd3d46c5fTabLabelGridLayout1c027a00",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING8ac816e2-d7e7-40aa-bd23-b84f43978c99",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "Tabd3d46c5fTabLabelGridLayout1c027a00"
					},
					"bindTo": "Description12",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "Tabd3d46c5fTabLabelGridLayout1c027a00",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab93c21c76TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab93c21c76TabLabelTabCaption"
					},
					"items": [],
					"order": 28
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 28
			},
			{
				"operation": "insert",
				"name": "Tab93c21c76TabLabelGroup7ddbd801",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab93c21c76TabLabelGroup7ddbd801GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab93c21c76TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab93c21c76TabLabelGridLayout325fa1b2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab93c21c76TabLabelGroup7ddbd801",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPbb8ee37b-a176-4d51-9d57-db46dd658434",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab93c21c76TabLabelGridLayout325fa1b2"
					},
					"bindTo": "NameContactProfCR",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab93c21c76TabLabelGridLayout325fa1b2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab93c21c76TabLabelGroup101eee22",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab93c21c76TabLabelGroup101eee22GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab93c21c76TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab93c21c76TabLabelGroup101eee22",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRINGf8334527-de9c-47b5-b0d4-60470be40e3e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "TypeInsured",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN8d029ad1-dd1c-4410-a3ec-2a27cfb504e1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "PersonalDmages",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER1ba68bd7-6cb0-459b-8190-c09c30bb2564",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "ExcessPers",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEANbdc1eea1-846d-4fc2-a92b-2cf4c1a2f2c1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "MateriaDamagesEx",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERb77633c3-182c-453d-944b-8434d2bc9d01",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "ExcessCrmat",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BOOLEAN6687e7a4-066d-4d81-a8a8-d71463f9809f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "PecuniaryLss",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "INTEGER2a204d69-c782-4c9f-a981-f2fa6c75ba7a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "ExcessCRa",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "BOOLEANf2f335b7-1ae5-4b28-9caf-1640fdb42043",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "StructuresDamages12",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "INTEGER735af956-347f-4411-9fcb-cfa817bad293",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab93c21c76TabLabelGridLayoute1c0ce90"
					},
					"bindTo": "ExcessCr124",
					"enabled": true
				},
				"parentName": "Tab93c21c76TabLabelGridLayoute1c0ce90",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab9648c662TabLabelTabCaption"
					},
					"items": [],
					"order": 29
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 29
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabelGroupdf5cefeb",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab9648c662TabLabelGroupdf5cefebGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab9648c662TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabelGridLayoutc48c6f7c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab9648c662TabLabelGroupdf5cefeb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPd685018e-28fe-4ecd-8c30-ce44dfc82386",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab9648c662TabLabelGridLayoutc48c6f7c"
					},
					"bindTo": "NameContactCR",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab9648c662TabLabelGridLayoutc48c6f7c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabelGroupea326795",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab9648c662TabLabelGroupea326795GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab9648c662TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabelGridLayout4a8d03b4",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab9648c662TabLabelGroupea326795",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP36f0778c-cad3-4ad3-a154-01d6f124c5c4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab9648c662TabLabelGridLayout4a8d03b4"
					},
					"bindTo": "Type12",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab9648c662TabLabelGridLayout4a8d03b4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabelGroupf207c547",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab9648c662TabLabelGroupf207c547GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab9648c662TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab9648c662TabLabelGridLayout61889370",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab9648c662TabLabelGroupf207c547",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN34fe62ea-9d2c-4a46-8001-f45fb5e3d6ba",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab9648c662TabLabelGridLayout61889370"
					},
					"bindTo": "Hunt3",
					"enabled": true
				},
				"parentName": "Tab9648c662TabLabelGridLayout61889370",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN4ab8ed17-7e77-493b-b80e-6335a24bb030",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab9648c662TabLabelGridLayout61889370"
					},
					"bindTo": "Horses22",
					"enabled": true
				},
				"parentName": "Tab9648c662TabLabelGridLayout61889370",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN07cbc134-0d53-4691-8b53-f1b86c0af360",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab9648c662TabLabelGridLayout61889370"
					},
					"bindTo": "ThirdVehicle21",
					"enabled": true
				},
				"parentName": "Tab9648c662TabLabelGridLayout61889370",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEANfba0b1bc-d963-4c7e-9f18-22ac071ab42e",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab9648c662TabLabelGridLayout61889370"
					},
					"bindTo": "Others21",
					"enabled": true
				},
				"parentName": "Tab9648c662TabLabelGridLayout61889370",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab70c01d81TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab70c01d81TabLabelTabCaption"
					},
					"items": [],
					"order": 30
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 30
			},
			{
				"operation": "insert",
				"name": "Tab70c01d81TabLabelGroupcf8d534c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab70c01d81TabLabelGroupcf8d534cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab70c01d81TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab70c01d81TabLabelGridLayout7f4e2562",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab70c01d81TabLabelGroupcf8d534c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab70c01d81TabLabelGroup698ab6a5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab70c01d81TabLabelGroup698ab6a5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab70c01d81TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab70c01d81TabLabelGridLayoutcd6e9115",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab70c01d81TabLabelGroup698ab6a5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab0616ecd8TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab0616ecd8TabLabelTabCaption"
					},
					"items": [],
					"order": 31
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 31
			},
			{
				"operation": "insert",
				"name": "InsuredEstateDetailCRBuildings",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab0616ecd8TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20056193TabLabelTabCaption"
					},
					"items": [],
					"order": 32
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 32
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGroupc7e92809",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20056193TabLabelGroupc7e92809GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab20056193TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGridLayoutb1102adf",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab20056193TabLabelGroupc7e92809",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGroupa37304f1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20056193TabLabelGroupa37304f1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab20056193TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGridLayout0746aa1b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab20056193TabLabelGroupa37304f1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERbc422e55-55ca-469b-b84b-8397150c363a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab20056193TabLabelGridLayout0746aa1b"
					},
					"bindTo": "InsuranceAmount15",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayout0746aa1b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER0767f51a-0dfc-4f9e-a754-1dbb97eea733",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab20056193TabLabelGridLayout0746aa1b"
					},
					"bindTo": "Excess532",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayout0746aa1b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGroupd00374b4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20056193TabLabelGroupd00374b4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab20056193TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGridLayouteb0045a7",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab20056193TabLabelGroupd00374b4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERc3d8aa47-ebd9-48b5-af1c-80f260a2505b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab20056193TabLabelGridLayouteb0045a7"
					},
					"bindTo": "InsuranceAmountSup",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayouteb0045a7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER41033bf2-fd11-45c7-9202-91442961de05",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab20056193TabLabelGridLayouteb0045a7"
					},
					"bindTo": "ExcessSup",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayouteb0045a7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEANbc54b236-6d53-4658-ab64-42dee5b1cdfa",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab20056193TabLabelGridLayouteb0045a7"
					},
					"bindTo": "Fire21",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayouteb0045a7",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGroupfedabadb",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab20056193TabLabelGroupfedabadbGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab20056193TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab20056193TabLabelGridLayoutfac89b06",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab20056193TabLabelGroupfedabadb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER978e5071-59dc-455a-8b11-24518b0e4e63",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab20056193TabLabelGridLayoutfac89b06"
					},
					"bindTo": "InsuranceAmountCR",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayoutfac89b06",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER01302fe7-fd19-43db-89fe-f7a8057cb6b8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab20056193TabLabelGridLayoutfac89b06"
					},
					"bindTo": "ExcessCR",
					"enabled": true
				},
				"parentName": "Tab20056193TabLabelGridLayoutfac89b06",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabba9c2cf4TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabba9c2cf4TabLabelTabCaption"
					},
					"items": [],
					"order": 33
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 33
			},
			{
				"operation": "insert",
				"name": "Tabba9c2cf4TabLabelGroupae80b059",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabba9c2cf4TabLabelGroupae80b059GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabba9c2cf4TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabba9c2cf4TabLabelGridLayoutd143b6c2",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabba9c2cf4TabLabelGroupae80b059",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabba9c2cf4TabLabelGroup619c9f0f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabba9c2cf4TabLabelGroup619c9f0fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabba9c2cf4TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabba9c2cf4TabLabelGridLayout950e8f42",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabba9c2cf4TabLabelGroup619c9f0f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERa346a231-4862-4224-ae5d-96422d9ee473",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabba9c2cf4TabLabelGridLayout950e8f42"
					},
					"bindTo": "GuaranteeAmount",
					"enabled": true
				},
				"parentName": "Tabba9c2cf4TabLabelGridLayout950e8f42",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER6601ce43-26c1-49fe-a6c6-f2ccb54cde9a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabba9c2cf4TabLabelGridLayout950e8f42"
					},
					"bindTo": "GuaranteeDuration",
					"enabled": true
				},
				"parentName": "Tabba9c2cf4TabLabelGridLayout950e8f42",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP787bd61e-9f70-41ec-95e8-e58392dd2241",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabba9c2cf4TabLabelGridLayout950e8f42"
					},
					"bindTo": "GuaranteeType",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabba9c2cf4TabLabelGridLayout950e8f42",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelTabCaption"
					},
					"items": [],
					"order": 34
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 34
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroup014cb04f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroup014cb04fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroup014cb04f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER72b8330b-01e8-447c-b1e5-739e84beaf6c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8"
					},
					"bindTo": "Index5",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANdc84375e-a7a6-40db-b416-e51196ad9126",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8"
					},
					"bindTo": "MassiveConstruction4",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN76a58ecc-b0d3-457a-80f2-bed8ae6750c0",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 3,
						"layoutName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8"
					},
					"bindTo": "Indexing4",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEANec1c3f4d-8023-4427-bf06-b04efaf204a5",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 3,
						"layoutName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8"
					},
					"bindTo": "Hydrant3",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayoutc6ac33a8",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroupe1b46b0b",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroupe1b46b0bGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroupe1b46b0b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER69f60d51-1008-4e6b-b45a-c90508315bae",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout2e89694c"
					},
					"bindTo": "TotalValue12",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER5b590c32-16c1-477e-9fdc-23cc6189f233",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout2e89694c"
					},
					"bindTo": "FirsRisk2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN8def0bfd-6503-47d2-bb9c-ed639e10b1ef",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout2e89694c"
					},
					"bindTo": "FurnitureOnly2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER9a63734e-1859-4f85-850c-ab9496c9d371",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout2e89694c"
					},
					"bindTo": "Excess22",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEAN743d1341-aed0-484b-bde2-71efa53f91a3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout2e89694c"
					},
					"bindTo": "FurnitureBuilding2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "BOOLEANce6d133b-3206-46ed-aea3-92e6c14f7404",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout2e89694c"
					},
					"bindTo": "SinkB2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout2e89694c",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroupbb48c3db",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroupbb48c3dbGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayoutcf01da71",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroupbb48c3db",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERe23cd9e7-540a-4ae8-bbdc-196408b1397c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayoutcf01da71"
					},
					"bindTo": "InsuranceAmountwat",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayoutcf01da71",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER94b08b7c-dc9a-4ab2-8a56-eae6c05755e9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayoutcf01da71"
					},
					"bindTo": "Excess31",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayoutcf01da71",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroupabd5dd1c",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroupabd5dd1cGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout1c85daaa",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroupabd5dd1c",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERf483dce6-6e89-4bf9-ae27-056c82ecd08d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout1c85daaa"
					},
					"bindTo": "InsuranceAmount31",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout1c85daaa",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER6abea75b-c342-4010-a93f-7e94b9ed5d38",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout1c85daaa"
					},
					"bindTo": "Excess32",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout1c85daaa",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERf5a2d3b4-9176-4649-99a6-235d0c9837c4",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout1c85daaa"
					},
					"bindTo": "NaturalDamagesExcess2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout1c85daaa",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER6ee28a06-b19d-40e0-b5ec-8949e4eae30f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout1c85daaa"
					},
					"bindTo": "Amount31",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout1c85daaa",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "BOOLEAN1bd6c6af-5825-4ffd-92cc-cf51830405b7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout1c85daaa"
					},
					"bindTo": "FrozenProducts2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout1c85daaa",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroupa63e0f9f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroupa63e0f9fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout68276927",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroupa63e0f9f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER3590861a-fd6e-41f7-9e5e-5cb664408ce0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout68276927"
					},
					"bindTo": "Duration2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout68276927",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER7da4810c-c87a-4251-8521-8d9b76194b17",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout68276927"
					},
					"bindTo": "GuaranteedSum",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout68276927",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroup61bfb6ef",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroup61bfb6efGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout7ccfbcac",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroup61bfb6ef",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN5907132f-29c3-442d-b619-0188cf21e81b",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout7ccfbcac"
					},
					"bindTo": "Fire2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout7ccfbcac",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN9d526a3a-f23a-4670-bf32-2dd8ad84ba1d",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 8,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout7ccfbcac"
					},
					"bindTo": "Water2",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout7ccfbcac",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEANbdc09e54-54fd-491b-b982-c61251817663",
				"values": {
					"layout": {
						"colSpan": 8,
						"rowSpan": 1,
						"column": 16,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout7ccfbcac"
					},
					"bindTo": "Theft1",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout7ccfbcac",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroup598f6f6f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroup598f6f6fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroup598f6f6f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPfccff565-aa73-44cd-b7e9-2b6f6537c210",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "Type22",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERd522c8ca-4675-4069-a1de-7c7acc0519d0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "InsuranceAmount41",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERedab5b8b-c839-438f-95b5-1f3637226942",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "TotalValue4",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER168f0993-217b-4011-a7ee-36a2789d28f5",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "FirstRisk22",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER64b909d9-5444-4537-b427-102f9836fc13",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "Amounnt5",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER5d340cd1-4b12-4437-baed-8cc9b974e7cf",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "Excess27",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "BOOLEAN43b9d7ae-6259-419f-ae60-946300860e1b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout3c986c97"
					},
					"bindTo": "OutHome1",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout3c986c97",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroup1542af68",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroup1542af68GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout07c311a8",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroup1542af68",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPc1a86b59-ca3f-4a52-83d7-9abff7881e35",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout07c311a8"
					},
					"bindTo": "Type112",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout07c311a8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER0973eb70-8feb-4e28-b801-b5f604ab3c89",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout07c311a8"
					},
					"bindTo": "InsuranceAmount411",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout07c311a8",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER74a0e79c-5a13-4248-aaf6-c982730f57cb",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout07c311a8"
					},
					"bindTo": "Excess51",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout07c311a8",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGroupdde3319a",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabfcfc33fdTabLabelGroupdde3319aGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tabfcfc33fdTabLabelGridLayout64ff05eb",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabfcfc33fdTabLabelGroupdde3319a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANa9d89ba1-99ac-4423-b4fa-8fe2580671a6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout64ff05eb"
					},
					"bindTo": "Hunt11",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout64ff05eb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEANae55ff37-b4f1-402c-88ea-240911bf97ad",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout64ff05eb"
					},
					"bindTo": "Horses21",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout64ff05eb",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEANf3b48214-36f3-47b5-817e-1659ef955729",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout64ff05eb"
					},
					"bindTo": "ThirdVehicle22",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout64ff05eb",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BOOLEAN4854d855-9e08-475e-9a75-7aab183e78d6",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabfcfc33fdTabLabelGridLayout64ff05eb"
					},
					"bindTo": "Others24",
					"enabled": true
				},
				"parentName": "Tabfcfc33fdTabLabelGridLayout64ff05eb",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabb7293349TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabb7293349TabLabelTabCaption"
					},
					"items": [],
					"order": 35
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 35
			},
			{
				"operation": "insert",
				"name": "InsuredEstateDetailCombiHousehold",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabb7293349TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab148305f2TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab148305f2TabLabelTabCaption"
					},
					"items": [],
					"order": 36
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 36
			},
			{
				"operation": "insert",
				"name": "InsuredEstateDetailBuildingEnsurance",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab148305f2TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabd96849fcTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd96849fcTabLabelTabCaption"
					},
					"items": [],
					"order": 37
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 37
			},
			{
				"operation": "insert",
				"name": "Tabd96849fcTabLabelGroupab871b2e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd96849fcTabLabelGroupab871b2eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabd96849fcTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabd96849fcTabLabelGridLayout6f41ba73",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabd96849fcTabLabelGroupab871b2e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING14cf403c-6cbd-47d2-bb3e-869e8c39f608",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabd96849fcTabLabelGridLayout6f41ba73"
					},
					"bindTo": "ObjectName",
					"enabled": true
				},
				"parentName": "Tabd96849fcTabLabelGridLayout6f41ba73",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tabd96849fcTabLabelGroup3338b10d",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabd96849fcTabLabelGroup3338b10dGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabd96849fcTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabd96849fcTabLabelGridLayout0089222b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabd96849fcTabLabelGroup3338b10d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "STRING04487a95-3c83-4aa2-90d2-b74af9ab0340",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabd96849fcTabLabelGridLayout0089222b"
					},
					"bindTo": "TerritorialValidityActual",
					"enabled": true
				},
				"parentName": "Tabd96849fcTabLabelGridLayout0089222b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERb18a7bca-9cc8-4a02-a27a-57c6035d910d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabd96849fcTabLabelGridLayout0089222b"
					},
					"bindTo": "ValorYnsured",
					"enabled": true
				},
				"parentName": "Tabd96849fcTabLabelGridLayout0089222b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fa1cc9bTabLabelTabCaption"
					},
					"items": [],
					"order": 38
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 38
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGroup83432155",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fa1cc9bTabLabelGroup83432155GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGridLayout78d93baa",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabelGroup83432155",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGroup28315727",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fa1cc9bTabLabelGroup28315727GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabelGroup28315727",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER36a17c69-58a8-4c4c-9d33-b09ab2aec827",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "DailyAllowance2",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN46b3dcfe-e73f-4cde-87ae-74334d8e0859",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "Misconduct",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERf638137f-d7ac-4e58-8603-745b3da1ac10",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "LAASalaryMax",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERa7453e62-578f-424b-ab07-ff03690300e3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "SinceDay",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER41f3fb03-58b2-48e0-8293-58d498d8ff1f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "DaysCoverag",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER4e09909c-c92d-4904-a237-b4f9b4f652fb",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "DisabilityCapital2",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "INTEGERaf1c0f6f-c306-4a03-8a23-39ff21771522",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "DeathBenefit3",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "LOOKUP05a654e3-4e86-4053-8628-35e641f8dbee",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoutcc304306"
					},
					"bindTo": "MedicalFees3",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoutcc304306",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGroup13667c78",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fa1cc9bTabLabelGroup13667c78GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGridLayout7e3e2b81",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabelGroup13667c78",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER21564a1b-6f1c-4160-8747-d78cfb0c2a18",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout7e3e2b81"
					},
					"bindTo": "DisabilityPension",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout7e3e2b81",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER509e2bb3-9152-4450-aa8b-80c9ccb506e2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout7e3e2b81"
					},
					"bindTo": "SurvivorsPension",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout7e3e2b81",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGroupdab6d4be",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fa1cc9bTabLabelGroupdab6d4beGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGridLayoute547e6ef",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabelGroupdab6d4be",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER1fc74317-d935-4192-8108-464bd22a2879",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoute547e6ef"
					},
					"bindTo": "ProfessionalAccident2",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoute547e6ef",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER234e7d2c-aef1-4941-9678-3dd48895a4e3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayoute547e6ef"
					},
					"bindTo": "NonProfessionalAccident2",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayoute547e6ef",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGroup9c4717a3",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab4fa1cc9bTabLabelGroup9c4717a3GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab4fa1cc9bTabLabelGroup9c4717a3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERba634dd9-9d0e-443b-b9c9-8ea5d8462b28",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "MaxSalaryPerson",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BOOLEAN9030b19d-02df-4a2e-bef1-ce3590d3d2fc",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "TheSeriousMisconduct",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGERf16ae3e7-ad6b-4b23-aed4-18a81a563d85",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "DailyAllowance4",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERb4cbd351-3828-4f55-b6f8-037b1f3fb71a",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "MaxSalaryLAA",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERa5da050b-a051-427d-b553-0c602c605a9b",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "SinceDay3",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER7b8e1d90-05fa-4611-8006-cba978265790",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "FirstCoverage",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "INTEGERb42e800d-1e87-4109-973a-9d792fd5c5e7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "DisabilityCapital4",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "INTEGER8820c438-362e-45f3-a9a9-8e8c1ace2f35",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab4fa1cc9bTabLabelGridLayout122a36dc"
					},
					"bindTo": "DeathBenefit4",
					"enabled": true
				},
				"parentName": "Tab4fa1cc9bTabLabelGridLayout122a36dc",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab52f4cb95TabLabelTabCaption"
					},
					"items": [],
					"order": 39
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 39
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabelGroup78cb4924",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab52f4cb95TabLabelGroup78cb4924GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab52f4cb95TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabelGridLayoutd0027894",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab52f4cb95TabLabelGroup78cb4924",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER44a0f042-e725-41af-a3b0-72cb175de7e2",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab52f4cb95TabLabelGridLayoutd0027894"
					},
					"bindTo": "ILAASUVA",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayoutd0027894",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabelGroup8a98b9ef",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab52f4cb95TabLabelGroup8a98b9efGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab52f4cb95TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabelGridLayout0096b709",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab52f4cb95TabLabelGroup8a98b9ef",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER6c5c5658-1667-4f7e-9206-a140e1224435",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab52f4cb95TabLabelGridLayout0096b709"
					},
					"bindTo": "AVSMen",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayout0096b709",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER085ff0d8-27da-4dd8-a090-071863746eb0",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab52f4cb95TabLabelGridLayout0096b709"
					},
					"bindTo": "AVSWomen",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayout0096b709",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "INTEGER986277f3-5a26-4e1c-b4aa-4ec22f061d8f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab52f4cb95TabLabelGridLayout0096b709"
					},
					"bindTo": "LAAMen",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayout0096b709",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGERceeff622-7e6a-483f-958f-1a7ac59b8875",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab52f4cb95TabLabelGridLayout0096b709"
					},
					"bindTo": "LAAWomen",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayout0096b709",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGER99bafbc1-f7d2-4768-94fa-7d34042722f3",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab52f4cb95TabLabelGridLayout0096b709"
					},
					"bindTo": "MaxSalaryHommes",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayout0096b709",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "INTEGER465fff85-66fe-48d3-a292-38c9bc3137c7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab52f4cb95TabLabelGridLayout0096b709"
					},
					"bindTo": "MaxSalaryFemmes",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayout0096b709",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabelGroup6fc97a1e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab52f4cb95TabLabelGroup6fc97a1eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab52f4cb95TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab52f4cb95TabLabelGridLayoutef82094b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab52f4cb95TabLabelGroup6fc97a1e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERffd32148-6f0f-4dc9-899a-59da026a5d86",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab52f4cb95TabLabelGridLayoutef82094b"
					},
					"bindTo": "ProfessionalAccident",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayoutef82094b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER1f1417a7-06b9-4ec2-9774-3be8f72353f8",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab52f4cb95TabLabelGridLayoutef82094b"
					},
					"bindTo": "NonProfessionalAccident",
					"enabled": true
				},
				"parentName": "Tab52f4cb95TabLabelGridLayoutef82094b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e045770TabLabelTabCaption"
					},
					"items": [],
					"order": 40
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 40
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabelGroup57d70eb6",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e045770TabLabelGroup57d70eb6GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3e045770TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabelGridLayout52eb47d5",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3e045770TabLabelGroup57d70eb6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUP848a347a-e0f9-486a-89d5-cdb0745950e9",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3e045770TabLabelGridLayout52eb47d5"
					},
					"bindTo": "NameContact",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tab3e045770TabLabelGridLayout52eb47d5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LOOKUPe75ea852-4ea2-4c01-9fec-3706f95e63e2",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3e045770TabLabelGridLayout52eb47d5"
					},
					"bindTo": "MedicalFees2",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab3e045770TabLabelGridLayout52eb47d5",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "STRING59b66e05-1410-41d4-b19c-c4469f6508d7",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3e045770TabLabelGridLayout52eb47d5"
					},
					"bindTo": "Benefits",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayout52eb47d5",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "INTEGER4cfde313-4ee3-43bd-a2b1-6a14af060e81",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab3e045770TabLabelGridLayout52eb47d5"
					},
					"bindTo": "DeathBenefit2",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayout52eb47d5",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "INTEGERbd871388-2da4-4f64-9bea-6b2d12bfdb52",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab3e045770TabLabelGridLayout52eb47d5"
					},
					"bindTo": "DisabilityCapital",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayout52eb47d5",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabelGroup62be2ab1",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e045770TabLabelGroup62be2ab1GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3e045770TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabelGridLayout7b8f7bdd",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3e045770TabLabelGroup62be2ab1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGERb1f1ff96-3322-4284-b158-8bd3f10da607",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3e045770TabLabelGridLayout7b8f7bdd"
					},
					"bindTo": "Amount",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayout7b8f7bdd",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER9e87e9e5-1bc7-473a-8f6a-d196bdd9b964",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3e045770TabLabelGridLayout7b8f7bdd"
					},
					"bindTo": "WaitingPeriod",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayout7b8f7bdd",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabelGroup6a410760",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3e045770TabLabelGroup6a410760GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3e045770TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab3e045770TabLabelGridLayoute90c23ac",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab3e045770TabLabelGroup6a410760",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER55de60bd-b818-4f6d-9fff-66816dfe4291",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab3e045770TabLabelGridLayoute90c23ac"
					},
					"bindTo": "Amount2",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayoute90c23ac",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "INTEGER7c747189-7bc7-4666-8975-202b98ceedfe",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab3e045770TabLabelGridLayoute90c23ac"
					},
					"bindTo": "WaitingPeriod2",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayoute90c23ac",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "BOOLEAN7c394939-5ae7-46b0-bf13-2b4dcbe9909f",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab3e045770TabLabelGridLayoute90c23ac"
					},
					"bindTo": "NewBusiness",
					"enabled": true
				},
				"parentName": "Tab3e045770TabLabelGridLayoute90c23ac",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "LOOKUP575dd3ff-f488-4cc5-b1cf-db0c73a8c9bd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab3e045770TabLabelGridLayoute90c23ac"
					},
					"bindTo": "FormerInsurer3",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "Tab3e045770TabLabelGridLayoute90c23ac",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabe38c7925TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe38c7925TabLabelTabCaption"
					},
					"items": [],
					"order": 41
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 41
			},
			{
				"operation": "insert",
				"name": "ContractCarContractDetail2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe38c7925TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CalculationCarContractDetail2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabe38c7925TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabe38c7925TabLabelGroup2324cb2e",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe38c7925TabLabelGroup2324cb2eGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabe38c7925TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabe38c7925TabLabelGridLayout0a3df408",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabe38c7925TabLabelGroup2324cb2e",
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
					"order": 42
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 42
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
					"order": 43
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
