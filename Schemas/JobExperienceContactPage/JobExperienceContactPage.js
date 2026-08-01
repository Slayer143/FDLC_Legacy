define("JobExperienceContactPage", ["JobExperienceContactPageResources"], function (resources) {
    return {
        entitySchemaName: "JobExperienceContact",
        attributes: {
            "AccountStatus": {
                "dataValueType": Terrasoft.DataValueType.LOOKUP,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "referenceSchemaName": "AccountStatus"
            },
            "AccountType": {
                "dataValueType": Terrasoft.DataValueType.LOOKUP,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "referenceSchemaName": "AccountType"
            },
            "PrimaryContact": {
                "dataValueType": Terrasoft.DataValueType.LOOKUP,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "referenceSchemaName": "Contact"
            },
            "OwnerContact": {
                "dataValueType": Terrasoft.DataValueType.LOOKUP,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "referenceSchemaName": "Contact"
            },
            "OldId": {
                "dataValueType": Terrasoft.DataValueType.TEXT,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
            },
        },
        modules: /**SCHEMA_MODULES*/{
			"ContactProfile": {
				"config": {
					"schemaName": "ContactProfileSchema",
					"isSchemaConfigInitialized": true,
					"useHistoryState": false,
					"parameters": {
						"viewModelConfig": {
							"masterColumnName": "PrimaryContact",
							"profileColumnName": "Account"
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
        details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "JobExperienceContactFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "JobExperienceContact"
				}
			},
			"JobExperienceDetail": {
				"schemaName": "JobExperienceDetail",
				"entitySchemaName": "JobExperienceContact",
				"filter": {
					"masterColumn": "Account",
					"detailColumn": "Contact.Account"
				}
			},
			"ContactInSOGCPublicationDetail": {
				"schemaName": "ContactInSOGCPublicationDetail",
				"entitySchemaName": "ContactInSOGCPublication",
				"filterMethod": "filterContacts"
			},
			"OpportunitiesDetail361b4e8d": {
				"schemaName": "OpportunitiesDetail",
				"entitySchemaName": "Opportunities",
				"filter": {
					"detailColumn": "NewCustomer",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
        businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
        methods: {
            filterContacts: function () {
                var filterGroup = Terrasoft.createFilterGroup();
                filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;
                filterGroup.add("PublicationAccountIdFilter", Terrasoft.createColumnFilterWithParameter(
                    Terrasoft.ComparisonType.EQUAL,
                    "SOGCPublication.Account",
                    this.get("Account")
                ));

                filterGroup.add("ContactAccountIdFilter", Terrasoft.createColumnFilterWithParameter(
                    Terrasoft.ComparisonType.EQUAL,
                    "[JobExperienceContact:Contact:Contact].Account",
                    this.get("Id")
                ));

                return filterGroup;
            },

            onEntityInitialized: function () {
                this.callParent(arguments);

                if (this.get("Account")?.value) {
                    var accountESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                        rootSchemaName: "Account"
                    });

                    accountESQ.addColumn("Status");
                    accountESQ.addColumn("Type");
                    accountESQ.addColumn("PrimaryContact");
                    accountESQ.addColumn("Owner");
                    accountESQ.addColumn("OldId");

                    accountESQ.getEntity(this.get("Account").value, function (result) {
                        if (result.success) {
                            if (result.entity.values.Status)
                                this.set("AccountStatus", result.entity.values.Status);
                            if (result.entity.values.Type)
                                this.set("AccountType", result.entity.values.Type);
                            if (result.entity.values.PrimaryContact)
                                this.set("PrimaryContact", result.entity.values.PrimaryContact);
                            if (result.entity.values.Owner)
                                this.set("OwnerContact", result.entity.values.Owner);
                            if (result.entity.values.OldId)
                                this.set("OldId", result.entity.values.OldId);
                        }
                    }, this);
                }
            }
        },
        dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
        diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Account",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Account"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AccountStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"caption": {
						"bindTo": "Resources.Strings.AccountStatusCaption"
					},
					"bindTo": "AccountStatus",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "AccountType",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"caption": {
						"bindTo": "Resources.Strings.AccountTypeCaption"
					},
					"bindTo": "AccountType",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "PrimaryContact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"caption": {
						"bindTo": "Resources.Strings.PrimaryContactCaption"
					},
					"bindTo": "PrimaryContact",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "OwnerContact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"caption": {
						"bindTo": "Resources.Strings.OwnerContactCaption"
					},
					"bindTo": "OwnerContact",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "OldId",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"caption": {
						"bindTo": "Resources.Strings.OldIdCaption"
					},
					"bindTo": "OldId",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "ContactProfile",
				"values": {
					"itemType": 4
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EmploymentInfoTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.EmploymentInfoTabLabelTabCaption"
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
				"name": "JobExperienceDetail",
				"values": {
					"itemType": 2
				},
				"parentName": "EmploymentInfoTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ContactInSOGCPublicationDetail",
				"values": {
					"itemType": 2
				},
				"parentName": "EmploymentInfoTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OpportunitiesDetail361b4e8d",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "EmploymentInfoTabLabel",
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
			},
			{
				"operation": "merge",
				"name": "ChangesHistoryTab",
				"values": {
					"order": 3
				}
			}
		]/**SCHEMA_DIFF*/
    };
});
