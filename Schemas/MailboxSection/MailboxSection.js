define("MailboxSection", ["MailboxSectionResources", "FDLCConstants", "EmailConstants", "ConfigurationConstants"],
    function (resources, constants, EmailConstants, ConfigurationConstants) {
        return {
            entitySchemaName: "Activity",
            mixins: {},
            attributes: {
                "EmailActionsFilterCollection": {
                    dataValueType: this.Terrasoft.DataValueType.COLLECTION
                },
                "EmailType": {
                    dataValueType: Terrasoft.DataValueType.GUID,
                    value: EmailConstants.emailType.INCOMING
                },
                "EmailTypeCaption": {
                    dataValueType: Terrasoft.DataValueType.GUID,
                    value: EmailConstants.emailType.INCOMING
                }
            },
            messages: {},
            methods: {
                init: function () {
                    this.callParent(arguments);

                    this.set("EmailActionsFilterCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));

                    this.getMailTypeCaption();
                },

                getModuleCaption: function () {
                    return resources.localizableStrings.ModuleHeaderCaption;
                },

                initQueryFilters: function (esq) {
                    var mailboxFilterGroup = this.Ext.create("Terrasoft.FilterGroup");
                    mailboxFilterGroup.Name = "MailboxFilterGroup";
                    mailboxFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;

                    mailboxFilterGroup.add("ActivityCategoryFilter",
                        esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.EQUAL,
                            "ActivityCategory",
                            constants.ActivityCategory.Email)
                    );

                    mailboxFilterGroup.add("ActivityTypeFilter",
                        esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.EQUAL,
                            "Type",
                            constants.ActivityType.Email)
                    );

                    if (this.get("EmailType") == EmailConstants.emailType.INCOMING) {
                        mailboxFilterGroup.add("MessageTypeFilter",
                            esq.createColumnIsNullFilter("MessageType")
                        );
                    }
                    else if (this.get("EmailType") == EmailConstants.emailType.DRAFT) {
                        mailboxFilterGroup.add("MessageTypeFilter",
                            esq.createColumnFilterWithParameter(
                                Terrasoft.ComparisonType.NOT_EQUAL,
                                "Activity.EmailSendStatus",
                                ConfigurationConstants.Activity.EmailSendStatus.Sended)
                        );
                    }
                    else {
                        mailboxFilterGroup.add("MessageTypeFilter",
                            esq.createColumnFilterWithParameter(
                                Terrasoft.ComparisonType.EQUAL,
                                "MessageType",
                                this.get("EmailType"))
                        );
                    }

                    esq.filters.add(mailboxFilterGroup);

                    this.callParent(arguments);
                },

                _getActiveEmailTypeMenuIcon: function (emailTypeId) {
                    return this._getEmailActiveFilterIcon("EmailType", emailTypeId);
                },

                _getEmailActiveFilterIcon: function (attributeName, value) {
                    return value === this.get(attributeName) ? this.get("Resources.Images.ActiveMenuIcon") : null;
                },

                getMailTypeCaption: function () {
                    var emailTypeCaption = this.get("Resources.Strings.IncomingEmail");
                    var emailTypeCaptionGuid = this.get("EmailType");
                    if (emailTypeCaptionGuid === EmailConstants.emailType.OUTGOING)
                        emailTypeCaption = this.get("Resources.Strings.OutgoingEmail");
                    else if (emailTypeCaptionGuid === EmailConstants.emailType.DRAFT) {
                        emailTypeCaption = this.get("Resources.Strings.DraftEmail");
                    }
                    return emailTypeCaption;
                },


                getTypeEmailMenuItems: function () {
                    var collection = this.get("EmailActionsFilterCollection");
                    collection.clear();

                    var emailTypes = EmailConstants.emailType;
                    var emailTypesItemsConfigs = [
                        {
                            caption: this.get("Resources.Strings.IncomingEmail"),
                            tag: emailTypes.INCOMING
                        },
                        {
                            caption: this.get("Resources.Strings.OutgoingEmail"),
                            tag: emailTypes.OUTGOING
                        },
                        {
                            caption: this.get("Resources.Strings.DraftEmail"),
                            tag: emailTypes.DRAFT
                        }
                    ];

                    this.Terrasoft.each(emailTypesItemsConfigs, function (config) {
                        var emailTypeMenuItem = this._getTypeEmailMenuItem(config);
                        collection.addItem(emailTypeMenuItem);
                    }, this);

                    return collection;
                },

                _getTypeEmailMenuItem: function (config) {
                    var tag = config.tag;
                    var caption = config.caption;
                    var values = {
                        "Id": "type_" + Terrasoft.generateGUID(),
                        "Caption": config.caption,
                        "Tag": tag,
                        "Click": { "bindTo": config.onClick || "onMailTypeChange" },
                        "MarkerValue": caption
                    };
                    var imageMethodName = config.imageMethodName || "_getActiveEmailTypeMenuIcon";
                    values.ImageConfig = this[imageMethodName].call(this, tag);
                    return this.Ext.create("Terrasoft.BaseViewModel", {
                        values: values
                    });
                },

                onMailTypeChange: function (value) {
                    this.set("EmailType", value);
                    this.reloadGridData();
                },

                initEditPages: function () {
                    var collection = this.getEditPagesCollection();

                    this.Terrasoft.each(collection, function (item) {
                        if (item.get("Caption") != "E-mail") {
                            collection.remove(item);
                        }
                    });

                    this.set("EditPages", collection);
                }
            },
            diff: /**SCHEMA_DIFF*/[
                {
                    "operation": "insert",
                    "parentName": "SeparateModeActionButtonsContainer",
                    "propertyName": "items",
                    "name": "EmailTypeFilterButton",
                    "values": {
                        "style": Terrasoft.controls.ButtonEnums.style.DEFAULT,
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "caption": { "bindTo": "getMailTypeCaption" },
                        "visible": true,
                        "classes": {
                            "wrapperClass": ["email-type-button-wrapper", "left-button"],
                            "menuClass": ["email-type-button-menu"]
                        },
                        "menu": {
                            "items": { "bindTo": "getTypeEmailMenuItems" }
                        },
                        "markerValue": "EmailTypeFilterButton"
                    }
                }
            ]/**SCHEMA_DIFF*/
        };
    }
);
