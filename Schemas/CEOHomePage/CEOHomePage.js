define("CEOHomePage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "insert",
				"name": "IndicatorWidget_vh0tltt",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 4,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_vh0tltt_title)#",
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
											"961c01fe-4b17-4276-a759-085361350cfb": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "ManagedFDL"
												},
												"isAggregative": false,
												"dataValueType": 12,
												"rightExpression": {
													"expressionType": 2,
													"parameter": {
														"dataValueType": 12,
														"value": true
													}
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
							"template": "#ResourceString(IndicatorWidget_vh0tltt_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_2tzz3oo",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_2tzz3oo_title)#",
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
											"c04dc914-e7c2-4ab5-be3e-7a85308b4138": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Gonzalez René",
																"Id": "5fdac12b-7884-4ef7-962a-951e5f04a917",
																"value": "5fdac12b-7884-4ef7-962a-951e5f04a917",
																"displayValue": "Gonzalez René"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_2tzz3oo_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_lpou2pm",
				"values": {
					"layoutConfig": {
						"column": 9,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_lpou2pm_title)#",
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
											"6f3a3ad2-156d-463b-bcfb-64056210176d": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Grillo Domenico",
																"Id": "839a5bb8-2626-4d23-bd0d-67ed3839c8c2",
																"value": "839a5bb8-2626-4d23-bd0d-67ed3839c8c2",
																"displayValue": "Grillo Domenico"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_lpou2pm_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_32jvacd",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 3
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_32jvacd_title)#",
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
											"e3182727-cf00-452d-9ee9-b086c00db70b": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Cattaneo Valeria",
																"Id": "150fb8b2-a30b-4929-98c1-de76922f7985",
																"value": "150fb8b2-a30b-4929-98c1-de76922f7985",
																"displayValue": "Cattaneo Valeria"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_32jvacd_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_ok579jg",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 3
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_ok579jg_title)#",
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
											"d61bc6d7-d4b0-4016-b44e-5601eb8cb052": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Anastasia",
																"Id": "53ab6215-7e74-45c9-8e98-a93bf024872a",
																"value": "53ab6215-7e74-45c9-8e98-a93bf024872a",
																"displayValue": "Anastasia"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_ok579jg_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_g60uj6m",
				"values": {
					"layoutConfig": {
						"column": 9,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 3
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_g60uj6m_title)#",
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
											"1784e594-796a-4cc7-9665-8ccb510961a9": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Moretti Luca",
																"Id": "ee433b70-1ab3-4b59-8f3e-dc808aca4316",
																"value": "ee433b70-1ab3-4b59-8f3e-dc808aca4316",
																"displayValue": "Moretti Luca"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_g60uj6m_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_e6tgg0e",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 5
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_e6tgg0e_title)#",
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
											"26a3d042-257d-4d6e-bebb-180c1f8330ee": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Demartini Fabio",
																"Id": "7cee6286-de30-47c2-8c5c-8626b9e29688",
																"value": "7cee6286-de30-47c2-8c5c-8626b9e29688",
																"displayValue": "Demartini Fabio"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_e6tgg0e_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_r2b6sq8",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 5
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_r2b6sq8_title)#",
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
											"f92b49d3-c9b2-4022-be3f-6d217dffa2eb": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Fabio Luraschi",
																"Id": "bd8f01e5-6154-4282-b52e-30bd7fd22ccb",
																"value": "bd8f01e5-6154-4282-b52e-30bd7fd22ccb",
																"displayValue": "Fabio Luraschi"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_r2b6sq8_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_qjg73vh",
				"values": {
					"layoutConfig": {
						"column": 9,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 5
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_qjg73vh_title)#",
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
											"f63fc8a0-cdde-46c1-a759-6fbac982e697": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Salvini Marco",
																"Id": "8f2bce49-b725-46ae-a487-caf46131b911",
																"value": "8f2bce49-b725-46ae-a487-caf46131b911",
																"displayValue": "Salvini Marco"
															}
														}
													}
												]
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
							"template": "#ResourceString(IndicatorWidget_qjg73vh_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "orange-red"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_ezdxjoc",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 7,
						"colSpan": 4,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_ezdxjoc_title)#",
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
											"d65f5f1d-7336-4277-bb6b-47811f44e986": {
												"filterType": 1,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "ManagedFDL"
												},
												"isAggregative": false,
												"dataValueType": 12,
												"rightExpression": {
													"expressionType": 2,
													"parameter": {
														"dataValueType": 12,
														"value": true
													}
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_ezdxjoc_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_l79ykm9",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 7
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_l79ykm9_title)#",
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
											"d35a0e61-bc42-43bf-991a-faa7192430d6": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Gonzalez René",
																"Id": "5fdac12b-7884-4ef7-962a-951e5f04a917",
																"value": "5fdac12b-7884-4ef7-962a-951e5f04a917",
																"displayValue": "Gonzalez René"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_l79ykm9_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"dragging": false,
					"currentLayoutConfig": {
						"column": 5,
						"row": 7,
						"rowSpan": 2,
						"colSpan": 4
					}
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_2pi5ppn",
				"values": {
					"layoutConfig": {
						"column": 9,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 7
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_2pi5ppn_title)#",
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
											"8dd78b2e-7d6b-49f2-ac9e-481652abc3ce": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Grillo Domenico",
																"Id": "839a5bb8-2626-4d23-bd0d-67ed3839c8c2",
																"value": "839a5bb8-2626-4d23-bd0d-67ed3839c8c2",
																"displayValue": "Grillo Domenico"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_2pi5ppn_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_iv7iq1p",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 9
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_iv7iq1p_title)#",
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
											"d6c22a97-294a-4242-b613-c6515b5ef133": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Cattaneo Valeria",
																"Id": "150fb8b2-a30b-4929-98c1-de76922f7985",
																"value": "150fb8b2-a30b-4929-98c1-de76922f7985",
																"displayValue": "Cattaneo Valeria"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_iv7iq1p_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_fjd67lo",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 9
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_fjd67lo_title)#",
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
											"e53ceaa2-1937-49e2-a995-c38777f5038d": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Anastasia",
																"Id": "53ab6215-7e74-45c9-8e98-a93bf024872a",
																"value": "53ab6215-7e74-45c9-8e98-a93bf024872a",
																"displayValue": "Anastasia"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_fjd67lo_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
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
				"name": "IndicatorWidget_luyu5gl",
				"values": {
					"layoutConfig": {
						"column": 9,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 9
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_luyu5gl_title)#",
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
											"04ea69dd-3fde-4561-9b67-a2c3489b634d": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Moretti Luca",
																"Id": "ee433b70-1ab3-4b59-8f3e-dc808aca4316",
																"value": "ee433b70-1ab3-4b59-8f3e-dc808aca4316",
																"displayValue": "Moretti Luca"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_luyu5gl_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_1tojlw8",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 11
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_1tojlw8_title)#",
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
											"dccb1913-9e01-47c0-acd5-add7f8e92cad": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Demartini Fabio",
																"Id": "7cee6286-de30-47c2-8c5c-8626b9e29688",
																"value": "7cee6286-de30-47c2-8c5c-8626b9e29688",
																"displayValue": "Demartini Fabio"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_1tojlw8_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_nxl8f7l",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 11
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_nxl8f7l_title)#",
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
											"a6169e37-7eb6-4d9e-a644-cb3476c8b6a5": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Fabio Luraschi",
																"Id": "bd8f01e5-6154-4282-b52e-30bd7fd22ccb",
																"value": "bd8f01e5-6154-4282-b52e-30bd7fd22ccb",
																"displayValue": "Fabio Luraschi"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_nxl8f7l_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 16
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_qefirnl",
				"values": {
					"layoutConfig": {
						"column": 9,
						"colSpan": 4,
						"rowSpan": 2,
						"row": 11
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_qefirnl_title)#",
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
											"b1eac057-2573-4044-8c87-2db9b7df0903": {
												"filterType": 4,
												"comparisonType": 3,
												"isEnabled": true,
												"trimDateTimeParameterToDate": false,
												"leftExpression": {
													"expressionType": 0,
													"columnPath": "BrokerEmployee"
												},
												"isAggregative": false,
												"dataValueType": 10,
												"referenceSchemaName": "Employee",
												"rightExpressions": [
													{
														"expressionType": 2,
														"parameter": {
															"dataValueType": 10,
															"value": {
																"Name": "Salvini Marco",
																"Id": "8f2bce49-b725-46ae-a487-caf46131b911",
																"value": "8f2bce49-b725-46ae-a487-caf46131b911",
																"displayValue": "Salvini Marco"
															}
														}
													}
												]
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
						"text": {
							"template": "#ResourceString(IndicatorWidget_qefirnl_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 17
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});