define("FamilyPage", ["ServiceHelper", "FamilyPageResources"], function (ServiceHelper, resources) {
    return {
        entitySchemaName: "Family",
        attributes: {},
        messages: {
            "ReloadPageEntityMessage": {
                mode: this.Terrasoft.MessageMode.PTP,
                direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
            }
        },
        modules: /**SCHEMA_MODULES*/{
			"Indicator1af3e41f-439f-4790-b026-9d8688a337d9": {
				"moduleId": "Indicator1af3e41f-439f-4790-b026-9d8688a337d9",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator1af3e41f-439f-4790-b026-9d8688a337d9",
							"recordId": "1cca8059-36dd-4fd2-b4bd-098f39d3ddde",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator3cf83a37-821c-406e-9f68-d8e0ff978c6f": {
				"moduleId": "Indicator3cf83a37-821c-406e-9f68-d8e0ff978c6f",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator3cf83a37-821c-406e-9f68-d8e0ff978c6f",
							"recordId": "1cca8059-36dd-4fd2-b4bd-098f39d3ddde",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator1f4e9154-fd28-4050-bad9-5994ecbbe8d2": {
				"moduleId": "Indicator1f4e9154-fd28-4050-bad9-5994ecbbe8d2",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator1f4e9154-fd28-4050-bad9-5994ecbbe8d2",
							"recordId": "163c793f-26c2-49cf-a988-8f1d02c193a3",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator57c02710-f93a-493d-b994-10cacf255173": {
				"moduleId": "Indicator57c02710-f93a-493d-b994-10cacf255173",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator57c02710-f93a-493d-b994-10cacf255173",
							"recordId": "1cca8059-36dd-4fd2-b4bd-098f39d3ddde",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"NumberOfAllContractsIndicator": {
				"moduleId": "NumberOfAllContractsIndicator",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "NumberOfAllContractsIndicator",
							"recordId": "163c793f-26c2-49cf-a988-8f1d02c193a3",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"NumberOfAllActiveContractsIndicator": {
				"moduleId": "NumberOfAllActiveContractsIndicator",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "NumberOfAllActiveContractsIndicator",
							"recordId": "d2d66537-e48e-4fa7-b896-2a5e1a14cab9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorc6518a99-aa7d-49f3-b3e0-b0133acdfd1f": {
				"moduleId": "Indicatorc6518a99-aa7d-49f3-b3e0-b0133acdfd1f",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorc6518a99-aa7d-49f3-b3e0-b0133acdfd1f",
							"recordId": "163c793f-26c2-49cf-a988-8f1d02c193a3",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator417fd98a-d91b-4c02-b798-5e15da354f80": {
				"moduleId": "Indicator417fd98a-d91b-4c02-b798-5e15da354f80",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator417fd98a-d91b-4c02-b798-5e15da354f80",
							"recordId": "163c793f-26c2-49cf-a988-8f1d02c193a3",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator0a63d384-6211-4bf2-9f74-38caf099657c": {
				"moduleId": "Indicator0a63d384-6211-4bf2-9f74-38caf099657c",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator0a63d384-6211-4bf2-9f74-38caf099657c",
							"recordId": "163c793f-26c2-49cf-a988-8f1d02c193a3",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorb40b35e1-0c43-4e48-ab00-4a540ebbbd59": {
				"moduleId": "Indicatorb40b35e1-0c43-4e48-ab00-4a540ebbbd59",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorb40b35e1-0c43-4e48-ab00-4a540ebbbd59",
							"recordId": "163c793f-26c2-49cf-a988-8f1d02c193a3",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
        details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "FamilyFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "Family"
				}
			},
			"ContactAddressDetailV2": {
				"schemaName": "ContactAddressDetailV2",
				"entitySchemaName": "ContactAddress",
				"filterMethod": "filterContactAddressPerFamilyMembers"
			},
			"ContractDetail": {
				"schemaName": "ContractDetail",
				"entitySchemaName": "Contract",
				"filterMethod": "filterContractPerFamilyMembers"
			},
			"ClientDetail": {
				"schemaName": "ClientDetail",
				"entitySchemaName": "Client",
				"filterMethod": "filterClientPerFamilyMembers"
			},
			"ContactCarDetail": {
				"schemaName": "ContactCarDetail",
				"entitySchemaName": "ContactCar",
				"filterMethod": "filterContactCarPerFamilyMembers",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"RealEstateDetail": {
				"schemaName": "RealEstateDetail",
				"entitySchemaName": "RealEstate",
				"filterMethod": "filterRealEstatePerFamilyMembers"
			},
			"PetsDetail": {
				"schemaName": "PetsDetail",
				"entitySchemaName": "Pets",
				"filterMethod": "filterPetsPerFamilyMembers"
			},
			"ContactAnniversaryDetailV2": {
				"schemaName": "ContactAnniversaryDetailV2",
				"entitySchemaName": "ContactAnniversary",
				"filterMethod": "filterContactAnniversaryPerFamilyMembers",
				"filter": {
					"detailColumn": "Contact",
					"masterColumn": "Contact"
				}
			},
			"FamilyMemberDetail": {
				"schemaName": "FamilyMemberDetail",
				"entitySchemaName": "FamilyMember",
				"filter": {
					"detailColumn": "Family",
					"masterColumn": "Id"
				}
			},
			"OpportunitiesDetail": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filterMethod": "filterOpportunitiesPerFamilyMembers"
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
			"VwFamilyMemberInAddressBookDetail": {
				"schemaName": "VwFamilyMemberInAddressBookDetail",
				"entitySchemaName": "VwFamilyMemberInAddressBook",
				"filter": {
					"detailColumn": "Family",
					"masterColumn": "Id"
				}
			},
			"VwFamilyMemberInPhoneBookDetail": {
				"schemaName": "VwFamilyMemberInPhoneBookDetail",
				"entitySchemaName": "VwFamilyMemberInPhoneBook",
				"filter": {
					"detailColumn": "Family",
					"masterColumn": "Id"
				}
			},
			"VwFamilyMemberInSurveyResponseDetail": {
				"schemaName": "VwFamilyMemberInSurveyResponseDetail",
				"entitySchemaName": "VwFamilyMemberInSurveyResponse",
				"filter": {
					"detailColumn": "Family",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
        businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"Email": {
				"29b1ff1a-909d-4ac4-b7d9-6c1cc88eb57c": {
					"uId": "29b1ff1a-909d-4ac4-b7d9-6c1cc88eb57c",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "MailContact",
							"attributePath": "Email"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "MailContact"
							}
						}
					]
				}
			},
			"FamilyAddress": {
				"19919121-4fd7-4a91-8dcd-0922802f8ff3": {
					"uId": "19919121-4fd7-4a91-8dcd-0922802f8ff3",
					"enabled": true,
					"removed": false,
					"ruleType": 3,
					"populatingAttributeSource": {
						"expression": {
							"type": 1,
							"attribute": "MailContact",
							"attributePath": "Address"
						}
					},
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 2,
							"leftExpression": {
								"type": 1,
								"attribute": "MailContact"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
            init: function () {
                this.callParent(arguments);

                this.sandbox.subscribe("ReloadPageEntityMessage", function () {
                    this.reloadEntity();
                }, this, ["ReloadPageEntityMessage"]);
            },

            filterAnalyticDataPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterOpportunitiesPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:NewCustomer].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "NewCustomer",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterAudienceContactPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterRealEstatePerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterContactCarPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterContractPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterContactAddressPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterContactAnniversaryPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterPetsPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            filterClientPerFamilyMembers: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                filterGroup.add(
                    "FamilyIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "[FamilyMember:Contact:Contact].Family",
                        this.get("Id"))
                );

                filterGroup.add(
                    "MainContactIdFilter",
                    Terrasoft.createColumnFilterWithParameter(
                        Terrasoft.ComparisonType.EQUAL,
                        "Contact",
                        this.get("Contact"))
                );

                return filterGroup;
            },

            onSaved: function () {
                this.callParent(arguments);
                this.reloadEntity();
            },

            createOpportunities: function () {
                ServiceHelper.callService({
                    serviceName: "OpportunitiesCreatorService",
                    methodName: "CreateOpportunityForFamilyMembers",
                    data: {
                        familyId: this.get("Id"),
                    },
                    callback: function (response) {
                        if (response.CreateOpportunityForFamilyMembersResult) {
                            Terrasoft.showMessage(resources.localizableStrings.OpportunityCreateSuccessMessage);
                            this.reloadEntity();
                        }
                        else
                            Terrasoft.showErrorMessage(resources.localizableStrings.OpportunityCreateErrorMessage);
                    },
                    scope: this
                });
            }
        },
        dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
        diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "CreateOpportunitiesButton",
				"values": {
					"itemType": 5,
					"caption": {
						"bindTo": "Resources.Strings.CreateOpportunitiesButtonCaption"
					},
					"click": {
						"bindTo": "createOpportunities"
					},
					"style": "blue"
				},
				"parentName": "LeftContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Title",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Title",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FamilyOwner",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "FamilyOwner",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LOOKUP8d0bcd9f-2c3e-49fa-a94c-b6235ce91138",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "StatusFamily",
					"enabled": true,
					"contentType": 3
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "MailContact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MailContact",
					"enabled": true,
					"contentType": 5,
					"tip": {
						"content": {
							"bindTo": "Resources.Strings.MailContactTip"
						}
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Email48009941-a587-4add-9b51-d8db307cef33",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Email",
					"enabled": true,
					"tip": {
						"content": {
							"bindTo": "Resources.Strings.Email48009941a5874add9b51d8db307cef33Tip"
						}
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "MembersNum",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "MembersNum"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ChildrenPresence",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ChildrenPresence",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ElderlyPresence",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 7,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "ElderlyPresence",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "FamilyID",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 8,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "FamilyID",
					"tip": {
						"content": {
							"bindTo": "Resources.Strings.FamilyIDTip"
						}
					},
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Indicatorc6518a99-aa7d-49f3-b3e0-b0133acdfd1f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 10,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Indicator417fd98a-d91b-4c02-b798-5e15da354f80",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 15,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Indicator0a63d384-6211-4bf2-9f74-38caf099657c",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 20,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Indicatorb40b35e1-0c43-4e48-ab00-4a540ebbbd59",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 4,
						"column": 0,
						"row": 25,
						"layoutName": "ProfileContainer",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "FamilyAddress38f8ea77-70ae-491f-92ee-db98d89f055f",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "FamilyAddress"
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabFamilyInfoTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.TabFamilyInfoTabLabelTabCaption"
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
				"name": "FamilyMemberDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContactAnniversaryDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ContactAddressDetailV2",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ContractDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ClientDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "ContactCarDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "RealEstateDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "PetsDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "TabFamilyInfoTabLabel",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Tab7847230cTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab7847230cTabLabelTabCaption"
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
				"name": "TargetListDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7847230cTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AnalyticDataDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7847230cTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VwFamilyMemberInAddressBookDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7847230cTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "VwFamilyMemberInPhoneBookDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7847230cTabLabel",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "VwFamilyMemberInSurveyResponseDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "Tab7847230cTabLabel",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Tab79567f03TabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.Tab79567f03TabLabelTabCaption"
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
					"order": 4
				}
			}
		]/**SCHEMA_DIFF*/
    };
});
