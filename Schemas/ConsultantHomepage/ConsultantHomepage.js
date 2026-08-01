define("ConsultantHomepage", /**SCHEMA_DEPS*/["sandbox", "ModalBox"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(Sandbox, ModalBox)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "insert",
				"name": "IndicatorWidget_urz1mu7",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_urz1mu7_title)#",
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
											"8a3fe73c-34b5-47f8-b81d-5c4f480beb26": {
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
							"entitySchemaName": "Account",
							"attributes": {
								"Name": {
									"path": "Name"
								},
								"Country": {
									"path": "Country"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_urz1mu7_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_fty8jqc",
				"values": {
					"layoutConfig": {
						"column": 3,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_fty8jqc_title)#",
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
											"e59a4ffc-9b2a-4a08-8f2c-10c40b498db7": {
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
						"dataSourceConfig": {
							"entitySchemaName": "Account",
							"attributes": {
								"Name": {
									"path": "Name"
								},
								"Country": {
									"path": "Country"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_fty8jqc_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_s0zr7ao",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_s0zr7ao_title)#",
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
											"9381da77-f7e5-42ff-89f4-97113f381b9f": {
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
							"template": "#ResourceString(IndicatorWidget_s0zr7ao_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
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
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Button_i2u3019",
				"values": {
					"layoutConfig": {
						"column": 7,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_i2u3019_caption)#",
					"color": "accent",
					"disabled": false,
					"size": "extra-large",
					"iconPosition": "left-icon",
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "Activity"
						}
					},
					"clickMode": "default",
					"icon": "settings-button-icon"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GridContainer_nk5gobe",
				"values": {
					"layoutConfig": {
						"column": 9,
						"row": 1,
						"colSpan": 4,
						"rowSpan": 10
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Label_truvani",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_truvani_caption)#",
					"labelType": "headline-1",
					"labelThickness": "light",
					"labelEllipsis": false,
					"labelColor": "#757575",
					"labelBackgroundColor": "TRANSPARENT",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_nk5gobe",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_slljkrt",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 21
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_slljkrt",
					"primaryColumnName": "DataGrid_slljkrtDS_Id",
					"columns": [
						{
							"id": "306e399a-94db-caf7-1442-608624c7cc6c",
							"code": "DataGrid_slljkrtDS_Title",
							"caption": "#ResourceString(DataGrid_slljkrtDS_Title)#",
							"dataValueType": 30
						}
					]
				},
				"parentName": "GridContainer_nk5gobe",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Button_xta655h",
				"values": {
					"layoutConfig": {
						"column": 7,
						"colSpan": 2,
						"rowSpan": 1,
						"row": 2
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_xta655h_caption)#",
					"color": "accent",
					"disabled": false,
					"size": "extra-large",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.OpenContactMiniPage"
					},
					"clickMode": "default"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "TabPanel_rrbjbmm",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 8,
						"rowSpan": 3,
						"row": 3
					},
					"type": "crt.TabPanel",
					"items": [],
					"styleType": "fullyColored",
					"bodyBackgroundColor": "#FFFFFF",
					"tabTitleColor": "foreground-500",
					"selectedTabTitleColor": "label-500",
					"headerBackgroundColor": "crt-color-celestial-blue",
					"underlineSelectedTabColor": "auto"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "TabContainer_e8unmui",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_e8unmui_caption)#",
					"iconPosition": "left-icon",
					"icon": "task-tab-icon"
				},
				"parentName": "TabPanel_rrbjbmm",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_wk3egrt",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					}
				},
				"parentName": "TabContainer_e8unmui",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_zz2epck",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 4
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_zz2epck",
					"primaryColumnName": "DataGrid_zz2epckDS_Id",
					"columns": [
						{
							"id": "6374e94f-7455-d8b2-0b47-b8abe8e9f294",
							"code": "DataGrid_zz2epckDS_Title",
							"caption": "#ResourceString(DataGrid_zz2epckDS_Title)#",
							"dataValueType": 30
						}
					]
				},
				"parentName": "GridContainer_wk3egrt",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabContainer_7c3cdtc",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_7c3cdtc_caption)#",
					"iconPosition": "left-icon",
					"icon": "star-tab-icon"
				},
				"parentName": "TabPanel_rrbjbmm",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_1ru0kuf",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "small",
						"right": "none",
						"bottom": "small",
						"left": "none"
					}
				},
				"parentName": "TabContainer_7c3cdtc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_7ez0wqs",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 4
					},
					"items": "$DataGrid_7ez0wqs",
					"primaryColumnName": "DataGrid_7ez0wqsDS_Id",
					"columns": [
						{
							"id": "c6bc1dfb-3cb1-3532-237c-b297f913fdf3",
							"code": "DataGrid_7ez0wqsDS_Title",
							"caption": "#ResourceString(DataGrid_7ez0wqsDS_Title)#",
							"dataValueType": 30
						}
					]
				},
				"parentName": "GridContainer_1ru0kuf",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabPanel_wogyi4o",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 6,
						"colSpan": 8,
						"rowSpan": 4
					},
					"type": "crt.TabPanel",
					"items": [],
					"styleType": "fullyColored",
					"bodyBackgroundColor": "primary-contrast-500",
					"tabTitleColor": "auto",
					"selectedTabTitleColor": "auto",
					"headerBackgroundColor": "auto",
					"underlineSelectedTabColor": "auto"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "TabContainer_9s3y72d",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_9s3y72d_caption)#",
					"iconPosition": "only-text"
				},
				"parentName": "TabPanel_wogyi4o",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_d3eyize",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "small",
						"right": "none",
						"bottom": "small",
						"left": "none"
					}
				},
				"parentName": "TabContainer_9s3y72d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_orheg0f",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 4
					},
					"items": "$DataGrid_orheg0f",
					"primaryColumnName": "DataGrid_orheg0fDS_Id",
					"columns": [
						{
							"id": "b8788f2b-f2a4-9148-3228-0bff272a0008",
							"code": "DataGrid_orheg0fDS_Number",
							"caption": "#ResourceString(DataGrid_orheg0fDS_Number)#",
							"dataValueType": 28
						},
						{
							"id": "bc6111e5-731b-7469-9177-eb9a9d0bb378",
							"code": "DataGrid_orheg0fDS_Account",
							"caption": "#ResourceString(DataGrid_orheg0fDS_Account)#",
							"dataValueType": 10
						},
						{
							"id": "09e27b81-bb6b-3f2b-0390-21a66ffd6e7d",
							"code": "DataGrid_orheg0fDS_Amount",
							"caption": "#ResourceString(DataGrid_orheg0fDS_Amount)#",
							"dataValueType": 6
						}
					]
				},
				"parentName": "GridContainer_d3eyize",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabContainer_d8lumts",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_d8lumts_caption)#",
					"iconPosition": "only-text"
				},
				"parentName": "TabPanel_wogyi4o",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_hmxw0b3",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					}
				},
				"parentName": "TabContainer_d8lumts",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_ioh6b00",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 4
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_ioh6b00",
					"primaryColumnName": "DataGrid_ioh6b00DS_Id",
					"columns": [
						{
							"id": "fc8d959f-8108-2e98-8dfc-a424a5e1251e",
							"code": "DataGrid_ioh6b00DS_Name",
							"caption": "#ResourceString(DataGrid_ioh6b00DS_Name)#",
							"dataValueType": 28
						},
						{
							"id": "606ffbfc-a89c-7b5b-4685-3844c5245c63",
							"code": "DataGrid_ioh6b00DS_Name",
							"caption": "#ResourceString(DataGrid_ioh6b00DS_Name)#",
							"dataValueType": 28
						},
						{
							"id": "bf4e5f48-00d7-a958-34c5-2ca01dd8eb75",
							"code": "DataGrid_ioh6b00DS_Country",
							"caption": "#ResourceString(DataGrid_ioh6b00DS_Country)#",
							"dataValueType": 10
						}
					]
				},
				"parentName": "GridContainer_hmxw0b3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_rfe8axw",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 10,
						"colSpan": 2,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_rfe8axw_title)#",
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
										"items": {},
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
							"entitySchemaName": "Account",
							"attributes": {
								"Name": {
									"path": "Name"
								},
								"Country": {
									"path": "Country"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_rfe8axw_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "light-blue"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_9wcuzmb",
				"values": {
					"layoutConfig": {
						"column": 3,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 10
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_9wcuzmb_title)#",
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
										"items": {},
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
							"entitySchemaName": "Account",
							"attributes": {
								"Name": {
									"path": "Name"
								},
								"Country": {
									"path": "Country"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_9wcuzmb_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "blue"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_kaxmi91",
				"values": {
					"layoutConfig": {
						"column": 5,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 10
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_kaxmi91_title)#",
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
										"items": {},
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
							"entitySchemaName": "Account",
							"attributes": {
								"Name": {
									"path": "Name"
								},
								"Country": {
									"path": "Country"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_kaxmi91_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "violet"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_r4umitj",
				"values": {
					"layoutConfig": {
						"column": 7,
						"colSpan": 2,
						"rowSpan": 2,
						"row": 10
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_r4umitj_title)#",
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
										"items": {},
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
							"entitySchemaName": "Account",
							"attributes": {
								"Name": {
									"path": "Name"
								},
								"Country": {
									"path": "Country"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_r4umitj_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "medium"
						},
						"layout": {
							"color": "purple"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "Main",
				"propertyName": "items",
				"index": 11
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"DataGrid_ioh6b00": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_ioh6b00DS",
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "Name"
								}
							]
						},
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_ioh6b00_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_ioh6b00DS_Name": {
								"modelConfig": {
									"path": "DataGrid_ioh6b00DS.Name"
								}
							},
							"DataGrid_ioh6b00DS_Country": {
								"modelConfig": {
									"path": "DataGrid_ioh6b00DS.Country"
								}
							},
							"DataGrid_ioh6b00DS_Id": {
								"modelConfig": {
									"path": "DataGrid_ioh6b00DS.Id"
								}
							}
						}
					}
				},
				"DataGrid_orheg0f": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_orheg0fDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_orheg0f_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_orheg0fDS_Number": {
								"modelConfig": {
									"path": "DataGrid_orheg0fDS.Number"
								}
							},
							"DataGrid_orheg0fDS_Account": {
								"modelConfig": {
									"path": "DataGrid_orheg0fDS.Account"
								}
							},
							"DataGrid_orheg0fDS_Amount": {
								"modelConfig": {
									"path": "DataGrid_orheg0fDS.Amount"
								}
							},
							"DataGrid_orheg0fDS_Id": {
								"modelConfig": {
									"path": "DataGrid_orheg0fDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_7ez0wqs": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_7ez0wqsDS",
						"sortingConfig": {
							"default": [
								{
									"direction": "asc",
									"columnName": "Account"
								}
							]
						},
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_7ez0wqs_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_7ez0wqsDS_Title": {
								"modelConfig": {
									"path": "DataGrid_7ez0wqsDS.Title"
								}
							},
							"DataGrid_7ez0wqsDS_Id": {
								"modelConfig": {
									"path": "DataGrid_7ez0wqsDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_zz2epck": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_zz2epckDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_zz2epck_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_zz2epckDS_Title": {
								"modelConfig": {
									"path": "DataGrid_zz2epckDS.Title"
								}
							},
							"DataGrid_zz2epckDS_Id": {
								"modelConfig": {
									"path": "DataGrid_zz2epckDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_zz2epck_PredefinedFilter": {
					"value": {
						"items": {
							"2c4977df-b9ca-431c-b1ea-4dfa8e247f4c": {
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
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_7ez0wqs_PredefinedFilter": {
					"value": {
						"items": {
							"37b3a722-d2d7-44e8-9edb-c0b966518b46": {
								"filterType": 2,
								"comparisonType": 2,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "Owner"
								},
								"isAggregative": false,
								"dataValueType": 10,
								"referenceSchemaName": "Contact",
								"isNull": false
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_a2db0nh": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_a2db0nhDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_a2db0nh_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_a2db0nhDS_Title": {
								"modelConfig": {
									"path": "DataGrid_a2db0nhDS.Title"
								}
							},
							"DataGrid_a2db0nhDS_Id": {
								"modelConfig": {
									"path": "DataGrid_a2db0nhDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_a2db0nh_PredefinedFilter": {
					"value": {
						"items": {
							"b3571366-b2f5-44db-813d-c663d88feb5c": {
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
							"2dc577b4-a772-49e7-bb62-27a5d059b71a": {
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
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_c6cfjjr": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_c6cfjjrDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_c6cfjjr_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_c6cfjjrDS_Name": {
								"modelConfig": {
									"path": "DataGrid_c6cfjjrDS.Name"
								}
							},
							"DataGrid_c6cfjjrDS_Id": {
								"modelConfig": {
									"path": "DataGrid_c6cfjjrDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_c6cfjjr_PredefinedFilter": {
					"value": {
						"items": {
							"891a9d45-d195-448e-a64a-6f3144b736b9": {
								"filterType": 5,
								"comparisonType": 15,
								"isEnabled": true,
								"trimDateTimeParameterToDate": false,
								"leftExpression": {
									"expressionType": 0,
									"columnPath": "[AccountAnniversary:Account].Id"
								},
								"isAggregative": true,
								"dataValueType": 4,
								"subFilters": {
									"items": {},
									"logicalOperation": 0,
									"isEnabled": true,
									"filterType": 6,
									"rootSchemaName": "AccountAnniversary",
									"key": "28c35273-b9cc-48c6-b998-c68bd7a3947c"
								}
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Account"
					}
				},
				"DataGrid_slljkrt": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_slljkrtDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_slljkrt_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_slljkrtDS_Title": {
								"modelConfig": {
									"path": "DataGrid_slljkrtDS.Title"
								}
							},
							"DataGrid_slljkrtDS_Id": {
								"modelConfig": {
									"path": "DataGrid_slljkrtDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_slljkrt_PredefinedFilter": {
					"value": {
						"items": {
							"4b14c444-487c-4b92-a935-13f37aad1873": {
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
							"7ee8fbda-245b-4b0d-8792-17ab840b2ec2": {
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
							}
						},
						"logicalOperation": 0,
						"isEnabled": true,
						"filterType": 6,
						"rootSchemaName": "Activity"
					}
				},
				"DataGrid_orheg0f_PredefinedFilter": {
					"value": {
						"items": {
							"30e7bd84-6c5a-4e7a-8eb2-063bf4a0bd27": {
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
				"DataGrid_ioh6b00_PredefinedFilter": {
					"value": {
						"items": {
							"e9d7843a-7232-4652-86d1-1eaeea2957d6": {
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
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"DataGrid_ioh6b00DS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Account",
						"attributes": {
							"Name": {
								"path": "Name"
							},
							"Country": {
								"path": "Country"
							}
						}
					}
				},
				"DataGrid_orheg0fDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Contract",
						"attributes": {
							"Number": {
								"path": "Number"
							},
							"Account": {
								"path": "Account"
							},
							"Amount": {
								"path": "Amount"
							}
						}
					}
				},
				"DataGrid_7ez0wqsDS": {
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
				"DataGrid_zz2epckDS": {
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
				"DataGrid_a2db0nhDS": {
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
				"DataGrid_c6cfjjrDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Account",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				},
				"DataGrid_slljkrtDS": {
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
				}
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.OpenContactMiniPage",
				handler: async (request) => {
					const sandbox = Sandbox.prototype;

					var config = {
						heightPixels: 350,
						widthPixels: 580
					};

					var moduleName = "ContactModalPageModule";
					var moduleId = sandbox.id + "_" + moduleName;

					var renderTo = ModalBox.show(config, function (config) {
						sandbox.unloadModule(moduleId, renderTo);
					});

					sandbox.loadModule(moduleName, {
						id: moduleId,
						renderTo: renderTo,
						parameters: {
						}
					});
				}
			}
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});