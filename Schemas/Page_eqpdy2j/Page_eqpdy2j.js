define("Page_eqpdy2j", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "AddButton",
				"values": {
					"size": "large",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "DataTable",
				"values": {
					"columns": [
						{
							"id": "6bbe4ac8-d682-bfcb-51a0-53bcb6a2a9cd",
							"code": "DataTableDS_Name",
							"caption": "#ResourceString(DataTableDS_Name)#",
							"dataValueType": 28
						}
					],
					"features": {
						"editable": true
					},
					"visible": true,
					"primaryColumnName": "DataTableDS_Id"
				}
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"Items": {
					"viewModelConfig": {
						"attributes": {
							"DataTableDS_Name": {
								"modelConfig": {
									"path": "DataTableDS.Name"
								}
							},
							"DataTableDS_Id": {
								"modelConfig": {
									"path": "DataTableDS.Id"
								}
							}
						}
					},
					"modelConfig": {
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "Items_PredefinedFilter"
							}
						],
						"path": "DataTableDS"
					}
				},
				"Items_PredefinedFilter": {
					"value": null
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"OpportunitiesDS": {
					"type": "crt.EntityDataSource",
					"scope": "page",
					"config": {
						"entitySchemaName": "Opportunities"
					}
				},
				"DataTableDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "Opportunities",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				}
			},
			"primaryDataSourceName": "OpportunitiesDS"
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});