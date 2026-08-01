define("ContactPropertyModalPage", ["ContactPropertyModalPageResources", "BaseModalBoxMiniPage", "css!Style"],
    function (resources) {
        return {
            entitySchemaName: "ContactProperty",
            attributes: {
                "MasterRecordId": {
                    "dataValueType": Terrasoft.DataValueType.GUID,
                    "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                }
            },
            messages: {
                "UpdateContactPropertyDetail": {
                    mode: Terrasoft.MessageMode.PTP,
                    direction: Terrasoft.MessageDirectionType.PUBLISH
                }
            },
            methods: {
                getInsertColumns: function () {
                    let array = ["Collective", "OtherProperty"];
                    return array;
                },
                insertBody: function (insert) {
                    this.callParent(arguments);
                    insert.setParameterValue("Contact", this.get("MasterRecordId"), Terrasoft.DataValueType.GUID);
                },
                insertExecute: function (response) {
                    if (response.success) {
                        this.sandbox.publish("UpdateContactPropertyDetail", {}, ["UpdateContactPropertyDetail"]);
                    }
                }
            },
            diff: [
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "Collective",
                    "values": {
                        "bindTo": "Collective"
                    }
                },
                {
                    "operation": "insert",
                    "parentName": "MainContainer",
                    "propertyName": "items",
                    "name": "OtherProperty",
                    "values": {
                        "bindTo": "OtherProperty"
                    }
                }
            ]
        };
    }
);