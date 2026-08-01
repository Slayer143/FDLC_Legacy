define("PageConsultantHome", /**SCHEMA_DEPS*/["sandbox", "ModalBox", "terrasoft", "@creatio/sdk", "css!PageConsultantCSS"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(Sandbox, ModalBox, Terrasoft, sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "insert",
				"name": "NewName",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(NewNameCaption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {},
					"clickMode": "menu",
					"size": "large",
					"iconPosition": "only-text",
					"menuItems": []
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(ContactCaption)#",
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "ContactModalModule",
							"heightPixels": 554
						}
					}
				},
				"parentName": "NewName",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(AccountCaption)#",
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "AccountModalModule",
							"heightPixels": 514
						}
					}
				},
				"parentName": "NewName",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Client",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(ClientCaption)#",
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "ClientModalModule",
							"heightPixels": 414
						}
					}
				},
				"parentName": "NewName",
				"propertyName": "menuItems",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "TodayTasks",
				"values": {
					"layoutConfig": {
						"column": 3,
						"row": 1,
						"colSpan": 5,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(TodayTasksCaption)#",
					"color": "default",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.OpenTodayTasks"
					},
					"clickMode": "default"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TodayEvents",
				"values": {
					"layoutConfig": {
						"column": 8,
						"row": 1,
						"colSpan": 5,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(TodayEventsCaption)#",
					"color": "default",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.OpenTodayEvents"
					},
					"clickMode": "default"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NewDoc",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 1,
						"row": 2
					},
					"type": "crt.Button",
					"caption": "#ResourceString(NewDocCaption)#",
					"color": "primary",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clicked": {},
					"clickMode": "menu",
					"menuItems": []
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Contract",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(ContractCaption)#",
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "ContractModalModule",
							"heightPixels": 414
						}
					}
				},
				"parentName": "NewDoc",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MandateContract",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MandateContractCaption)#",
					"items": [],
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "MandateContractModalModule",
							"heightPixels": 364
						}
					}
				},
				"parentName": "NewDoc",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Offer",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(OfferCaption)#",
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "OfferModalModule",
							"heightPixels": 364
						}
					}
				},
				"parentName": "NewDoc",
				"propertyName": "menuItems",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Opportunity",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(OpportunityCaption)#",
					"items": [],
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "OpportunityModalModule",
							"heightPixels": 364
						}
					}
				},
				"parentName": "NewDoc",
				"propertyName": "menuItems",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DataGrid_3nartl9",
				"values": {
					"type": "crt.DataGrid",
					"items": "$DataGrid_3nartl9",
					"primaryColumnName": "DataGrid_3nartl9DS_Id",
					"layoutConfig": {
						"column": 3,
						"row": 2,
						"colSpan": 5,
						"rowSpan": 6
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "DataGrid_s2l8tqc",
				"values": {
					"type": "crt.DataGrid",
					"items": "$DataGrid_s2l8tqc",
					"primaryColumnName": "DataGrid_s2l8tqcDS_Id",
					"columns": [
						{
							"id": "c18b6bae-43fa-c83e-d628-d7ef10f672e2",
							"code": "DataGrid_s2l8tqcDS_NoteworthyEventsStatus",
							"caption": "#ResourceString(DataGrid_s2l8tqcDS_NoteworthyEventsStatus)#",
							"dataValueType": 10,
							"sticky": true
						},
						{
							"id": "148c0f1d-487a-9ee3-2549-f9864ba90cd0",
							"code": "DataGrid_s2l8tqcDS_Date",
							"caption": "#ResourceString(DataGrid_s2l8tqcDS_Date)#",
							"dataValueType": 8,
							"sticky": true
						},
						{
							"id": "14283150-e8de-f02c-512a-8a4f1c8973fb",
							"code": "DataGrid_s2l8tqcDS_Contact",
							"caption": "#ResourceString(DataGrid_s2l8tqcDS_Contact)#",
							"dataValueType": 10,
							"sticky": true
						}
					],
					"layoutConfig": {
						"column": 8,
						"row": 2,
						"colSpan": 5,
						"rowSpan": 6
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "NewTask",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 1,
						"row": 3
					},
					"type": "crt.Button",
					"caption": "#ResourceString(NewTaskCaption)#",
					"color": "primary",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clickMode": "menu",
					"menuItems": []
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "NewTaskButton",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_o1wldtg_caption)#",
					"visible": true,
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "TaskModalModule",
							"heightPixels": 594
						}
					},
				},
				"parentName": "NewTask",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NewMeetingButton",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_d1wu9ij_caption)#",
					"visible": true,
					"clicked": {
						"request": "crt.OpenMiniPage",
						"params": {
							"moduleName": "MeetingModalModule",
							"heightPixels": 594
						}
					},
				},
				"parentName": "NewTask",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NewEmail",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 1,
						"row": 4
					},
					"type": "crt.Button",
					"caption": "#ResourceString(NewEmailCaption)#",
					"color": "primary",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.OpenNewEmail"
					},
					"clickMode": "default"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Calendar",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 1,
						"row": 5
					},
					"type": "crt.Button",
					"caption": "#ResourceString(CalendarCaption)#",
					"color": "primary",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.OpenCalendar"
					},
					"clickMode": "default"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "QuantityContracts_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 6
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityContracts_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Contract",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"9a93c106-1df4-457b-978f-6acf730d8957": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Contract"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Activity",
							"attributes": {
								"Title": {
									"path": "Title"
								}
							}
						},
						"text": {
							"template": "#ResourceString(QuantityContracts_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "blue"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "QuantityOpportunities_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 8
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityOpportunities_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Opportunities",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"2d3f104e-2a57-4620-a955-f2eef8908727": {
												"filterType": 4,
												"comparisonType": 4,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Status"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "OpportunitiesStatus",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Close Lost",
																"Id": "fa4b45db-8b33-4c58-af0c-a777b0ada456",
																"value": "fa4b45db-8b33-4c58-af0c-a777b0ada456",
																"displayValue": "Close Lost"
															}
														}
													}
												]
											},
											"1c656c01-6880-469e-9007-c1dedd73bd38": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Opportunities"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(QuantityOpportunities_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "MyEmails",
				"values": {
					"layoutConfig": {
						"column": 3,
						"row": 8,
						"colSpan": 10,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(MyEmailsCaption)#",
					"color": "default",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.OpenMyEmails"
					},
					"clickMode": "default"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "DataGrid_y0yseq7",
				"values": {
					"layoutConfig": {
						"column": 3,
						"row": 9,
						"colSpan": 10,
						"rowSpan": 5
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_y0yseq7",
					"primaryColumnName": "DataGrid_y0yseq7DS_Id",
					"columns": [
						{
							"id": "0a77a9a1-ed6a-528c-89bf-77328a67ae47",
							"code": "DataGrid_y0yseq7DS_Title",
							"caption": "#ResourceString(DataGrid_y0yseq7DS_Title)#",
							"dataValueType": 30
						}
					]
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "QuantityActivity_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 10
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityActivity_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Activity",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"e2c23df1-7005-4592-8b14-94ef8ef1fe1b": {
												"filterType": 4,
												"comparisonType": 4,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Status"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "ActivityStatus",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Canceled",
																"Id": "201cfba8-58e6-df11-971b-001d60e938c6",
																"value": "201cfba8-58e6-df11-971b-001d60e938c6",
																"displayValue": "Canceled"
															}
														}
													},
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Completed",
																"Id": "4bdbb88f-58e6-df11-971b-001d60e938c6",
																"value": "4bdbb88f-58e6-df11-971b-001d60e938c6",
																"displayValue": "Completed"
															}
														}
													}
												]
											},
											"9cbe6dfa-0117-4c20-9ae7-d1ce7a7a16de": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Activity"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(QuantityActivity_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "QuantityContact_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 12
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityContact_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Contact",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"64095b1f-8512-4056-807a-f73c1ca374ec": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Contact"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(QuantityContact_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "blue"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "OpportunitiesAmount_Indicator",
				"values": {
					"layoutConfig": {
						"column": 4,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 14
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(OpportunitiesAmount_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Opportunities",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 2,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "OpportunityAmount"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"d757e78e-820c-4bb3-be5b-08e31885338f": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Opportunities"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 2,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(OpportunitiesAmount_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "coral"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "QuantityProposals_Indicator",
				"values": {
					"layoutConfig": {
						"column": 7,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 14
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityProposals_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Proposal",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"b36e5d8d-5cd8-4283-bb8c-5ca7293a680c": {
												"filterType": 4,
												"comparisonType": 4,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Status"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "ProposalStatus",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Contract received",
																"Id": "4237f882-fd22-47a7-843f-2d862ea18214",
																"value": "4237f882-fd22-47a7-843f-2d862ea18214",
																"displayValue": "Contract received"
															}
														}
													}
												]
											},
											"ebf8922a-a46e-45fe-a6d1-20acde0a99b0": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Proposal"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(QuantityProposals_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "coral"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "ProposalsAmount_Indicator",
				"values": {
					"layoutConfig": {
						"column": 10,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 14
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(ProposalsAmount_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Proposal",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 2,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Total"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"514019d7-376c-4516-a824-64bbde1a4614": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Proposal"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 2,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(ProposalsAmount_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "coral"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 17
			},
			{
				"operation": "insert",
				"name": "AmmounPremium_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 14,
						"colSpan": 3,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(AmmounPremium_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Contract",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 2,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Premium"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"61e00114-aa89-46ec-b1b3-4674add9dee2": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Contract"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 2,
								"thousandSeparator": ","
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Activity",
							"attributes": {
								"Title": {
									"path": "Title"
								}
							}
						},
						"text": {
							"template": "#ResourceString(AmmounPremium_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "coral"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 18
			},
			{
				"operation": "insert",
				"name": "MyMeetings_Indicator",
				"values": {
					"layoutConfig": {
						"column": 4,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 16
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(MyMeetings_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Activity",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"873e8d92-22df-450c-8f3a-2bb565a0bb3b": {
												"items": {
													"e60c5ada-6cd9-44f6-8e74-618eeafddee2": {
														"filterType": 1,
														"comparisonType": 3,
														"isEnabled": true,
														"trimDateTimeParameterToDate": true,
														"leftExpression": {
															"expressionType": 0,
															"columnPath": "StartDate"
														},
														"isAggregative": false,
														"dataValueType": 7,
														"rightExpression": {
															"expressionType": 1,
															"functionType": 1,
															"macrosType": 7
														}
													},
													"1ded516c-801c-4216-896b-df5074c21ee5": {
														"filterType": 1,
														"comparisonType": 3,
														"isEnabled": true,
														"trimDateTimeParameterToDate": true,
														"leftExpression": {
															"expressionType": 0,
															"columnPath": "StartDate"
														},
														"isAggregative": false,
														"dataValueType": 7,
														"rightExpression": {
															"expressionType": 1,
															"functionType": 1,
															"macrosType": 8
														}
													}
												},
												"logicalOperation": 0,
												"isEnabled": true,
												"filterType": 6,
												"rootSchemaName": "Activity",
												"key": "873e8d92-22df-450c-8f3a-2bb565a0bb3b"
											},
											"91e57cea-a7f8-4cc6-9307-9fb97b030c85": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Activity"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(MyMeetings_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-green"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 19
			},
			{
				"operation": "insert",
				"name": "NoteworthyEvents_Indicator",
				"values": {
					"layoutConfig": {
						"column": 7,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 16
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(NoteworthyEvents_IndicatorTitle)#",
						"data": {
							"providing": {
								"schemaName": "VwAnniversary",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"3ca56601-f67d-4b74-ad3f-67be5bdfbe19": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": true,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Date"
												},
												"isAggregative": false,
												"dataValueType": 8,
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 7
												}
											},
											"9ad4a7e5-a59a-4d66-b809-9f9ef7c8b0c4": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": true,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Date"
												},
												"isAggregative": false,
												"dataValueType": 8,
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 8
												}
											}
										},
										"logicalOperation": 1,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "VwAnniversary"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(NoteworthyEvents_IndicatorTemplate)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-green"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 20
			},
			{
				"operation": "insert",
				"name": "AmountACQ_Indicator",
				"values": {
					"layoutConfig": {
						"column": 10,
						"row": 16,
						"colSpan": 3,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(AmountACQ_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Contract",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 2,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Premium"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"3e8b7e4f-00b7-47e7-a646-fef9e7eaf513": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "CommissioningType"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "CommissioningType",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "ACQ",
																"Id": "6b87328b-acd5-428c-a6d0-e8bbc6af5db6",
																"value": "6b87328b-acd5-428c-a6d0-e8bbc6af5db6",
																"displayValue": "ACQ"
															}
														}
													}
												]
											},
											"2e409818-75f7-4472-b362-d2c2f0cc9980": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Contract"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 2,
								"thousandSeparator": ","
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Activity",
							"attributes": {
								"Title": {
									"path": "Title"
								}
							}
						},
						"text": {
							"template": "#ResourceString(AmountACQ_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "light-green"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"dragging": false,
					"currentLayoutConfig": {
						"column": 7,
						"row": 16,
						"rowSpan": 2,
						"colSpan": 3
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 21
			},
			{
				"operation": "insert",
				"name": "NewSOG_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 16
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(NewSOG_IndicatorTitle)#",
						"data": {
							"providing": {
								"schemaName": "SOGCPublication",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"f6bdfdc2-b22c-4e84-90bd-79006ed7581b": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Account.Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "SOGCPublication"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(NewSOG_IndicatorTemplate)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-green"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 22
			},
			{
				"operation": "insert",
				"name": "Claims_Indicator",
				"values": {
					"layoutConfig": {
						"column": 4,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 18
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(Claims_IndicatorTitle)#",
						"data": {
							"providing": {
								"schemaName": "Claim",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"f67f2b4d-6e3f-4c19-ac9b-c9eb994dcb31": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Claim"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(Claims_IndicatorTemplate)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 23
			},
			{
				"operation": "insert",
				"name": "QuantityClient_Indicator",
				"values": {
					"layoutConfig": {
						"column": 7,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 18
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityClient_IndicatorTitle)#",
						"data": {
							"providing": {
								"schemaName": "Client",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"ab826d30-3ffc-4d61-bd5a-9d1faeb84ae7": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Client"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(QuantityClient_IndicatorTemplate)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 24
			},
			{
				"operation": "insert",
				"name": "AmountCOU_Indicator",
				"values": {
					"layoutConfig": {
						"column": 10,
						"row": 18,
						"colSpan": 3,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(AmountCOU_Indicator_title)#",
						"data": {
							"providing": {
								"schemaName": "Contract",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 2,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Premium"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"0154f943-e05a-43b2-9db7-ee8f4e217134": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "CommissioningType"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "CommissioningType",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "COU",
																"Id": "430e1ee6-8ed6-4756-bde1-8269b27e8558",
																"value": "430e1ee6-8ed6-4756-bde1-8269b27e8558",
																"displayValue": "COU"
															}
														}
													}
												]
											},
											"b34b46e9-e93e-4540-9544-10b6d700aa2f": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Contract"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(AmountCOU_Indicator_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 25
			},
			{
				"operation": "insert",
				"name": "QuantityAccounts_Indicator",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 3,
						"rowSpan": 2,
						"row": 18
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(QuantityAccounts_IndicatorTitle)#",
						"data": {
							"providing": {
								"schemaName": "Account",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {
											"dde77175-3ffa-48be-81a1-80e1e7870f4c": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "Owner"
												},
												"isAggregative": false,
												"dataValueType": 0,
												"referenceSchemaName": "Contact",
												"rightExpression": {
													"expressionType": 1,
													"functionType": 1,
													"macrosType": 2
												}
											}
										},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Account"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ".",
								"decimalPrecision": 0,
								"thousandSeparator": ","
							}
						},
						"text": {
							"template": "#ResourceString(QuantityAccounts_IndicatorTemplate)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 26
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"DataGrid_692k750": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_692k750DS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_692k750_PredefinedFilter"
							}
						],
						"sortingConfig": {
							"default": [
								{
									"direction": "desc",
									"columnName": "Title"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_692k750DS_Title": {
								"modelConfig": {
									"path": "DataGrid_692k750DS.Title"
								}
							},
							"DataGrid_692k750DS_Id": {
								"modelConfig": {
									"path": "DataGrid_692k750DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_692k750_PredefinedFilter": {
					"value": {
						"items": {
							"d2532844-9168-4e28-bdd5-769886a32e39": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Owner"
								},
								"isAggregative": false,
								"dataValueType": 0,
								"referenceSchemaName": "Contact",
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 2
								}
							},
							"d6e8a76c-e44a-4525-ae7c-d448b49b4b15": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": true,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "StartDate"
								},
								"isAggregative": false,
								"dataValueType": 7,
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 4
								}
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_lrc4rfu": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_lrc4rfuDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_lrc4rfu_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_lrc4rfuDS_TypeNoteworthyEvent": {
								"modelConfig": {
									"path": "DataGrid_lrc4rfuDS.TypeNoteworthyEvent"
								}
							},
							"DataGrid_lrc4rfuDS_Id": {
								"modelConfig": {
									"path": "DataGrid_lrc4rfuDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_lrc4rfu_PredefinedFilter": {
					"value": {
						"items": {
							"74d5c9f9-685b-4376-8146-9b4c135d98f0": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Contact.Owner"
								},
								"isAggregative": false,
								"dataValueType": 0,
								"referenceSchemaName": "Contact",
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 2
								}
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "BaseNoteworthyEvent"
					}
				},
				"DataGrid_3nartl9": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_3nartl9DS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_3nartl9_PredefinedFilter"
							}
						],
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "DueDate"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_3nartl9DS_Title": {
								"modelConfig": {
									"path": "DataGrid_3nartl9DS.Title"
								}
							},
							"DataGrid_3nartl9DS_StartDate": {
								"modelConfig": {
									"path": "DataGrid_3nartl9DS.StartDate"
								}
							},
							"DataGrid_3nartl9DS_DueDate": {
								"modelConfig": {
									"path": "DataGrid_3nartl9DS.DueDate"
								}
							},
							"DataGrid_3nartl9DS_Id": {
								"modelConfig": {
									"path": "DataGrid_3nartl9DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_3nartl9_PredefinedFilter": {
					"value": {
						"items": {
							"7d99b13c-7062-44ee-aa58-f3041a421d75": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Owner"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "Contact",
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 2
								}
							},
							"77db5a62-24d1-47da-8290-8466c2e5ad56": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": true,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "DueDate"
								},
								"isAggregative": false,
								"dataValueType": 7,
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 7
								}
							},
							"b164a08b-99e0-4e65-a351-57aaa34ba6c5": {
								"filterType": 4,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Status"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "ActivityStatus",
								"rightExpressions": [
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "Not started",
												"Id": "384d4b84-58e6-df11-971b-001d60e938c6",
												"value": "384d4b84-58e6-df11-971b-001d60e938c6",
												"displayValue": "Not started"
											}
										}
									},
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "In progress",
												"Id": "394d4b84-58e6-df11-971b-001d60e938c6",
												"value": "394d4b84-58e6-df11-971b-001d60e938c6",
												"displayValue": "In progress"
											}
										}
									},
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "All day",
												"Id": "74510f0b-f38d-4f00-833b-ee151ff654cd",
												"value": "74510f0b-f38d-4f00-833b-ee151ff654cd",
												"displayValue": "All day"
											}
										}
									}
								]
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_s2l8tqc": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_s2l8tqcDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_s2l8tqc_PredefinedFilter"
							}
						],
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "Contact"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_s2l8tqcDS_NoteworthyEventsStatus": {
								"modelConfig": {
									"path": "DataGrid_s2l8tqcDS.NoteworthyEventsStatus"
								}
							},
							"DataGrid_s2l8tqcDS_Date": {
								"modelConfig": {
									"path": "DataGrid_s2l8tqcDS.Date"
								}
							},
							"DataGrid_s2l8tqcDS_Contact": {
								"modelConfig": {
									"path": "DataGrid_s2l8tqcDS.Contact"
								}
							},
							"DataGrid_s2l8tqcDS_Id": {
								"modelConfig": {
									"path": "DataGrid_s2l8tqcDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_s2l8tqc_PredefinedFilter": {
					"value": {
						"items": {
							"9e4f17b9-7d38-43bf-b2c8-66cf24504fe2": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Owner"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "Contact",
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 2
								}
							},
							"f30f10d0-f664-47dd-b245-a805337ea94a": {
								"filterType": 4,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "NoteworthyEventsStatus"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "NoteworthyEventsStatus",
								"rightExpressions": [
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "2 Weeks Ahead",
												"Id": "d81c8ee7-0204-43a3-9dc7-c4426fb2d24b",
												"value": "d81c8ee7-0204-43a3-9dc7-c4426fb2d24b",
												"displayValue": "2 Weeks Ahead"
											}
										}
									},
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "3 Days Ahead",
												"Id": "3f1e7a70-1958-41c7-929a-9ac198b91dac",
												"value": "3f1e7a70-1958-41c7-929a-9ac198b91dac",
												"displayValue": "3 Days Ahead"
											}
										}
									},
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "Today",
												"Id": "2221527d-5579-430c-a078-d888c45f842c",
												"value": "2221527d-5579-430c-a078-d888c45f842c",
												"displayValue": "Today"
											}
										}
									},
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "3 Days Before",
												"Id": "1d86fed8-431c-4c3f-b318-3ba24a679a79",
												"value": "1d86fed8-431c-4c3f-b318-3ba24a679a79",
												"displayValue": "3 Days Before"
											}
										}
									}
								]
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "ContactAnniversary"
					}
				},
				"DataGrid_y0yseq7": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_y0yseq7DS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_y0yseq7_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_y0yseq7DS_Title": {
								"modelConfig": {
									"path": "DataGrid_y0yseq7DS.Title"
								}
							},
							"DataGrid_y0yseq7DS_Id": {
								"modelConfig": {
									"path": "DataGrid_y0yseq7DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_2op7wp5": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_2op7wp5DS"
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_2op7wp5DS_EmailTitle": {
								"modelConfig": {
									"path": "DataGrid_2op7wp5DS.EmailTitle"
								}
							},
							"DataGrid_2op7wp5DS_Id": {
								"modelConfig": {
									"path": "DataGrid_2op7wp5DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_y0yseq7_PredefinedFilter": {
					"value": {
						"items": {
							"c7c30102-8276-4fcd-8b88-8f73c98d45ac": {
								"filterType": 4,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Type"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "ActivityType",
								"rightExpressions": [
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "Email",
												"Id": "e2831dec-cfc0-df11-b00f-001d60e938c6",
												"value": "e2831dec-cfc0-df11-b00f-001d60e938c6",
												"displayValue": "Email"
											}
										}
									}
								]
							},
							"c67cd71f-b42d-4142-8256-bf4df68c48b1": {
								"filterType": 4,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "ActivityCategory"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "ActivityCategory",
								"rightExpressions": [
									{
										"expressionType": 2,
										"parameter": {
											"dataValueType": 10,
											"value": {
												"Name": "Email",
												"Id": "8038a396-7825-e011-8165-00155d043204",
												"value": "8038a396-7825-e011-8165-00155d043204",
												"displayValue": "Email"
											}
										}
									}
								]
							},
							"f27503e6-f501-4950-a3b0-6d156c39b60b": {
								"filterType": 1,
								"comparisonType": 3,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Owner"
								},
								"isAggregative": false,
								"dataValueType": 0,
								"referenceSchemaName": "Contact",
								"rightExpression": {
									"expressionType": 1,
									"functionType": 1,
									"macrosType": 2
								}
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_d8ivala": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_d8ivalaDS"
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_d8ivalaDS_Title": {
								"modelConfig": {
									"path": "DataGrid_d8ivalaDS.Title"
								}
							},
							"DataGrid_d8ivalaDS_Id": {
								"modelConfig": {
									"path": "DataGrid_d8ivalaDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_m5o8v2k": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_m5o8v2kDS",
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "Name"
								}
							]
						}
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_m5o8v2kDS_Name": {
								"modelConfig": {
									"path": "DataGrid_m5o8v2kDS.Name"
								}
							},
							"DataGrid_m5o8v2kDS_Id": {
								"modelConfig": {
									"path": "DataGrid_m5o8v2kDS.Id"
								}
							}
						}
					}
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"DataGrid_692k750DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Activity",
						"attributes": {
							"Title": {
								"path": "Title"
							}
						}
					}
				},
				"DataGrid_lrc4rfuDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "BaseNoteworthyEvent",
						"attributes": {
							"TypeNoteworthyEvent": {
								"path": "TypeNoteworthyEvent"
							}
						}
					}
				},
				"DataGrid_3nartl9DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Activity",
						"attributes": {
							"Title": {
								"path": "Title"
							},
							"StartDate": {
								"path": "StartDate"
							},
							"DueDate": {
								"path": "DueDate"
							}
						}
					}
				},
				"DataGrid_s2l8tqcDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "ContactAnniversary",
						"attributes": {
							"NoteworthyEventsStatus": {
								"path": "NoteworthyEventsStatus"
							},
							"Date": {
								"path": "Date"
							},
							"Contact": {
								"path": "Contact"
							}
						}
					}
				},
				"DataGrid_y0yseq7DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Activity",
						"attributes": {
							"Title": {
								"path": "Title"
							}
						}
					}
				},
				"DataGrid_2op7wp5DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Mail",
						"attributes": {
							"EmailTitle": {
								"path": "EmailTitle"
							}
						}
					}
				},
				"DataGrid_d8ivalaDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Activity",
						"attributes": {
							"Title": {
								"path": "Title"
							}
						}
					}
				},
				"DataGrid_m5o8v2kDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "ContactAnniversary",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.LoadDataRequest",
				handler: async (request, next) => {
					setTimeout(() => {
						changeLinksInRegistry()
					}, 2000);

					return next?.handle(request);

					function changeLinksInRegistry() {
						const myEmails_Email = document.querySelectorAll('td[class="mat-cell cdk-cell crt-data-table-cell-container cdk-column-50ee821f-a091-0ae8-41d1-534c2f7ab11b mat-column-50ee821f-a091-0ae8-41d1-534c2f7ab11b cdk-column-DataGrid_y0yseq7DS_Title ng-star-inserted"]');
						const todayTasks_Email = document.querySelectorAll('td[class="mat-cell cdk-cell crt-data-table-cell-container cdk-column-c262ba50-73ef-f716-c67c-86c5aa7a0c07 mat-column-c262ba50-73ef-f716-c67c-86c5aa7a0c07 cdk-column-DataGrid_3nartl9DS_Title ng-star-inserted"]');
						const registryBody = [myEmails_Email, todayTasks_Email];

						registryBody.forEach(function (registryLinks) {
							registryLinks.forEach(function (divLink) {
								var cloneDivLink = divLink.cloneNode(true);
								const cloneLink = cloneDivLink.querySelector('a[class="crt-link"]');
								cloneLink.href = cloneLink.href.replace("EmailPageV2", "MailPage");
								divLink.parentNode.replaceChild(cloneDivLink, divLink);
							});
						});
					}
				},
			},
			{
				request: "crt.OpenNewEmail",
				handler: async (request, next) => {
					const former = "CardModuleV2/MailPage/new";
					location.hash = Ext.String.format(former);
					return next?.handle(request);
				}
			},
			{
				request: "crt.OpenCalendar",
				handler: async (request, next) => {
					const former = "SectionModuleV2/ActivitySectionV2/Calendar";
					location.hash = Ext.String.format(former);
					return next?.handle(request);
				}
			},
			{
				request: "crt.OpenTodayTasks",
				handler: async (request, next) => {
					const former = "SectionModuleV2/ActivitySectionV2/TodayTasks";
					location.hash = Ext.String.format(former);
					return next?.handle(request);
				}
			},
			{
				request: "crt.OpenTodayEvents",
				handler: async (request, next) => {
					const former = "SectionModuleV2/ContactAnniversaryde3e18b8Section/TodayEvents";
					location.hash = Ext.String.format(former);
					return next?.handle(request);
				}
			},
			{
				request: "crt.OpenMyEmails",
				handler: async (request, next) => {
					const former = "SectionModuleV2/MailSection/MyEmails";
					location.hash = Ext.String.format(former);
					return next?.handle(request);
				}
			},
			{
				request: "crt.OpenMiniPage",
				handler: async (request, next) => {
					const sandbox = Sandbox.prototype;
					if (!request.moduleName) { console.error("need moduleName on crt.OpenMiniPage request"); return next?.handle(request); }
					if (!request.heightPixels) request.heightPixels = 584;
					if (!request.widthPixels) request.widthPixels = 424;

					var config = {
						heightPixels: request.heightPixels,
						widthPixels: request.widthPixels
					};
					var moduleName = request.moduleName;
					var moduleId = sandbox.id + "_" + moduleName;
					var renderTo = ModalBox.show(config, function (config) {
						sandbox.unloadModule(moduleId, renderTo);
					});
					sandbox.loadModule(moduleName, {
						id: moduleId,
						renderTo: renderTo
					});


					const myEmails = sdk.HandlerChainService.instance;
					await myEmails.process({
						type: 'crt.LoadDataRequest',
						"config": {
							"loadType": "reload"
						},
						"dataSourceName": "DataGrid_s2l8tqcDS",
						$context: request.$context
					});
					const todayEvents = sdk.HandlerChainService.instance;
					await todayEvents.process({
						type: 'crt.LoadDataRequest',
						"config": {
							"loadType": "reload"
						},
						"dataSourceName": "DataGrid_3nartl9DS",
						$context: request.$context
					});
					const todayTasks = sdk.HandlerChainService.instance;
					await todayTasks.process({
						type: 'crt.LoadDataRequest',
						"config": {
							"loadType": "reload"
						},
						"dataSourceName": "DataGrid_y0yseq7DS",
						$context: request.$context
					});
					// TO DO hide sdk-overlay or silent click on void
					//var element = document.getElementsByClassName("cdk-overlay-backdrop");
					//element[0].remove();
					//element = document.getElementsByClassName("cdk-overlay-connected-position-bounding-box");
					//element[0].remove();
					return next?.handle(request);
				}
			},
			{

            }
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});