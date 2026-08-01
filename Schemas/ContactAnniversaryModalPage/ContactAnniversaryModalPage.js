define("ContactAnniversaryModalPage", ["ContactAnniversaryModalPageResources", "BaseModalBoxMiniPage"],
    function () {
        return {
            entitySchemaName: "ContactAnniversary",
            attributes: {
                "MasterRecordId": {
                    "dataValueType": Terrasoft.DataValueType.GUID,
                    "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                },
            },
            messages: {
                "UpdateContactAnniversaryDetail": {
                    mode: Terrasoft.MessageMode.PTP,
                    direction: Terrasoft.MessageDirectionType.PUBLISH
                }
            },
            methods: {
                // @override
                insertBody: function (insert) {
                    this.callParent(arguments);

                    const historyState = this.sandbox.publish("GetHistoryState");
                    const entity = historyState.hash.entityName;
                    if (entity == "AccountPageV2") {
                        insert.setParameterValue("Account", this.get("MasterRecordId"), Terrasoft.DataValueType.GUID);
                    }
                    if (entity == "ContactPageV2") {
                        insert.setParameterValue("Contact", this.get("MasterRecordId"), Terrasoft.DataValueType.GUID);
                    }
                },
                // @override
                getInsertColumns: function () {
                    let array = ["AnniversaryType", "Type", "Day", "Month", "Year", "Date", "AnniversaryType"];
                    return array;
                },
                // @override
                insertExecute: function (response) {
                    if (response.success) {
                        this.sandbox.publish("UpdateContactAnniversaryDetail", {}, ["UpdateContactAnniversaryDetail"]);
                    }
                }
            },
            diff: [
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "AnniversaryType",
                    "values": {
                        "contentType": Terrasoft.ContentType.ENUM,
                        "bindTo": "AnniversaryType"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "Day",
                    "values": {
                        "contentType": Terrasoft.ContentType.ENUM,
                        "bindTo": "Day"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "Month",
                    "values": {
                        "contentType": Terrasoft.ContentType.ENUM,
                        "bindTo": "Month"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "Year",
                    "values": {
                        "bindTo": "Year"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "Date",
                    "values": {
                        "bindTo": "Date"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "AnniversaryType",
                    "values": {
                        "contentType": Terrasoft.ContentType.ENUM,
                        "bindTo": "AnniversaryType"
                    }
                }
            ]
        };
    }
);