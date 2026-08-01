define("ContactPageV2", ["ContactPageV2Resources", "FDLCConstants"], function (resources, FDLCConstants) {
	return {
		entitySchemaName: "Contact",
		messages: {
			"UpdateContactAddressDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateContactAnniversaryDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateContactPropertyDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"UpdateContactCommunicationDetail": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
            }
		},
		attributes: {
			"FamilyId": {
				"dataValueType": Terrasoft.DataValueType.GUID,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
            },
			"UserIsRole": {
				"dataValueType": this.Terrasoft.DataValueType.ENTITY,
				"type": this.Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": null
			},
			"ConfItemInContactDetailVisible": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"JobSaveSilence": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"value": false
			},
			"ResidentCountry": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"lookupListConfig": {
					"lookupPageName": "ResidentCountryLookupPageModule"
                }
			},
			// EMPLOYMENT_INFO
			"VirtualEmployerName": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Account"
			},
			"VirtualIndustry": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Industry"
			},
			"VirtualContractType": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "ContractType"
			},
			"VirtualDepartment": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Department"
			},
			"VirtualEmploymentStatusCurrent": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "EmploymentStatus"
			},
			"VirtualReasonChange": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "JobChangeReason"
			},
			"VirtualJobTitle": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Job"
			},
			"VirtualStartDate": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualEndDate": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualCurrent": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualPrimary": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualWorkingAbility": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualEmployerAddress": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualFullTitle": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualProfession": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualSpecialization": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualDescription": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			// END_EMPLOYMENT_INFO
			// CLIENT_CHECK
			"VirtualExecutive": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Employee"
			},
			"VirtualDate": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualInfo": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualPlan": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			// END CLIENT_CHECK
			// REAL_ESTATE_INFO
			"VirtualNameEstate": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualAddressEstate": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualEstateCategory": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "EstateCategory"
			},
			"VirtualEstateType": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "EstateType"
			},
			"VirtualLivingArea": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualTotalArea": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualFloor": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualNumberRooms": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualFloorBuilding": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualYearConstruction": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualCeilingHeight": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualNumberBathrooms": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualElevator": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualAirConditioner": {
				"dataValueType": Terrasoft.DataValueType.BOOLEAN,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualDescriptionEstate": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			// END REAL_ESTATE_INFO
			// CAR_INFO
			"VirtualBrand": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "CarBrand"
			},
			"VirtualCarBody": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "CarBody"
			},
			"VirtualDrivetrain": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Drivetrain"
			},
			"VirtualGearbox": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "Gearbox"
			},
			"VirtualUpholsteryType": {
				"dataValueType": Terrasoft.DataValueType.LOOKUP,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
				"referenceSchemaName": "UpholsteryType"
			},
			"VirtualModel": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualYearManufa": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualCapacity": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualMaxWeight": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualMileage": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualEngineNumber": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualVIN": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualColor": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualInteriorColor": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualSalesOrganization": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualServiceGarage": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualName": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualCarPlateNumber": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualCarMileage": {
				"dataValueType": Terrasoft.DataValueType.TEXT,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualDatePurchase": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualDateWarranty": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			"VirtualDateFirstRegister": {
				"dataValueType": Terrasoft.DataValueType.DATE,
				"type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
			},
			// END CAR_INFO
			"Type": {
				dependencies: [
					{
						columns: ["Type"],
						methodName: "typeChange"
					}
				]
			},
			"Age": {
				dependencies: [
					{
						columns: ["Age"],
						methodName: "ageCategoryChange"
					}
				]
			}
		},
		modules: /**SCHEMA_MODULES*/{
			"Indicator5a1cf744-c3df-4762-9dfc-d0942896798f": {
				"moduleId": "Indicator5a1cf744-c3df-4762-9dfc-d0942896798f",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator5a1cf744-c3df-4762-9dfc-d0942896798f",
							"recordId": "acf1dd72-0784-44f2-ac82-c779d2bab4e2",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore8a91af8-ef9a-4769-b5cf-4aaede5722f3": {
				"moduleId": "Indicatore8a91af8-ef9a-4769-b5cf-4aaede5722f3",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore8a91af8-ef9a-4769-b5cf-4aaede5722f3",
							"recordId": "acf1dd72-0784-44f2-ac82-c779d2bab4e2",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator512e2a27-d8a5-467e-be17-1dbb5f26ed40": {
				"moduleId": "Indicator512e2a27-d8a5-467e-be17-1dbb5f26ed40",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator512e2a27-d8a5-467e-be17-1dbb5f26ed40",
							"recordId": "acf1dd72-0784-44f2-ac82-c779d2bab4e2",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatore5251614-8ee7-422e-8e30-fbf914b0b0ab": {
				"moduleId": "Indicatore5251614-8ee7-422e-8e30-fbf914b0b0ab",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatore5251614-8ee7-422e-8e30-fbf914b0b0ab",
							"recordId": "acf1dd72-0784-44f2-ac82-c779d2bab4e2",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"JobExperienceDetail": {
				"schemaName": "JobExperienceDetail",
				"entitySchemaName": "JobExperienceContact",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactPropertyDetail": {
				"schemaName": "ContactPropertyDetail",
				"entitySchemaName": "ContactProperty",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ClientGiftsDetail": {
				"schemaName": "ClientGiftsDetail",
				"entitySchemaName": "ClientGifts",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ClientCheckDetail": {
				"schemaName": "ClientCheckDetail",
				"entitySchemaName": "ClientCheck",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"InsuredEstateDetail": {
				"schemaName": "InsuredEstateDetail",
				"entitySchemaName": "InsuredEstate",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"MedicalFileDetail": {
				"schemaName": "MedicalFileDetail",
				"entitySchemaName": "MedicalFile",
				"filter": {
					"detailColumn": "Medical",
					"masterColumn": "Id"
				}
			},
			"RealEstateFileDetail": {
				"schemaName": "RealEstateFileDetail",
				"entitySchemaName": "RealEstateFile",
				"filter": {
					"detailColumn": "RealEstate",
					"masterColumn": "Id"
				}
			},
			"LoansOverdraftsDetail": {
				"schemaName": "LoansOverdraftsDetail",
				"entitySchemaName": "LoansOverdrafts",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"LiabilitiesMortgagesDetail": {
				"schemaName": "LiabilitiesMortgagesDetail",
				"entitySchemaName": "LiabilitiesMortgages",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactCommunication": {
				"schemaName": "ContactCommunicationDetail",
				"entitySchemaName": "ContactCommunication",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"VisitHospitalDetail": {
				"schemaName": "VisitHospitalDetail",
				"entitySchemaName": "VisitHospital",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"InstantAccessSavingsDetail": {
				"schemaName": "InstantAccessSavingsDetail",
				"entitySchemaName": "InstantAccessSavings",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Id"
				}
			},
			"InvestmentsIncludingBondsDetail": {
				"schemaName": "InvestmentsIncludingBondsDetail",
				"entitySchemaName": "InvestmentsIncludingBonds",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactCarDetail": {
				"schemaName": "ContactCarDetail",
				"entitySchemaName": "ContactCar",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContractDetail": {
				"schemaName": "ContractDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Client",
					"masterColumn": "Client"
				}
			},
			"FamilyMemberDetail": {
				"schemaName": "FamilyMemberDetail",
				"entitySchemaName": "FamilyMember",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				},
				"filterMethod": "familyMembersFilter"
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "NewCustomer",
					"masterColumn": "Id"
				}
			},
			"MeetingsDetail": {
				"schemaName": "MeetingsDetail",
				"entitySchemaName": "Meetings",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"EmployeeInTeamDetail": {
				"schemaName": "EmployeeInTeamDetail",
				"entitySchemaName": "EmployeeInTeam",
				"filter": {
					"detailColumn": "Employee",
					"masterColumn": "Id"
				}
			},
			"TargetListDetail": {
				"schemaName": "TargetListDetail",
				"entitySchemaName": "AudienceContact",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"AnalyticDataDetail": {
				"schemaName": "AnalyticDataDetail",
				"entitySchemaName": "AnalyticData",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ResponseDetail": {
				"schemaName": "ResponseDetail",
				"entitySchemaName": "Response",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"PetsDetail": {
				"schemaName": "PetsDetail",
				"entitySchemaName": "Pets",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"AddressBookDetail": {
				"schemaName": "AddressBookDetail",
				"entitySchemaName": "AddressBook",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Id"
				}
			},
			"RecipientListDetail": {
				"schemaName": "RecipientListDetail",
				"entitySchemaName": "RecipientList",
				"filter": {
					"detailColumn": "CreatedBy",
					"masterColumn": "Id"
				}
			},
			"PostCommentaryDetail": {
				"schemaName": "PostCommentaryDetail",
				"entitySchemaName": "PostCommentary",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"GiftListDetail": {
				"schemaName": "GiftListDetail",
				"entitySchemaName": "GiftList",
				"filterMethod": "filterGiftListDetail"
			},
			"LeadsDetaild2173bd2": {
				"schemaName": "LeadsDetail",
				"entitySchemaName": "Leads",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ProductsDetail24590fd1": {
				"schemaName": "ProductsDetail",
				"entitySchemaName": "Products",
				"filter": {
					"detailColumn": "ToWhomContacts",
					"masterColumn": "Id"
				}
			},
			"ProposalDetail768b83ad": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail73e9fc36": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "NewCustomer",
					"masterColumn": "Id"
				}
			},
			"ClientGiftsDetail4c5da846": {
				"schemaName": "ClientGiftsDetail",
				"entitySchemaName": "ClientGifts",
				"filter": {
					"detailColumn": "ToWhomContacts",
					"masterColumn": "Id"
				}
			},
			"CallMemoDetail": {
				"schemaName": "CallMemoDetail",
				"entitySchemaName": "Activity",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				},
				"filterMethod": "callMemoFilter"
			},
			"SingleSMSMessagesDetaile1d6efa7": {
				"schemaName": "SingleSMSMessagesDetail",
				"entitySchemaName": "TinySingleBroadcast",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"VisitHospitalDetail7d64fb1d": {
				"schemaName": "VisitHospitalDetail",
				"entitySchemaName": "VisitHospital",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"MedicalFileDetail34abdd70": {
				"schemaName": "MedicalFileDetail",
				"entitySchemaName": "MedicalFile",
				"filter": {
					"detailColumn": "Medical",
					"masterColumn": "Id"
				}
			},
			"ContactPropertyDetail486ca8b2": {
				"schemaName": "ContactPropertyDetail",
				"entitySchemaName": "ContactProperty",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactPropertyDetail227fa845": {
				"schemaName": "ContactPropertyDetail",
				"entitySchemaName": "ContactProperty",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ClientGiftsDetailbb94bec3": {
				"schemaName": "ClientGiftsDetail",
				"entitySchemaName": "ClientGifts",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactAnniversaryDetailV2b7a3141e": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContactCommunicationDetaildb1c515e": {
				"schemaName": "ContactCommunicationDetail",
				"entitySchemaName": "ContactCommunication",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ProposalDetailcf2f3fa4": {
				"schemaName": "ProposalDetail",
				"entitySchemaName": "Proposal",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Id"
				}
			},
			"ContractsDetail53a78cce": {
				"schemaName": "ContractsDetail",
				"entitySchemaName": "Contract",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"TabContractsTabLabel": {
				"8670ff06-500f-488b-a558-777172599f65": {
					"uId": "8670ff06-500f-488b-a558-777172599f65",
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
								"attribute": "Type"
							},
							"rightExpression": {
								"type": 0,
								"value": "00783ef6-f36b-1410-a883-16d83cab0980",
								"dataValueType": 10
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			callMemoFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				filterGroup.add(
					"CallTypeFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"Type",
						FDLCConstants.ActivityType.Call)
				);

				filterGroup.add(
					"ContactFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"[ActivityParticipant:Activity].Participant",
						this.get("Id"))
				);

				return filterGroup;
			},

			filterGiftListDetail: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

				filterGroup.add(
					"ContactGiftListFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"[ClientGifts:GiftList:Id].Contact",
						this.get("Id"))
				);

				filterGroup.add(
					"ToWhomContactGiftListFilter",
					Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"[ClientGifts:GiftList:Id].ToWhomContacts",
						this.get("Id"))
				);

				return filterGroup;
            },

			contactCarGalleryFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				return filterGroup;
            },

			familyMembersFilter: function () {
				var filterGroup = Terrasoft.createFilterGroup();
				filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

				if (this.get("FamilyId")) {
					filterGroup.add("familyIdFilter", Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL,
						"Family",
						this.get("FamilyId")
					));
				}
				else
					filterGroup.add("familyIdFilter", Terrasoft.createNotExistsFilter("Id"));

				filterGroup.add("notSelfContactIdFilter", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.NOT_EQUAL,
					"Contact",
					this.get("Id")
				));

				return filterGroup;
			},

			setFamilyId: function () {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "FamilyMember"
				});
				esq.addColumn("Family");
				esq.addColumn("Contact");
				esq.filters.add("contactIdFilter", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL, "Contact", this.get("Id")));

				esq.getEntityCollection(function (response) {
                    if (response.success)
						this.set("FamilyId", response?.collection?.collection?.items[0]?.values?.Family?.value);
				}, this);
            },

			// @override
			onEntityInitialized: function () {
				this.callParent(arguments);

				this.setFamilyId();

				this.getUserRolle();
				this.on("change:Account", function () {
					this.bsRulesAccount();
					this.accountChange();
				}, this);

				if (this.getCardState().state != `add`) {
					this.ageCategoryChange();
					this.typeChange();
					this.bsRulesAccount();
					this.accountChange();
                }
			},

			save: function () {
				this.ageCategoryChange();
				this.callParent(arguments);
			},

			validateContact: function (callback, scope) {
				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: this.entitySchemaName
				});
				esq.addColumn("Id");
				esq.filters.add("filterId", this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.NOT_EQUAL, "Id", this.$Id));
				esq.getEntityCollection(function (responce) {
					var result = { success: true };
					callback.call(scope || this, result);
				}, this);
			},

			// @override
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("UpdateContactAddressDetail", function () {
					this.updateDetail({ "detail": "ContactAddress" });
				}, this, ["UpdateContactAddressDetail"]);
				this.sandbox.subscribe("UpdateContactAnniversaryDetail", function () {
					this.updateDetail({ "detail": "ContactAnniversary" });
				}, this, ["UpdateContactAnniversaryDetail"]);
				this.sandbox.subscribe("UpdateContactCommunicationDetail", function () {
					this.updateDetail({ "detail": "ContactCommunication" });
				}, this, ["UpdateContactCommunicationDetail"]);
				this.sandbox.subscribe("UpdateContactPropertyDetail", function () {
					this.updateDetail({ "detail": "ContactPropertyDetail" });
				}, this, ["UpdateContactPropertyDetail"]);
			},

			getUserRolle: function () {
				var self = this;
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "SysUserInRole"
				});
				var filter = this.Terrasoft.createColumnFilterWithParameter(
					this.Terrasoft.ComparisonType.EQUAL,
					"SysUser",
					Terrasoft.SysValue.CURRENT_USER.value
				);
				esq.filters.addItem(filter);
				esq.addColumn("SysRole");
				esq.addColumn("[SysAdminUnit:Id:SysRole].Name", "AuName");
				esq.addColumn("[SysAdminUnit:Id:SysRole].ParentRole", "Parent");
				esq.addColumn("[SysAdminUnit:Id:SysRole].[SysAdminUnitType:Value:SysAdminUnitTypeValue].Value", "AuTypeValue");
				esq.getEntityCollection(function (response) {
					if (response && response.success) {
						var resultObject = {
							FuncRoles: [],
							OrgUnits: [],
							Organizations: []
						};
						response.collection.each(function (item) {
							var wrapObj = {
								name: item.values.AuName,
								id: item.values.SysRole.value,
								parentAU: item.values.Parent
							};
							var type = item.values.AuTypeValue;
							if (type == 1) {
								resultObject.OrgUnits.push(wrapObj);
							} else if (type == 6) {
								resultObject.FuncRoles.push(wrapObj);
							} else if (type == 0) {
								resultObject.Organizations.push(wrapObj);
							}
						});
						self.set("UserIsRole", resultObject);
						// @UserIsRole
						self.setConfItemInContactDetailVisible();
					}
				}, this);
			},

			typeChange: function () {
				var type = this.get("Type") ? this.get("Type")?.displayValue : null;

				if (type == "Customer") {
					this.hideTabByName("TabCheckTabLabel", false);
				}
				else {
					this.hideTabByName("TabCheckTabLabel", true);
				}
			},

			ageCategoryChange: function () {
				var age = this.get("Age");

				if (!age)
					return;

				if (age >= 0 && age <= 3)
					this.set("AgeCategory", "infant");
				else if (age >= 4 && age <= 8)
					this.set("AgeCategory", "kindergarden");
				else if (age >= 9 && age <= 16)
					this.set("AgeCategory", "school");
				else if (age >= 17 && age <= 18)
					this.set("AgeCategory", "teenager");
				else if (age >= 19 && age <= 25)
					this.set("AgeCategory", "young");
				else if (age >= 26 && age <= 55)
					this.set("AgeCategory", "adults");
				else if (age >= 56 && age <= 64) 
					this.set("AgeCategory", "pre-pension");
				else if (age >= 65 && age <= 75)
					this.set("AgeCategory", "pension");
				else if (age >= 76 && age <= 150)
					this.set("AgeCategory", "old");
			},
			accountChange: function () {
				var accountId = this.get("Account") ? this.get("Account")?.value : null;
				if (!accountId) return;
				var self = this;

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Account"
				});
				esq.addColumn("City");
				esq.addColumn("Address");
				esq.addColumn("Industry");					
				esq.getEntity(accountId, function (result) {
					if (result.success) {
						self.loadLookupDisplayValue("VirtualEmployerName", accountId);
						let city = this.get("City").displayValue ? this.get("City").displayValue : null;
						let address = this.get("Address") ? this.get("Address") : null;
						address = city == null ? address : city + ' ' + address;
						self.set("VirtualEmployerAddress", address);
						self.loadLookupDisplayValue("VirtualIndustry", this.get("Industry") ? this.get("Industry") : null);
						self.set("VirtualCurrent", true);

						self.set("JobSaveSilence", true);
					}
				}, this);					
			},

			hideTabByName: function (tabName, isHide) {
				if (!tabName) return;
				var tabsCollection = this.get("TabsCollection");

				if (tabsCollection) {
					var tabIndex = tabsCollection.collection.keys.indexOf(tabName);
					var tabsPanelDomElement = document.getElementById("ContactPageV2TabsTabPanel-tabpanel-items");

					if (tabsPanelDomElement) {
						tabDomElement = tabsPanelDomElement.querySelector('[data-item-index="' + tabIndex.toString() + '"]');
						if (tabDomElement) {
							if (isHide) {
								tabDomElement.style.display = "none";
							}
							else {
								tabDomElement.style.display = null;
							}
						}
					}
				}
			},
			/**
			* @comment: filling account information in Contact
			*/
			bsRulesAccount: function () {
				const contactId = this.get("MasterRecordId") ? this.get("MasterRecordId") : null;
				const contactAccountId = this.get("Account") ? this.get("Account")?.value : null;
				if (!contactId || !contactAccountId) return;
				var self = this;

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Account"
				});
				esq.addColumn("Id");
				esq.addColumn("Address");
				esq.addColumn("PrimaryContact");
				esq.getEntity(contactAccountId, function (result) {
					if (result.success) {
						const entity = result.entity;
						const accountId = entity.get("Id");
						var primaryContact = entity.get("PrimaryContact") ? entity.get("PrimaryContact")?.value : null;

						if (accountId == contactAccountId && primaryContact == contactId) {
							var address = entity.get("Address") ? entity.get("Address") : null;

							self.loadLookupDisplayValue("EmployerName", accountId);
							self.set("WorkingAbility", "Yes");
							self.set("EmployerAddress", address);
							this.save({ isSilent: true });
						}
					}
				}, this);
			},
			onCarPublishClick: function () {
				var self = this;
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ContactCar"
				});
				insert.setParameterValue("Contact", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Brand", this.get("VirtualBrand"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("CarBody", this.get("VirtualCarBody"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Drivetrain", this.get("VirtualDrivetrain"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Gearbox", this.get("VirtualGearbox"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("UpholsteryType", this.get("VirtualUpholsteryType"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Model", this.get("VirtualModel"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("YearManufa", this.get("VirtualYearManufa"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Capacity", this.get("VirtualCapacity"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("MaxWeight", this.get("VirtualMaxWeight"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Mileage", this.get("VirtualMileage"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("EngineNumber", this.get("VirtualEngineNumber"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("VIN", this.get("VirtualVIN"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Color", this.get("VirtualColor"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("InteriorColor", this.get("VirtualInteriorColor"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("SalesOrganization", this.get("VirtualSalesOrganization"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("ServiceGarage", this.get("VirtualServiceGarage"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Name", this.get("VirtualName"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("CarPlateNumber", this.get("VirtualCarPlateNumber"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("CarMileage", this.get("VirtualCarMileage"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("DatePurchase", this.get("VirtualDatePurchase"), this.Terrasoft.DataValueType.DATE);
				insert.setParameterValue("DateWarranty", this.get("VirtualDateWarranty"), this.Terrasoft.DataValueType.DATE);
				insert.setParameterValue("DateFirstRegister", this.get("VirtualDateFirstRegister"), this.Terrasoft.DataValueType.DATE);
				insert.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Success);
						this.updateDetail({ "detail": "ContactCarDetail" });
                    }
				}, this);
			},
			onEstatePublishClick: function () {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "InsuredEstate"
				});

				var hasConditioner = this.get("VirtualAirConditioner") == undefined ? false : true;
				var hasElevator = this.get("VirtualElevator") == undefined ? false : true;

				insert.setParameterValue("Contact", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Name", this.get("VirtualNameEstate"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Address", this.get("VirtualAddressEstate"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("EstateCategory", this.get("VirtualEstateCategory").value, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("TypeRealEstate", this.get("VirtualEstateType").value, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("LivingArea", this.get("VirtualLivingArea"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("TotalArea", this.get("VirtualTotalArea"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Floor", this.get("VirtualFloor"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("NumberRooms", this.get("VirtualNumberRooms"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("FloorsBuilding", this.get("VirtualFloorBuilding"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("YearConstruction", this.get("VirtualYearConstruction"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("CeilingHeight", this.get("VirtualCeilingHeight"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("NumberBathrooms", this.get("VirtualNumberBathrooms"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Elevator", hasElevator, this.Terrasoft.DataValueType.BOOLEAN);
				insert.setParameterValue("AirConditioner", hasConditioner, this.Terrasoft.DataValueType.BOOLEAN);
				insert.setParameterValue("DescriptionEstate", this.get("VirtualDescriptionEstate"), this.Terrasoft.DataValueType.TEXT);
				insert.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Success);
						this.updateDetail({ "detail": "InsuredEstateDetail" });
					}
				}, this);
			},
			onClientCheckPublishClick: function () {
				var self = this;
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "ClientCheck"
				});
				insert.setParameterValue("Contact", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Executive", this.get("VirtualExecutive"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Date", this.get("VirtualDate"), this.Terrasoft.DataValueType.DATE);
				insert.setParameterValue("Info", this.get("VirtualInfo"), this.Terrasoft.DataValueType.TEXT);
				insert.setParameterValue("Plan", this.get("VirtualPlan"), this.Terrasoft.DataValueType.TEXT);
				insert.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Success);
						this.updateDetail({ "detail": "ClientCheckDetail" });
					}
				}, this);
			},
			// #region
			onJobExpirienceClick: function () {
				Terrasoft.chain(
					function (next, isUpdate, esq, silence) {
						var silence = this.get("JobSaveSilence");
						this.jobExpirienceFindEmployee(next, this, isUpdate, esq, silence);
					},
					function (next, isUpdate, esq, silence) {
						isUpdate
							? this.jobExpirienceUpdate(next, this, isUpdate, esq, silence)
							: this.jobExpirienceInsert(next, this, isUpdate, esq, silence);
					},
					function (next, isUpdate, esq, silence) {
						this.jobExpirienceSetParameter(next, this, isUpdate, esq, silence);
						this.set("JobSaveSilence", false);
					}, this);
			},

			jobExpirienceFindEmployee: function (callback, scope, isUpdate, esq, silence) {
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "JobExperienceContact"
				});
				this.jobExpirienceFilter(esq);
				esq.addColumn("EmployerName");
				esq.getEntityCollection(function (response) {
					if (response.collection.collection.items.length > 0) {
						callback.call(scope || this, true, null, silence);
					}
					else {
						callback.call(scope || this, false, null, silence);
					}
				}, this);
			},

			jobExpirienceInsert: function (callback, scope, isUpdate, esq, silence) {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "JobExperienceContact"
				});
				insert.setParameterValue("Contact", this.get("Id"), this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("EmployerName", this.checkNull("VirtualEmployerName")?.value, this.Terrasoft.DataValueType.GUID);
				callback.call(scope || this, isUpdate, insert, silence);
			},

			jobExpirienceUpdate: function (callback, scope, isUpdate, esq, silence) {
				var updateQuery = Ext.create("Terrasoft.UpdateQuery", {
					rootSchemaName: "JobExperienceContact"
				});
				this.jobExpirienceFilter(updateQuery);
				callback.call(scope || this, isUpdate, updateQuery, silence);
			},

			jobExpirienceFilter: function (esq) {
				var contactId = this.get("Id");
				const employeeId = this.checkNull("VirtualEmployerName")?.value;
				var filters = Ext.create("Terrasoft.FilterGroup");
				filters.logicalOperation = Terrasoft.LogicalOperatorType.AND;
				filters.add("contact", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "Contact", contactId));
				filters.add("employee", Terrasoft.createColumnFilterWithParameter(
					Terrasoft.ComparisonType.EQUAL, "EmployerName", employeeId));
				esq.filters.add(filters);
			},

			jobExpirienceSetParameter: function (callback, scope, isUpdate, esq, silence) {
				var self = this;
				esq.setParameterValue("Industry", this.checkNull("VirtualIndustry"), Terrasoft.DataValueType.GUID);
				esq.setParameterValue("ContractType", this.checkNull("VirtualContractType"), Terrasoft.DataValueType.GUID);
				esq.setParameterValue("Department", this.checkNull("VirtualDepartment"), Terrasoft.DataValueType.GUID);
				esq.setParameterValue("EmploymentStatusCurrent", this.checkNull("VirtualEmploymentStatusCurrent"), Terrasoft.DataValueType.GUID);
				esq.setParameterValue("ReasonChange", this.checkNull("VirtualReasonChange"), Terrasoft.DataValueType.GUID);
				esq.setParameterValue("JobTitle", this.checkNull("VirtualJobTitle"), Terrasoft.DataValueType.GUID);
				esq.setParameterValue("StartDate", this.checkNull("VirtualStartDate"), Terrasoft.DataValueType.DATE);
				esq.setParameterValue("EndDate", this.checkNull("VirtualEndDate"), Terrasoft.DataValueType.DATE);
				esq.setParameterValue("Current", this.checkNull("VirtualCurrent"), Terrasoft.DataValueType.BOOLEAN);
				esq.setParameterValue("Primary", this.checkNull("VirtualPrimary"), Terrasoft.DataValueType.BOOLEAN);
				esq.setParameterValue("WorkingAbility", this.checkNull("VirtualWorkingAbility"), Terrasoft.DataValueType.BOOLEAN);
				esq.setParameterValue("EmployerAddress", this.checkNull("VirtualEmployerAddress"), Terrasoft.DataValueType.TEXT);
				esq.setParameterValue("FullTitle", this.checkNull("VirtualFullTitle"), Terrasoft.DataValueType.TEXT);
				esq.setParameterValue("Profession", this.checkNull("VirtualProfession"), Terrasoft.DataValueType.TEXT);
				esq.setParameterValue("Specialization", this.checkNull("VirtualSpecialization"), Terrasoft.DataValueType.TEXT);
				esq.setParameterValue("Description", this.checkNull("VirtualDescription"), Terrasoft.DataValueType.TEXT);
				esq.execute(function (result) {
					if (!result.success) {
						if (!silence) self.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Fail);
						callback.call(scope || this, isUpdate, esq, silence);
					}
					else {
						if (!silence) self.showInformationDialog(resources.localizableStrings.onPublishButtonMessage_Success);
						// console.log(this.details);
						this.updateDetail({ "detail": "JobExperienceDetail" });
						callback.call(scope || this, isUpdate, esq, silence);
					}
				}, this);
			},
			// #endregion
			/**
			* @comment: show Configuration items if OrgRole is systemAdministrator
			*/
			setConfItemInContactDetailVisible: function () {
				let roles = this.get("UserIsRole");
				if (roles) {
					if (roles.OrgUnits) {
						roles.OrgUnits.forEach(function (item) {
							if (item.id == FDLCConstants.SysRole.SystemAdministrators) {
								this.set("ConfItemInContactDetailVisible", true);
								return;
							}
						}, this)
					}
				}
			},

			checkNull: function (column) {
				return this.get(column) ? this.get(column) : null;
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Type",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Type"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "merge",
				"name": "AccountMobilePhone",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5
					}
				}
			},
			{
				"operation": "merge",
				"name": "AccountEmail",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6
					}
				}
			},
			{
				"operation": "insert",
				"name": "Client",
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
				"index": 5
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
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ContactStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 9,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ContactStatus"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "LOOKUP1b5d6302-73f7-451a-8d83-f2ca68ffca23",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 10,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "RegistrationMethod",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "STRINGc5f320e7-13ee-43af-82fa-8de23bac7d56",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "SurnameContactSecondName",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "STRINGfd53d37b-b0bc-43b1-ad3e-237163bb79f6",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "NameContactName",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "GeneralInfoTabGroup9d54f6f9",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GeneralInfoTabGroup9d54f6f9GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GeneralInfoTabGridLayoutdda3dbb1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "GeneralInfoTabGroup9d54f6f9",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PlaceBirth",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "PlaceBirth",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BirthDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "BirthDate"
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Nationality",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "Nationality",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Gender",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "Gender"
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ResidentCountry",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "ResidentCountry",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "PreferredLanguage",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "PreferredLanguage",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Age",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "Age"
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Dear",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "Dear"
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "AgeCategory",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "AgeCategory",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Confirmed",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "GeneralInfoTabGridLayoutdda3dbb1"
					},
					"bindTo": "Confirmed",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayoutdda3dbb1",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "GeneralInfoTabGroupb2cf0a38",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.GeneralInfoTabGroupb2cf0a38GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GeneralInfoTabGridLayouta5e7369b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "GeneralInfoTabGroupb2cf0a38",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IDCard",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "GeneralInfoTabGridLayouta5e7369b"
					},
					"bindTo": "IDCard",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayouta5e7369b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TypePermit",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "GeneralInfoTabGridLayouta5e7369b"
					},
					"bindTo": "TypePermit",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "GeneralInfoTabGridLayouta5e7369b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "CurrentPassport",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "GeneralInfoTabGridLayouta5e7369b"
					},
					"bindTo": "CurrentPassport",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayouta5e7369b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DatesPermit",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "GeneralInfoTabGridLayouta5e7369b"
					},
					"bindTo": "DatesPermit",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayouta5e7369b",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "NationalInsurance",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "GeneralInfoTabGridLayouta5e7369b"
					},
					"bindTo": "NationalInsurance",
					"enabled": true
				},
				"parentName": "GeneralInfoTabGridLayouta5e7369b",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Cantone",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "GeneralInfoTabGridLayouta5e7369b"
					},
					"bindTo": "Cantone",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "GeneralInfoTabGridLayouta5e7369b",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContractsDetail53a78cce",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ProposalDetailcf2f3fa4",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContactCommunication",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "CallMemoDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "merge",
				"name": "ESNTab",
				"values": {
					"order": 1
				}
			},
			{
				"operation": "move",
				"name": "ESNTab",
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InvolvementTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabe8c58b14TabLabelTabCaption"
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
				"name": "Tab694d4678TabLabelGroupe1a29a2f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab694d4678TabLabelGroupe1a29a2fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab694d4678TabLabelGridLayouta1f32f71",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab694d4678TabLabelGroupe1a29a2f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EmailNewsletter",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab694d4678TabLabelGridLayouta1f32f71"
					},
					"bindTo": "EmailNewsletter",
					"enabled": true
				},
				"parentName": "Tab694d4678TabLabelGridLayouta1f32f71",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Telegram",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab694d4678TabLabelGridLayouta1f32f71"
					},
					"bindTo": "Telegram",
					"enabled": true
				},
				"parentName": "Tab694d4678TabLabelGridLayouta1f32f71",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "SmsNewsletter",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab694d4678TabLabelGridLayouta1f32f71"
					},
					"bindTo": "SmsNewsletter",
					"enabled": true
				},
				"parentName": "Tab694d4678TabLabelGridLayouta1f32f71",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "BWhatsApp",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab694d4678TabLabelGridLayouta1f32f71"
					},
					"bindTo": "BWhatsApp",
					"enabled": true
				},
				"parentName": "Tab694d4678TabLabelGridLayouta1f32f71",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "FacebookBool",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab694d4678TabLabelGridLayouta1f32f71"
					},
					"bindTo": "FacebookBool",
					"enabled": true
				},
				"parentName": "Tab694d4678TabLabelGridLayouta1f32f71",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "AddressBookDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TargetListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ResponseDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "AnalyticDataDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "RecipientListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "PostCommentaryDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "InvolvementTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "merge",
				"name": "BusinessTabTabLabel",
				"values": {
					"order": 3
				}
			},
			{
				"operation": "merge",
				"name": "TimelineTab",
				"values": {
					"order": 4
				}
			},
			{
				"operation": "move",
				"name": "TimelineTab",
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab8a0d857aTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8a0d857aTabLabelTabCaption"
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
				"name": "FamilyMemberDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a0d857aTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "PetsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a0d857aTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VisitHospitalDetail7d64fb1d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a0d857aTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab8a0d857aTabLabelGroupb021a3a5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab8a0d857aTabLabelGroupb021a3a5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab8a0d857aTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab8a0d857aTabLabelGridLayoutd981e67a",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab8a0d857aTabLabelGroupb021a3a5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "HealthStatus3ff59296-3299-460f-89d0-90fae40c2c25",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab8a0d857aTabLabelGridLayoutd981e67a"
					},
					"bindTo": "HealthStatus"
				},
				"parentName": "Tab8a0d857aTabLabelGridLayoutd981e67a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MedicalData6a655d08-fe71-48a4-a0fe-6a60843f79f1",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab8a0d857aTabLabelGridLayoutd981e67a"
					},
					"bindTo": "MedicalData"
				},
				"parentName": "Tab8a0d857aTabLabelGridLayoutd981e67a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Smoker65b1a749-cc84-45b4-9658-1fe8def4f357",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab8a0d857aTabLabelGridLayoutd981e67a"
					},
					"bindTo": "Smoker"
				},
				"parentName": "Tab8a0d857aTabLabelGridLayoutd981e67a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "MedicalFileDetail34abdd70",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab8a0d857aTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "merge",
				"name": "JobTabContainer",
				"values": {
					"order": 6
				}
			},
			{
				"operation": "insert",
				"name": "JobExperienceGroup",
				"values": {
					"caption": "",
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "JobTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "JobExperienceGroupLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "JobExperienceGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "JobExpiriencePublishButton",
				"values": {
					"layout": {
						"colSpan": 2,
						"rowSpan": 1,
						"column": 22,
						"row": 0,
						"layoutName": "JobExperienceGroupLayout"
					},
					"itemType": 5,
					"style": "green",
					"click": {
						"bindTo": "onJobExpirienceClick"
					},
					"caption": "PUBLISH"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "JobTitleCategory26b20790-9929-4865-b221-eeaa00653c85",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "JobExperienceGroupLayout"
					},
					"bindTo": "JobTitleCategory"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VirtualEmployerName",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Employer name",
					"contentType": 5,
					"bindTo": "VirtualEmployerName"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "VirtualIndustry",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Industry",
					"contentType": 3,
					"bindTo": "VirtualIndustry"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VirtualEmployerAddress",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Employer Address"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "VirtualContractType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Contract type",
					"contentType": 3,
					"bindTo": "VirtualContractType"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "VirtualEmploymentStatusCurrent",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Current employment status",
					"contentType": 3,
					"bindTo": "VirtualEmploymentStatusCurrent"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "VirtualDepartment",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Department",
					"contentType": 3,
					"bindTo": "VirtualDepartment"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "VirtualCurrent",
				"values": {
					"layout": {
						"colSpan": 4,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Current"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "VirtualPrimary",
				"values": {
					"layout": {
						"colSpan": 4,
						"rowSpan": 1,
						"column": 16,
						"row": 4,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Primary"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "VirtualWorkingAbility",
				"values": {
					"layout": {
						"colSpan": 4,
						"rowSpan": 1,
						"column": 20,
						"row": 4,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Working Ability"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "VirtualStartDate",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Start Date"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "VirtualEndDate",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 4,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "End Date"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "VirtualJobTitle",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Job Title",
					"contentType": 5,
					"bindTo": "VirtualJobTitle"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "VirtualReasonChange",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Reason for Job Change",
					"contentType": 3,
					"bindTo": "VirtualReasonChange"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "VirtualFullTitle",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Full Job Title"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "VirtualProfession",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Profession"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "VirtualSpecialization",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 7,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Specialization"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 17
			},
			{
				"operation": "insert",
				"name": "VirtualDescription",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 8,
						"layoutName": "JobExperienceGroupLayout"
					},
					"caption": "Description",
					"contentType": 0,
					"bindTo": "VirtualDescription"
				},
				"parentName": "JobExperienceGroupLayout",
				"propertyName": "items",
				"index": 18
			},
			{
				"operation": "insert",
				"name": "JobExperienceDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "JobTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "JobTabContainerGroup2b9374f3",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.JobTabContainerGroup2b9374f3GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "JobTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "JobTabContainerGridLayout855f4e39",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "JobTabContainerGroup2b9374f3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "HighEducationd5c8868a-1652-408f-b17a-4e1bde846c40",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "JobTabContainerGridLayout855f4e39"
					},
					"bindTo": "HighEducation"
				},
				"parentName": "JobTabContainerGridLayout855f4e39",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MiddleEducation56e781a0-36c6-4cda-8d5d-aba52d734e2d",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "JobTabContainerGridLayout855f4e39"
					},
					"bindTo": "MiddleEducation"
				},
				"parentName": "JobTabContainerGridLayout855f4e39",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "JobTabContainerGroupffae1926",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.JobTabContainerGroupffae1926GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "JobTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "JobTabContainerGridLayout545d6362",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "JobTabContainerGroupffae1926",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Religion292fec64-377c-41d0-8ac8-d6c0cddae3c9",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "Religion"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MembershipsClubsc888f3b1-e199-4bd8-b4eb-b91ba967a703",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "MembershipsClubs"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Hobby01de8600-718d-4d31-9670-bec1bf232b5c",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "Hobby"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Honors1588c56f-83b5-4e74-9d7b-5c6dfe0c69ca",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "Honors"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TypeCollections4802c8c8-1b85-4fc5-a6fc-9a0cb635a633",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "TypeCollections"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TypeBusinessInterests5576dbef-7949-49b1-a683-83db210b90dd",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "TypeBusinessInterests"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OtherInterests47151e6f-298f-4020-b199-3cac4c1c9bf1",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "JobTabContainerGridLayout545d6362"
					},
					"bindTo": "OtherInterests"
				},
				"parentName": "JobTabContainerGridLayout545d6362",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ContactPropertyDetail486ca8b2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "JobTabContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12607591TabLabelTabCaption"
					},
					"items": [],
					"order": 9
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabelGroupcdfae0d8",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12607591TabLabelGroupcdfae0d8GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12607591TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabelGridLayout1377690e",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12607591TabLabelGroupcdfae0d8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Utilities",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Utilities",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Insurance",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Insurance",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Mortgage",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Mortgage",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Savings",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Savings",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Rent",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Rent",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Travel",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Travel",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "OtherLoans",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "OtherLoans",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Food",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "Food",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "SchoolFees",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "SchoolFees",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "PensionContributions",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "PensionContributions",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "DomesticHelp",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "DomesticHelp",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "DiscretionaryExpenditure",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "DiscretionaryExpenditure",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "TotalExpenditure",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "TotalExpenditure",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "CreditCard",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 6,
						"layoutName": "Tab12607591TabLabelGridLayout1377690e"
					},
					"bindTo": "CreditCard",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayout1377690e",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabelGroupdd94ae14",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12607591TabLabelGroupdd94ae14GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12607591TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabelGridLayoutf106d2b1",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12607591TabLabelGroupdd94ae14",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "BasicSalary",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "BasicSalary",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "OtherEarnings",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "OtherEarnings",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InvestmentIncome",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "InvestmentIncome",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PensionIncome",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "PensionIncome",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "CarAllowance",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "CarAllowance",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "TravelConcession",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "TravelConcession",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "SchoolAllowance",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "SchoolAllowance",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "HousingAllowance",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "HousingAllowance",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "TotalIncome",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tab12607591TabLabelGridLayoutf106d2b1"
					},
					"bindTo": "TotalIncome",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutf106d2b1",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabelGroup751c0289",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab12607591TabLabelGroup751c0289GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab12607591TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tab12607591TabLabelGridLayoutdc929b09",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tab12607591TabLabelGroup751c0289",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Current",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "Current",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Investments",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "Investments",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "RegularSavings",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "RegularSavings",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "FixedAssets",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "FixedAssets",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Pensions",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "Pensions",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "LifeInsurance",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "LifeInsurance",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "TotalAssets",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tab12607591TabLabelGridLayoutdc929b09"
					},
					"bindTo": "TotalAssets",
					"enabled": true
				},
				"parentName": "Tab12607591TabLabelGridLayoutdc929b09",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Tabf57774fdTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf57774fdTabLabelTabCaption"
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
				"name": "LoansOverdraftsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf57774fdTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LiabilitiesMortgagesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf57774fdTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Tabf57774fdTabLabelGroup10651d9f",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf57774fdTabLabelGroup10651d9fGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf57774fdTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Tabf57774fdTabLabelGridLayout00a8533b",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf57774fdTabLabelGroup10651d9f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CreditRating",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf57774fdTabLabelGridLayout00a8533b"
					},
					"bindTo": "CreditRating"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout00a8533b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Debts",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabf57774fdTabLabelGridLayout00a8533b"
					},
					"bindTo": "Debts"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout00a8533b",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "DurationDebts",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabf57774fdTabLabelGridLayout00a8533b"
					},
					"bindTo": "DurationDebts"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout00a8533b",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "AmounDepts",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabf57774fdTabLabelGridLayout00a8533b"
					},
					"bindTo": "AmounDepts"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout00a8533b",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "InterestDebts",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabf57774fdTabLabelGridLayout00a8533b"
					},
					"bindTo": "InterestDebts"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout00a8533b",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tabf57774fdTabLabelGroupe3d868e4",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tabf57774fdTabLabelGroupe3d868e4GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tabf57774fdTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tabf57774fdTabLabelGridLayout2d001366",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "Tabf57774fdTabLabelGroupe3d868e4",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TypeFund",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "TypeFund"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SchemeName",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "SchemeName"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AmountFund",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "AmountFund"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NameCompany",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "NameCompany"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "CurrentValueDol",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "CurrentValueDol"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Owner",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "Owner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "CurrentBenefits",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "CurrentBenefits"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "TypePlan",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "TypePlan"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "EmployerContribution",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "EmployerContribution"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "PersonalContribution",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "PersonalContribution"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "PlanRetirement",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "PlanRetirement"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "TaxRevenue",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "TaxRevenue"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "DeathService",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "DeathService"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "DeathBenefit",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 6,
						"layoutName": "Tabf57774fdTabLabelGridLayout2d001366"
					},
					"bindTo": "DeathBenefit"
				},
				"parentName": "Tabf57774fdTabLabelGridLayout2d001366",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "InstantAccessSavingsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf57774fdTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "InvestmentsIncludingBondsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tabf57774fdTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Tab720e5d7eTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab720e5d7eTabLabelTabCaption"
					},
					"items": [],
					"order": 10
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "RealEstateGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.RealEstateGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab720e5d7eTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "RealEstateGroupLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "RealEstateGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EstatePublishButton",
				"values": {
					"layout": {
						"colSpan": 2,
						"rowSpan": 1,
						"column": 22,
						"row": 0,
						"layoutName": "RealEstateGroupLayout"
					},
					"itemType": 5,
					"style": "green",
					"click": {
						"bindTo": "onEstatePublishClick"
					},
					"caption": "PUBLISH"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "VirtualNameEstate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Estate Name"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VirtualAddressEstate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Estate Address"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "VirtualEstateCategory",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Estate Category",
					"contentType": 3,
					"bindTo": "VirtualEstateCategory"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VirtualEstateType",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Type of real estate",
					"contentType": 3,
					"bindTo": "VirtualEstateType"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "VirtualLivingArea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Living area, sq.m"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "VirtualTotalArea",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Total area, sq.m"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "VirtualFloor",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 3,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Floor"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "VirtualNumberRooms",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Number of rooms"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "VirtualFloorBuilding",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Floors in the building"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "VirtualYearConstruction",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Year of construction"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "VirtualCeilingHeight",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 5,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Ceiling height"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "VirtualNumberBathrooms",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Number of bathrooms"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "VirtualElevator",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 6,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Elevator"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "VirtualAirConditioner",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Air conditioner"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "VirtualDescriptionEstate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 7,
						"layoutName": "RealEstateGroupLayout"
					},
					"caption": "Description Estate",
					"contentType": 0,
					"bindTo": "VirtualDescriptionEstate"
				},
				"parentName": "RealEstateGroupLayout",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "InsuredEstateDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab720e5d7eTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "RealEstateFileDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab720e5d7eTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ContactPropertyDetail227fa845",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab720e5d7eTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Tab3ec56ee0TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab3ec56ee0TabLabelTabCaption"
					},
					"items": [],
					"order": 11
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "ClientCheckGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ClientCheckGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab3ec56ee0TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckGroupLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "ClientCheckGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ClientCheckPublishButton",
				"values": {
					"layout": {
						"colSpan": 2,
						"rowSpan": 1,
						"column": 21,
						"row": 0,
						"layoutName": "ClientCheckGroupLayout"
					},
					"itemType": 5,
					"style": "green",
					"click": {
						"bindTo": "onClientCheckPublishClick"
					},
					"caption": "PUBLISH"
				},
				"parentName": "ClientCheckGroupLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "VirtualExecutive",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Executive",
					"contentType": 3,
					"bindTo": "VirtualExecutive"
				},
				"parentName": "ClientCheckGroupLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VirtualDate",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Date"
				},
				"parentName": "ClientCheckGroupLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "VirtualInfo",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Info"
				},
				"parentName": "ClientCheckGroupLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VirtualPlan",
				"values": {
					"layout": {
						"colSpan": 20,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ClientCheckGroupLayout"
					},
					"caption": "Plan"
				},
				"parentName": "ClientCheckGroupLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ClientCheckDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3ec56ee0TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ClientGiftsDetailbb94bec3",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3ec56ee0TabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2b7a3141e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3ec56ee0TabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ContactCommunicationDetaildb1c515e",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab3ec56ee0TabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "merge",
				"name": "HistoryTab",
				"values": {
					"order": 13
				}
			},
			{
				"operation": "insert",
				"name": "EmployeeInTeamDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MeetingsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GiftListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LeadsDetaild2173bd2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ProductsDetail24590fd1",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "ProposalDetail768b83ad",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail73e9fc36",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "ClientGiftsDetail4c5da846",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "SingleSMSMessagesDetaile1d6efa7",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "HistoryTab",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "merge",
				"name": "NotesAndFilesTab",
				"values": {
					"order": 12
				}
			},
			{
				"operation": "merge",
				"name": "RelationshipTabContainer",
				"values": {
					"order": 14
				}
			},
			{
				"operation": "move",
				"name": "RelationshipTabContainer",
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Tab6c9595d1TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab6c9595d1TabLabelTabCaption"
					},
					"items": [],
					"order": 7
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "ContactCarGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.ContactCarGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "Tab6c9595d1TabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContactCarGroupLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "ContactCarGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CarPublishButton",
				"values": {
					"layout": {
						"colSpan": 2,
						"rowSpan": 1,
						"column": 22,
						"row": 0,
						"layoutName": "ContactCarGroupLayout"
					},
					"itemType": 5,
					"style": "green",
					"click": {
						"bindTo": "onCarPublishClick"
					},
					"caption": "PUBLISH"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "VirtualName",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Name"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VirtualBrand",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Tab6c9595d1TabLabelGridLayout7b1292c7"
					},
					"caption": "Brand",
					"contentType": 3,
					"bindTo": "VirtualBrand"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "VirtualUpholsteryType",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 1,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Upholstery type",
					"contentType": 3
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VirtualSalesOrganization",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 1,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Sales organization"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "VirtualModel",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Model"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "VirtualCapacity",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 2,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Capacity"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "VirtualMaxWeight",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 2,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Maximum weight"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "VirtualYearManufa",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Year of manufacture"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "VirtualVIN",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 3,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "VIN"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "VirtualCarMileage",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 3,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Car mileage"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "VirtualCarBody",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Car Body",
					"contentType": 3
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "VirtualGearbox",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 4,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Gearbox",
					"contentType": 3
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "VirtualServiceGarage",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 4,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Service garage"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "VirtualColor",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Color"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "VirtualMileage",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 5,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Mileage"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "VirtualDrivetrain",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 5,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Drivetrain",
					"contentType": 3
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "VirtualInteriorColor",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Interior color"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 17
			},
			{
				"operation": "insert",
				"name": "VirtualEngineNumber",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 6,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Engine number"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 18
			},
			{
				"operation": "insert",
				"name": "VirtualCarPlateNumber",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 6,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Car plate number"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 19
			},
			{
				"operation": "insert",
				"name": "VirtualDatePurchase",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Purchase date"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 20
			},
			{
				"operation": "insert",
				"name": "VirtualDateWarranty",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 7,
						"row": 7,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Warranty up to"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 21
			},
			{
				"operation": "insert",
				"name": "VirtualDateFirstRegister",
				"values": {
					"layout": {
						"colSpan": 7,
						"rowSpan": 1,
						"column": 14,
						"row": 7,
						"layoutName": "ContactCarGroupLayout"
					},
					"caption": "Date of first registration"
				},
				"parentName": "ContactCarGroupLayout",
				"propertyName": "items",
				"index": 22
			},
			{
				"operation": "insert",
				"name": "ContactCarDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab6c9595d1TabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "remove",
				"name": "JobTitleProfile"
			},
			{
				"operation": "remove",
				"name": "AccountPhone"
			},
			{
				"operation": "remove",
				"name": "ContactGeneralInfoControlGroup"
			},
			{
				"operation": "remove",
				"name": "ContactGeneralInfoBlock"
			},
			{
				"operation": "remove",
				"name": "Type"
			},
			{
				"operation": "remove",
				"name": "Owner"
			},
			{
				"operation": "remove",
				"name": "SalutationType"
			},
			{
				"operation": "remove",
				"name": "Gender"
			},
			{
				"operation": "remove",
				"name": "Age"
			},
			{
				"operation": "remove",
				"name": "Language"
			},
			{
				"operation": "remove",
				"name": "ExtendedEntity74734803-ea5c-4c6a-9c2b-5492211d2f9a"
			},
			{
				"operation": "remove",
				"name": "Status7bfa1e44-b424-43a3-b549-609f3966754e"
			},
			{
				"operation": "remove",
				"name": "Blacklistc35b6aa5-2399-48ca-84ff-33e51bd1738e"
			},
			{
				"operation": "remove",
				"name": "ContactCommunication"
			},
			{
				"operation": "remove",
				"name": "RecipientListDetail"
			},
			{
				"operation": "remove",
				"name": "AddressBookDetail"
			},
			{
				"operation": "remove",
				"name": "TargetListDetail"
			},
			{
				"operation": "remove",
				"name": "AnalyticDataDetail"
			},
			{
				"operation": "remove",
				"name": "FacebookCRMTabLabel"
			},
			{
				"operation": "remove",
				"name": "UpdateContactDataFromFacebookButton"
			},
			{
				"operation": "remove",
				"name": "FacebookCRMTabLabelGroup"
			},
			{
				"operation": "remove",
				"name": "FacebookCRMTabLabelGridLayout"
			},
			{
				"operation": "remove",
				"name": "FacebookUserId"
			},
			{
				"operation": "remove",
				"name": "Location"
			},
			{
				"operation": "remove",
				"name": "AgeRange"
			},
			{
				"operation": "remove",
				"name": "Birthday"
			},
			{
				"operation": "remove",
				"name": "Email"
			},
			{
				"operation": "remove",
				"name": "Gender"
			},
			{
				"operation": "remove",
				"name": "Hometown"
			},
			{
				"operation": "remove",
				"name": "Link"
			},
			{
				"operation": "remove",
				"name": "JobInformationControlGroup"
			},
			{
				"operation": "remove",
				"name": "JobInformationBlock"
			},
			{
				"operation": "remove",
				"name": "Job"
			},
			{
				"operation": "remove",
				"name": "JobTitle"
			},
			{
				"operation": "remove",
				"name": "Department"
			},
			{
				"operation": "remove",
				"name": "DecisionRole"
			},
			{
				"operation": "remove",
				"name": "ContactCareer"
			},
			{
				"operation": "remove",
				"name": "EngagementTab"
			},
			{
				"operation": "remove",
				"name": "FormSubmitDetail"
			},
			{
				"operation": "remove",
				"name": "TouchDetail"
			},
			{
				"operation": "remove",
				"name": "TouchActionDetail"
			}
		]/**SCHEMA_DIFF*/
	};
});

