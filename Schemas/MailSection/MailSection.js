define("MailSection", ["ConfigurationEnums", "MailSectionResources", "FDLCConstants", "EmailConstants", "ConfigurationConstants", "MailSectionGridRowViewModel"],
    function (ConfigurationEnums, resources, constants, EmailConstants, ConfigurationConstants) {
        return {
            entitySchemaName: "Mail",
            messages: {
                "GetIsVisibleEmailPageButtons": {
                    mode: this.Terrasoft.MessageMode.PTP,
                    direction: this.Terrasoft.MessageDirectionType.SUBSCRIBE
                },
            },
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
                },
                "MailboxesCollection": {
                    dataValueType: this.Terrasoft.DataValueType.COLLECTION,
                },
                "MailboxFilterCollection": {
                    dataValueType: this.Terrasoft.DataValueType.COLLECTION
                },
                "Mailbox": {
                    dataValueType: Terrasoft.DataValueType.GUID,
                    value: "00000000-0000-0000-0000-000000000000"
                },
                "MailboxCaption": {
                    dataValueType: Terrasoft.DataValueType.GUID,
                    value: ""
                },
                "ProcessedMailboxFilterCollection": {
                    dataValueType: this.Terrasoft.DataValueType.COLLECTION
                },
                "Processed": {
                    dataValueType: this.Terrasoft.DataValueType.BOOLEAN,
                    value: false
                }
            },
            methods: {
                getGridRowViewModelClassName: function () {
                    return "Terrasoft.MailSectionGridRowViewModel";
                },

                onActiveRowAction: function (buttonTag, primaryColumnValue) {
                    switch (buttonTag) {
                        case "MarkAsProcessed":
                            this.clickMarkAsProcessedButton(primaryColumnValue);
                            break;
                        default:
                            this.callParent(arguments);
                            break;
                    }
                },

                clickMarkAsProcessedButton: function (recordId) {
                    var activityId = this.getGridData()?.get(recordId)?.get("EmailLink")?.value;

                    var updateQuery = Ext.create("Terrasoft.UpdateQuery", { rootSchemaName: "Activity" });

                    var filters = updateQuery.filters;
                    filters.addItem(this.Terrasoft.createColumnFilterWithParameter(
                        this.Terrasoft.ComparisonType.EQUAL, "Id", activityId));

                    updateQuery.setParameterValue("IsNeedProcess", false, this.Terrasoft.DataValueType.BOOLEAN);
                    updateQuery.execute(function (result) {
                        this.loadGridDataRecord(recordId);
                    }, this);
                },

                editRecord: function (primaryColumnValue) {
                    if (this.getEditPages().isEmpty()) {
                        return;
                    }
                    const activeRow = this.getActiveRow(primaryColumnValue);
                    const typeColumnValue = this.getTypeColumnValue(activeRow);
                    const schemaName = this.getEditPageSchemaName(typeColumnValue);
                    this.set("ShowCloseButton", true);
                    this.openCard(schemaName, ConfigurationEnums.CardStateV2.EDIT, activeRow.values.EmailLink.value);
                },

                initAddRecordButtonParameters: function () {
                    let caption = this.get("Resources.Strings.AddRecordButtonCaption");
                    let tag = Terrasoft.GUID_EMPTY;
                    const editPages = this.get("EditPages");
                    const editPagesCount = editPages.getCount();
                    if (editPagesCount === 1) {
                        const entitySchemaName = "Activity";
                        const sectionEntity = Terrasoft.configuration.EntityStructure[entitySchemaName];
                        const multiPageSection = Boolean(sectionEntity && sectionEntity.attribute);
                        const editPage = editPages.getByIndex(0);
                        tag = editPage.get("Tag");
                        if (!multiPageSection) {
                            caption = editPage.get("Caption") || caption;
                        }
                    }
                    this.set("AddRecordButtonCaption", caption);
                    this.set("AddRecordButtonTag", tag);
                },

                init: function () {
                    this.callParent(arguments);
                    
                    this.registerGetIsVisibleEmailPageButtonsHandler();

                    this.set("EmailActionsFilterCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
                    this.set("MailboxFilterCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));
                    this.set("ProcessedMailboxFilterCollection", this.Ext.create("Terrasoft.BaseViewModelCollection"));

                    this.getMailboxes();

                    this.getMailTypeCaption();
                    this.getMailboxCaption();
                    this.getProcessedMailboxCaption();
                },

                registerGetIsVisibleEmailPageButtonsHandler: function () {
                    this.sandbox.subscribe("GetIsVisibleEmailPageButtons", function (config) {
                        this.set(config.key, config.value);
                    }, this);
                },

                getIsReplyButtonVisible: function () {
                    var visible = this.get("IsReplyButtonVisible") || false;
                    return visible && this.isActiveRowEmail();
                },

                getIsSendButtonVisible: function () {
                    var visible = this.get("IsSendButtonVisible") || false;
                    return visible && this.isActiveRowEmail();
                },

                isActiveRowEmail: function () {
                    var activeRowId = this.get("ActiveRow");
                    if (activeRowId) {
                        var gridData = this.getGridData();
                        if (gridData.contains(activeRowId)) {
                            return true;
                        }
                        return false;
                    }
                    return false;
                },

                getMailboxes: function () {
                    var mailboxesESQ = Ext.create("Terrasoft.EntitySchemaQuery", {
                        rootSchemaName: "MailboxSyncSettings"
                    });

                    mailboxesESQ.addColumn("MailboxName");

                    mailboxesESQ.getEntityCollection(function (result) {
                        if (result.success && result?.collection?.collection?.items?.length > 0) {
                            this.set("MailboxesCollection", []);
                            var mailboxes = this.get("MailboxesCollection");

                            mailboxes.push(
                                {
                                    caption: resources.localizableStrings.AllMailboxesButtonCaption,
                                    tag: "00000000-0000-0000-0000-000000000000"
                                }
                            );

                            Terrasoft.each(result.collection.collection.items, function (item) {
                                mailboxes.push({
                                    caption: item.values.MailboxName,
                                    tag: item.values.Id
                                });
                            }, this);

                            this.set("MailboxesCollection", mailboxes);
                        }
                    }, this);
                },

                getMailboxMenuItems: function () {
                    var collection = this.get("MailboxFilterCollection");
                    collection.clear();
                    var maiboxesItemsConfig = this.get("MailboxesCollection");

                    this.Terrasoft.each(maiboxesItemsConfig, function (config) {
                        var mailboxMenuItem = this._getMailboxMenuItem(config);
                        collection.addItem(mailboxMenuItem);
                    }, this);

                    return collection;
                },

                _getMailboxMenuItem: function (config) {
                    var tag = config.tag;
                    var caption = config.caption;
                    var values = {
                        "Id": "type_" + Terrasoft.generateGUID(),
                        "Caption": config.caption,
                        "Tag": tag,
                        "Click": { "bindTo": config.onClick || "onMailboxChange" },
                        "MarkerValue": caption
                    };
                    var imageMethodName = config.imageMethodName || "_getActiveMailboxMenuIcon";
                    values.ImageConfig = this[imageMethodName].call(this, tag);
                    return this.Ext.create("Terrasoft.BaseViewModel", {
                        values: values
                    });
                },

                _getActiveMailboxMenuIcon: function (mailboxId) {
                    return this._getMailboxActiveFilterIcon("Mailbox", mailboxId);
                },

                _getMailboxActiveFilterIcon: function (attributeName, value) {
                    return value === this.get(attributeName) ? this.get("Resources.Images.ActiveMenuIcon") : null;
                },

                getMailboxCaption: function () {
                    return this.get("MailboxesCollection")?.find(mailbox => mailbox?.tag == this.get("Mailbox"))?.caption;
                },

                onMailboxChange: function (value) {
                    this.set("Mailbox", value);
                    this.reloadGridData();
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

                onMailTypeChange: function (value) {
                    this.set("EmailType", value);
                    this.reloadGridData();
                },

                getProcessedMailboxMenuItems: function () {
                    var collection = this.get("ProcessedMailboxFilterCollection");
                    collection.clear();

                    var processedEmailItemsConfigs = [
                        {
                            caption: this.get("Resources.Strings.NotProcessed"),
                            tag: true
                        },
                        {
                            caption: this.get("Resources.Strings.Processed"),
                            tag: false
                        }
                    ];

                    this.Terrasoft.each(processedEmailItemsConfigs, function (config) {
                        var processedEmailMenuItem = this._getProcessedEmailMenuItem(config);
                        collection.addItem(processedEmailMenuItem);
                    }, this);

                    return collection;
                },

                _getProcessedEmailMenuItem: function (config) {
                    var tag = config.tag;
                    var caption = config.caption;
                    var values = {
                        "Id": "type_" + Terrasoft.generateGUID(),
                        "Caption": config.caption,
                        "Tag": tag,
                        "Click": { "bindTo": config.onClick || "onProcessedMailChange" },
                        "MarkerValue": caption
                    };
                    var imageMethodName = config.imageMethodName || "_getProcessedEmailFilterMenuIcon";
                    values.ImageConfig = this[imageMethodName].call(this, tag);
                    return this.Ext.create("Terrasoft.BaseViewModel", {
                        values: values
                    });
                },

                _getProcessedEmailFilterMenuIcon: function (processed) {
                    return this._getProcessedEmailFilterIcon("Processed", processed);
                },

                _getProcessedEmailFilterIcon: function (attributeName, value) {
                    return value === this.get(attributeName) ? this.get("Resources.Images.ActiveMenuIcon") : null;
                },

                getProcessedMailboxCaption: function () {
                    return this.get("Processed") == true
                        ? this.get("Resources.Strings.NotProcessed")
                        : this.get("Resources.Strings.Processed");
                },

                onProcessedMailChange: function (value) {
                    this.set("Processed", value);
                    this.reloadGridData();
                },

                initQueryFilters: function (esq) {
                    var mailboxFilterGroup = this.Ext.create("Terrasoft.FilterGroup");
                    mailboxFilterGroup.Name = "MailboxFilterGroup";
                    mailboxFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.AND;
                    mailboxAddressFilterGroup = this.Ext.create("Terrasoft.FilterGroup");
                    mailboxAddressFilterGroup.Name = "MailboxAddressFilterGroup";
                    mailboxAddressFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                    mailboxFilterGroup.add("ActivityCategoryFilter",
                        esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.EQUAL,
                            "EmailLink.ActivityCategory",
                            constants.ActivityCategory.Email)
                    );

                    mailboxFilterGroup.add("ActivityTypeFilter",
                        esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.EQUAL,
                            "EmailLink.Type",
                            constants.ActivityType.Email)
                    );

                    mailboxFilterGroup.add("ProcessedEmailFilter",
                        esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.EQUAL,
                            "EmailLink.IsNeedProcess",
                            this.get("Processed"))
                    );

                    if (this.get("Mailbox")?.length > 0 &&
                        this.get("Mailbox") != "00000000-0000-0000-0000-000000000000") {
                        mailboxAddressFilterGroup.add("RecipientMailboxFilter",
                            esq.createColumnFilterWithParameter(
                                Terrasoft.ComparisonType.CONTAIN,
                                "EmailLink.Recepient",
                                this.get("MailboxesCollection")?.find(mailbox => mailbox.tag == this.get("Mailbox")).caption)
                        );

                        mailboxAddressFilterGroup.add("SenderMailboxFilter",
                            esq.createColumnFilterWithParameter(
                                Terrasoft.ComparisonType.CONTAIN,
                                "EmailLink.Sender",
                                this.get("MailboxesCollection")?.find(mailbox => mailbox.tag == this.get("Mailbox")).caption)
                        );
                    }

                    if (this.get("EmailType") == EmailConstants.emailType.INCOMING) {
                        var mailboxTypeFilterGroup = this.Ext.create("Terrasoft.FilterGroup");
                        mailboxTypeFilterGroup.Name = "MailboxTypeFilterGroup";
                        mailboxTypeFilterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                        mailboxTypeFilterGroup.add("MessageTypeNullFilter", esq.createColumnIsNullFilter("EmailLink.MessageType"));
                        mailboxTypeFilterGroup.add("MessageTypeIncomingFilter", esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.NOT_EQUAL,
                            "EmailLink.MessageType",
                            EmailConstants.emailType.INCOMING));

                        mailboxFilterGroup.add(mailboxTypeFilterGroup);
                    }
                    else if (this.get("EmailType") == EmailConstants.emailType.DRAFT) {
                        mailboxFilterGroup.add("MessageTypeFilter", esq.createColumnFilterWithParameter(
                            Terrasoft.ComparisonType.NOT_EQUAL,
                            "EmailLink.EmailSendStatus", 
                            ConfigurationConstants.Activity.EmailSendStatus.Sended));
                    }
                    else {
                        mailboxFilterGroup.add("MessageTypeFilter",
                            esq.createColumnFilterWithParameter(
                                Terrasoft.ComparisonType.EQUAL,
                                "EmailLink.MessageType",
                                this.get("EmailType"))
                        );
                    }

                    mailboxFilterGroup.add(mailboxAddressFilterGroup);

                    esq.filters.add(mailboxFilterGroup);

                    this.callParent(arguments);
                },
            },
            diff: /**SCHEMA_DIFF*/[
                {
                    "operation": "insert",
                    "parentName": "CombinedModeActionButtonsCardLeftContainer",
                    "propertyName": "items",
                    "name": "send",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "classes": {
                            "textClass": ["actions-button-margin-right"],
                            "wrapperClass": ["actions-button-margin-right"]
                        },
                        "caption": { "bindTo": "Resources.Strings.SendEmailAction" },
                        "style": Terrasoft.controls.ButtonEnums.style.GREEN,
                        "click": { "bindTo": "onCardAction" },
                        "tag": "checkSenderBeforeSend",
                        "visible": {
                            "bindTo": "getIsSendButtonVisible"
                        }
                    },
                    "index": 0
                },
                {
                    "operation": "insert",
                    "parentName": "CombinedModeActionButtonsCardLeftContainer",
                    "propertyName": "items",
                    "name": "reply",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "caption": { "bindTo": "Resources.Strings.ReplyActionCaption" },
                        "style": Terrasoft.controls.ButtonEnums.style.GREEN,
                        "classes": {
                            "textClass": ["actions-button-margin-right"],
                            "wrapperClass": ["actions-button-margin-right"]
                        },
                        "click": { "bindTo": "onCardAction" },
                        "tag": "replyEmail",
                        "visible": {
                            "bindTo": "getIsReplyButtonVisible"
                        }
                    },
                    "index": 1
                },
                {
                    "operation": "insert",
                    "parentName": "CombinedModeActionButtonsCardLeftContainer",
                    "propertyName": "items",
                    "name": "replyAll",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "caption": { "bindTo": "Resources.Strings.ReplyAllActionCaption" },
                        "style": Terrasoft.controls.ButtonEnums.style.GREEN,
                        "classes": {
                            "textClass": ["actions-button-margin-right"],
                            "wrapperClass": ["actions-button-margin-right"]
                        },
                        "click": { "bindTo": "onCardAction" },
                        "tag": "replyAllEmail",
                        "visible": {
                            "bindTo": "getIsReplyButtonVisible"
                        }
                    },
                    "index": 2
                },
                {
                    "operation": "insert",
                    "name": "MarkAsProcessedButton",
                    "parentName": "DataGrid",
                    "propertyName": "activeRowActions",
                    "values": {
                        "className": "Terrasoft.Button",
                        "caption": resources.localizableStrings.MarkAsProcessedButtonCaption,
                        "style": Terrasoft.controls.ButtonEnums.style.GREEN,
                        "tag": "MarkAsProcessed",
                        "visible": { "bindTo": "checkVisibleMarkAsProcessedButton" }
                    }
                },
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
                },
                {
                    "operation": "insert",
                    "parentName": "SeparateModeActionButtonsContainer",
                    "propertyName": "items",
                    "name": "MailboxFilterButton",
                    "values": {
                        "style": Terrasoft.controls.ButtonEnums.style.DEFAULT,
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "caption": { "bindTo": "getMailboxCaption" },
                        "visible": true,
                        "classes": {
                            "wrapperClass": ["email-type-button-wrapper", "left-button"],
                            "menuClass": ["email-type-button-menu"]
                        },
                        "menu": {
                            "items": { "bindTo": "getMailboxMenuItems" }
                        },
                        "markerValue": "MailboxFilterButton"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "SeparateModeActionButtonsContainer",
                    "propertyName": "items",
                    "name": "ProcessedFilterButton",
                    "values": {
                        "style": Terrasoft.controls.ButtonEnums.style.DEFAULT,
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "caption": { "bindTo": "getProcessedMailboxCaption" },
                        "visible": true,
                        "classes": {
                            "wrapperClass": ["email-type-button-wrapper", "left-button"],
                            "menuClass": ["email-type-button-menu"]
                        },
                        "menu": {
                            "items": { "bindTo": "getProcessedMailboxMenuItems" }
                        },
                        "markerValue": "ProcessedMailboxFilterButton"
                    }
                }
            ]/**SCHEMA_DIFF*/
        };
    }
);
