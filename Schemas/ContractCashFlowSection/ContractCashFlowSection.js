define("ContractCashFlowSection", ["CashFlowConstantsJS", "css!ContractCashFlowSectionCSS"], function (constants) {
    return {
        entitySchemaName: "ContractCashFlow",
        attributes: {
            "ContractsFilterCaption": {
                "dataValueType": Terrasoft.DataValueType.TEXT,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": ''
            },
            "ClientsFilterCaption": {
                "dataValueType": Terrasoft.DataValueType.TEXT,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": ''
            },
            "OwnersFilterCaption": {
                "dataValueType": Terrasoft.DataValueType.TEXT,
                "type": Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN,
                "value": ''
            },
            "FilterPeriods": {
                "dataValueType": Terrasoft.DataValueType.COLLECTION,
            },
            "FilterOwner": {
                "dataValueType": Terrasoft.DataValueType.COLLECTION,
            },
            "FilterClient": {
                "dataValueType": Terrasoft.DataValueType.COLLECTION,
            },
            "FilterContract": {
                "dataValueType": Terrasoft.DataValueType.COLLECTION,
            }
        },
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        properties: {
            maxPeriodsCount: 24
        },
        methods: {
            // @override
            init: function () {
                this.callParent(arguments);
            },

            onContractsFilterClick: function () {
                const config = this.getLookupConfig("Contract", "Name", "Name", this.Terrasoft.core.enums.OrderDirection.ASC);
                this.openLookup(config, this.setFilterContracts, this);
            },

            onClientsFilterClick: function () {
                const config = this.getLookupConfig("Client", "Name", "Name", this.Terrasoft.core.enums.OrderDirection.ASC);
                this.openLookup(config, this.setFilterClients, this);
            },

            onOwnersFilterClick: function () {
                const config = this.getLookupConfig("Contact", "Name", "Name", this.Terrasoft.core.enums.OrderDirection.ASC);
                this.openLookup(config, this.setFilterOwners, this);
            },

            onSetUpTimePeriodsClick: function () {
                const config = this.getMultiLookupConfigPeriods();
                this.openLookup(config, this.setFilterPeriod, this);
            },

            getLookupConfig: function (entitySchemaName, columnName, sortColumnName, order) {
                var config = {
                    entitySchemaName: entitySchemaName,
                    multiSelect: true,
                    columnName: columnName,
                    hideActions: true,
                    selectedRows: [],
                    filters: null,
                    sortedColumns: [{
                        name: sortColumnName,
                        orderPosition: 1,
                        orderDirection: order
                    }]
                };
                return config;
            },

            getMultiLookupConfigPeriods: function () {
                var config = {
                    lookupPageName: "MultiLookupModule",
                    multiLookupConfig: [
                        {
                            entitySchemaName: "Month",
                            multiSelect: true,
                            multiLookupColumnName: "Description",
                            hideActions: true,
                            selectedRows: [],
                            filters: null,
                            sortedColumns: [{
                                name: "Name",
                                orderPosition: 1,
                                orderDirection: this.Terrasoft.core.enums.OrderDirection.DESC
                            }]
                        },
                        {
                            entitySchemaName: "VwYear",
                            multiSelect: true,
                            multiLookupColumnName: "Year",
                            hideActions: true,
                            selectedRows: [],
                            filters: null,
                            sortedColumns: [{
                                name: "Year",
                                orderPosition: 1,
                                orderDirection: this.Terrasoft.core.enums.OrderDirection.ASC
                            }]
                        }
                    ]
                };
                return config;
            },

            setFilterContracts: function (result) {
                let items = null;
                let caption = "";
                if (result && result.selectedRows) {
                    items = [];
                    result.selectedRows.each(function (item) {
                        items.push(item);
                        caption += item.displayValue + ", ";
                    }, this);
                }
                caption = caption.slice(0, -2);
                this.set("ContractsFilterCaption", caption);
                this.set("FilterContract", items);
            },

            setFilterClients: function (result) {
                let items = null;
                let caption = "";
                if (result && result.selectedRows) {
                    items = [];
                    result.selectedRows.each(function (item) {
                        items.push(item);
                        caption += item.displayValue + ", ";
                    }, this);
                }
                caption = caption.slice(0, -2);
                this.set("ClientsFilterCaption", caption);
                this.set("FilterClient", items);
            },

            setFilterOwners: function (result) {
                let items = null;
                let caption = "";
                if (result && result.selectedRows) {
                    items = [];
                    result.selectedRows.each(function (item) {
                        items.push(item);
                        caption += item.displayValue + ", ";
                    }, this);
                }
                caption = caption.slice(0, -2);
                this.set("OwnersFilterCaption", caption);
                this.set("FilterOwner", items);
            },

            setFilterPeriod: function (result) {
                let items = null;
                let caption = "";
                if (result && result.selectedRows.collection.items.length > 0) {
                    items = [];
                    result.selectedRows.collection.each(function (item) {
                        items.push(item);
                        caption += item.displayValue + ", ";
                    }, this);
                }
                caption = caption.slice(0, -2);
                let filterPeriods = items;
                if (items.length > this.maxPeriodsCount) {
                    filterPeriods = items.slice(0, this.maxPeriodsCount);
                    const message = Ext.String.format(
                        this.get("Resources.Strings.OnlyFirstNItems"),
                        this.maxPeriodsCount);
                    this.showInformationDialog(message);
                }
                this.set("FilterCaption", caption);
                this.set("FilterPeriods", filterPeriods);
            },

            insertRightTotal: function () {
                if (!document.getElementById("total-column")) 
                    document.getElementById("ColumnsPanelContainer").innerHTML += constants.CashFlowHTMLBasics.totalCardBasic;

                if (!document.getElementById("total-valuesContainer"))
                    document.getElementById("ValuesPanelContainer").innerHTML += constants.CashFlowHTMLBasics.totalValuesBasic;

                var contractCashFlowESQOne = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ContractCashFlow"
                });

                contractCashFlowESQOne.addColumn("Contract");

                var contracts = [];
                var columns = [
                    constants.CashFlowColumnIds.planPremium,
                    constants.CashFlowColumnIds.planComission,
                    constants.CashFlowColumnIds.factPremium,
                    constants.CashFlowColumnIds.factComission
                ];

                contractCashFlowESQOne.getEntityCollection(function (contractResult) {
                    if (contractResult.success &&
                        contractResult?.collection?.collection?.items?.length > 0) {
                        Terrasoft.each(contractResult.collection.collection.items, function (item) {
                            if (!contracts.find(contract => contract == item.values.Contract.value))
                                contracts.push(item.values.Contract.value);
                        }, this);

                        Terrasoft.each(contracts, function (contract) {
                            var totalValuesHTML = constants.CashFlowHTMLBasics.totalValuesRow;

                            Terrasoft.each(columns, function (column) {
                                var contractCashFlowESQTwo = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                    rootSchemaName: "ContractCashFlow"
                                });

                                contractCashFlowESQTwo.addColumn("Value");
                                contractCashFlowESQTwo.addColumn("Contract");
                                contractCashFlowESQTwo.addColumn("Contract.Name");
                                contractCashFlowESQTwo.addColumn("CashFlowColumn");
                                contractCashFlowESQTwo.addColumn("Month");

                                contractCashFlowESQTwo.filters.add(this.Terrasoft.createColumnFilterWithParameter(
                                    this.Terrasoft.ComparisonType.EQUAL,
                                    "Contract",
                                    contract));

                                contractCashFlowESQTwo.filters.add(this.Terrasoft.createColumnFilterWithParameter(
                                    this.Terrasoft.ComparisonType.EQUAL,
                                    "CashFlowColumn",
                                    column));

                                contractCashFlowESQTwo.getEntityCollection(function (result) {
                                    if (result.success &&
                                        result?.collection?.collection?.items?.length > 0) {
                                        totalValuesHTML = totalValuesHTML.replaceAll("contractId", contract);

                                        switch (column) {
                                            case constants.CashFlowColumnIds.planPremium: {
                                                var total = result.collection.collection.items.reduce((sum, el) => sum + el.values.Value, 0);
                                                totalValuesHTML = totalValuesHTML.replaceAll("totalPlanPremiumValue", total);
                                            }
                                                break;
                                            case constants.CashFlowColumnIds.factPremium: {
                                                var total = result.collection.collection.items.reduce((sum, el) => sum + el.values.Value, 0);
                                                totalValuesHTML = totalValuesHTML.replaceAll("totalFactPremiumValue", total);
                                            }
                                                break;
                                            case constants.CashFlowColumnIds.planComission: {
                                                var total = result.collection.collection.items.reduce((sum, el) => sum + el.values.Value, 0);
                                                totalValuesHTML = totalValuesHTML.replaceAll("totalPlanComissionValue", total);
                                            }
                                                break;
                                            case constants.CashFlowColumnIds.factComission: {
                                                var total = result.collection.collection.items.reduce((sum, el) => sum + el.values.Value, 0);
                                                totalValuesHTML = totalValuesHTML.replaceAll("totalFactComissionValue", total);
                                            }
                                                break;
                                        }

                                        if (totalValuesHTML.indexOf("totalPlanPremiumValue") == -1 &&
                                            totalValuesHTML.indexOf("totalFactPremiumValue") == -1 &&
                                            totalValuesHTML.indexOf("totalPlanComissionValue") == -1 &&
                                            totalValuesHTML.indexOf("totalFactComissionValue") == -1) 
                                                document.getElementById("total-valuesContainer").innerHTML += totalValuesHTML;
                                    }
                                }, this);
                            }, this);
                        }, this);
                    }
                }, this);
            },

            insertColumnsHeaders: function () {
                var monthESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "Month"
                });

                monthESQ.addColumn("Name");
                monthESQ.addColumn("Description");

                monthESQ.getEntityCollection(function (result) {
                    if (result.success &&
                        result?.collection?.collection?.items?.length > 0) {
                        Terrasoft.each(result.collection.collection.items.sort((x, y) => x.values.Name - y.values.Name), function (month) {
                            var monthColumnHTML = constants.CashFlowHTMLBasics.monthCardBasic;
                            var totalMonthColumnHTML = constants.CashFlowHTMLBasics.totalMonthCardBasic
                            var monthValuesHTML = constants.CashFlowHTMLBasics.monthValuesBasic;

                            Terrasoft.each(constants.CashFlowHTMLBasicsVariables.serviceBoxConfigVariables, function (configVariable) {
                                switch (configVariable) {
                                    case "currentYear":
                                        monthColumnHTML = monthColumnHTML.replaceAll(configVariable, new Date().getFullYear());
                                        break;
                                    case "monthName": {
                                        monthColumnHTML = monthColumnHTML.replaceAll(configVariable, month.values.Description);
                                        totalMonthColumnHTML = totalMonthColumnHTML.replaceAll(configVariable, month.values.Description);
                                    }
                                        break;
                                    case "monthId": {
                                        monthValuesHTML = monthValuesHTML.replaceAll(configVariable, month.values.Id);
                                        totalMonthColumnHTML = totalMonthColumnHTML.replaceAll(configVariable, month.values.Id);
                                    } 
                                        break;
                                }
                            }, this);

                            if (document.getElementById("ColumnsPanelContainer")) {
                                document.getElementById("ColumnsPanelContainer").innerHTML += monthColumnHTML;
                                document.getElementById("TotalPanelContainer").innerHTML += totalMonthColumnHTML;
                                document.getElementById("ValuesPanelContainer").innerHTML += monthValuesHTML;
                            }

                            this.insertContractValues(month.values.Id);
                        }, this);
                    }
                }, this);
            },

            fillBottomTotalValues: function (totalPlanPremium, totalFactPremium, totalPlanComission, totalFactComission, month) {
                if (document.getElementById(`${month}-total-plan-premium-label`))
                    document.getElementById(`${month}-total-plan-premium-label`).textContent = totalPlanPremium;

                if (document.getElementById(`${month}-total-fact-premium-label`))
                    document.getElementById(`${month}-total-fact-premium-label`).textContent = totalFactPremium;

                if (document.getElementById(`${month}-total-plan-comission-label`))
                    document.getElementById(`${month}-total-plan-comission-label`).textContent = totalPlanComission;

                if (document.getElementById(`${month}-total-fact-comission-label`))
                    document.getElementById(`${month}-total-fact-comission-label`).textContent = totalFactComission;
            },

            insertContractValues: function (month) {
                var totalPlanPremium = 0;
                var totalFactPremium = 0;
                var totalPlanComission = 0;
                var totalFactComission = 0;

                var contractCashFlowESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ContractCashFlow"
                });

                contractCashFlowESQ.addColumn("Value");
                contractCashFlowESQ.addColumn("Contract");
                contractCashFlowESQ.addColumn("Contract.Name");
                contractCashFlowESQ.addColumn("CashFlowColumn");
                contractCashFlowESQ.addColumn("Month");
                contractCashFlowESQ.addColumn("Contract.Client", "Client");

                contractCashFlowESQ.filters.add(this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL,
                    "Month",
                    month));

                contractCashFlowESQ.getEntityCollection(function (result) {
                    if (result.success &&
                        result?.collection?.collection?.items?.length > 0) {
                        var contracts = [];
                        var planPremiumIds = [];
                        var factPremiumIds = [];
                        var planComissionIds = [];
                        var factComissionIds = [];

                        Terrasoft.each(result.collection.collection.items, function (item) {
                            if (!contracts.find(contract => contract.contractId == item.values.Contract.value))
                                contracts.push({
                                    clientId: item.values.Client.value,
                                    clientName: item.values.Client?.displayValue ? item.values.Client.displayValue : "Unknown",
                                    contractId: item.values.Contract.value,
                                    contractName: item.values["Contract.Name"]
                                });
                        }, this);

                        Terrasoft.each(contracts, function (contract) {
                            if (!document.getElementById(`${contract.contractId}-displayContract`)) {
                                var contractDisplayHTML = constants.CashFlowHTMLBasics.contractDisplayRow;
                                contractDisplayHTML = contractDisplayHTML.replaceAll("contractId", contract.contractId);
                                contractDisplayHTML = contractDisplayHTML.replaceAll("contractName", contract.contractName);
                                contractDisplayHTML = contractDisplayHTML.replaceAll("contractLink",
                                    `${location.href.split('Nui')[0]}Nui/ViewModule.aspx#CardModuleV2/ContractPage/edit/${contract.contractId}`);
                                document.getElementById("RowsFixedContainer").innerHTML += contractDisplayHTML;

                                var clientDisplayHTML = constants.CashFlowHTMLBasics.clientDisplayRow;
                                if (!contract.clientId) contract.clientId = Terrasoft.generateGUID();
                                clientDisplayHTML = clientDisplayHTML.replaceAll("clientId", contract.clientId);
                                clientDisplayHTML = clientDisplayHTML.replaceAll("clientName", contract.clientName);
                                clientDisplayHTML = clientDisplayHTML.replaceAll("clientLink",
                                    `${location.href.split('Nui')[0]}Nui/ViewModule.aspx#CardModuleV2/ClientPage/edit/${contract.clientId}`);
                                document.getElementById("ClientFixedContainer").innerHTML += clientDisplayHTML;
                            }

                            var contractValuesHTML = constants.CashFlowHTMLBasics.contractValuesRow;
                           
                            Terrasoft.each(result.collection.collection.items, function (contractCashFlow) {
                                if (contractCashFlow.values.Contract.value == contract.contractId) {
                                    Terrasoft.each(constants.CashFlowHTMLBasicsVariables.contractDisplayRowVariables, function (variable) {
                                        switch (variable) {
                                            case "contractId":
                                                contractValuesHTML = contractValuesHTML.replaceAll(variable, contract.contractId);
                                                break;
                                            case "planPremiumColumnId": 
                                                contractValuesHTML = contractValuesHTML.replaceAll(variable, constants.planPremium);
                                                break;
                                            case "factPremiumColumnId":
                                                contractValuesHTML = contractValuesHTML.replaceAll(variable, constants.factPremium);
                                                break;
                                            case "planComissionColumnId":
                                                contractValuesHTML = contractValuesHTML.replaceAll(variable, constants.planComission);
                                                break;
                                            case "factComissionColumnId":
                                                contractValuesHTML = contractValuesHTML.replaceAll(variable, constants.factComission);
                                                break;
                                            case "planPremiumInputValue":
                                                if (contractCashFlow.values.CashFlowColumn.value == constants.CashFlowColumnIds.planPremium) {
                                                    contractValuesHTML = contractValuesHTML.replaceAll(variable, contractCashFlow.values.Value);
                                                    contractValuesHTML = contractValuesHTML.replaceAll("contractPlanPremiumCashFlowId", contractCashFlow.values.Id);
                                                    planPremiumIds.push(contractCashFlow.values.Id);
                                                    totalPlanPremium += contractCashFlow.values.Value;
                                                }
                                                break;
                                            case "factPremiumInputValue":
                                                if (contractCashFlow.values.CashFlowColumn.value == constants.CashFlowColumnIds.factPremium) {
                                                    contractValuesHTML = contractValuesHTML.replaceAll(variable, contractCashFlow.values.Value);
                                                    contractValuesHTML = contractValuesHTML.replaceAll("contractFactPremiumCashFlowId", contractCashFlow.values.Id);
                                                    factPremiumIds.push(contractCashFlow.values.Id);
                                                    totalFactPremium += contractCashFlow.values.Value;
                                                }
                                                break;
                                            case "planComissionInputValue":
                                                if (contractCashFlow.values.CashFlowColumn.value == constants.CashFlowColumnIds.planComission) {
                                                    contractValuesHTML = contractValuesHTML.replaceAll(variable, contractCashFlow.values.Value);
                                                    contractValuesHTML = contractValuesHTML.replaceAll("contractPlanComissionCashFlowId", contractCashFlow.values.Id);
                                                    planComissionIds.push(contractCashFlow.values.Id);
                                                    totalPlanComission+= contractCashFlow.values.Value;
                                                }
                                                break;
                                            case "factComissionInputValue":
                                                if (contractCashFlow.values.CashFlowColumn.value == constants.CashFlowColumnIds.factComission) {
                                                    contractValuesHTML = contractValuesHTML.replaceAll(variable, contractCashFlow.values.Value);
                                                    contractValuesHTML = contractValuesHTML.replaceAll("contractFactComissionCashFlowId", contractCashFlow.values.Id);
                                                    factComissionIds.push(contractCashFlow.values.Id);
                                                    totalFactComission+= contractCashFlow.values.Value;
                                                }
                                                break;
                                        }
                                    }, this);
                                }
                            }, this);

                            document.getElementById(`${month}-valuesContainer`).innerHTML += contractValuesHTML;
                            this.setEvents(planPremiumIds, factPremiumIds, planComissionIds, factComissionIds);
                            this.fillBottomTotalValues(totalPlanPremium, totalFactPremium, totalPlanComission, totalFactComission, month);

                            if (!document.getElementById("total-column") &&
                                !document.getElementById("total-valuesContainer"))
                                this.insertRightTotal();
                        }, this);
                    }
                }, this);
            },

            setEvents: function (planPremiumIds, factPremiumIds, planComissionIds, factComissionIds) {
                Terrasoft.each(planPremiumIds, function (planPremiumId) {
                    var planPremiumInput = document.getElementById(`${planPremiumId}-input`);
                    planPremiumInput.onchange = () => this.saveValue(planPremiumId, planPremiumInput.value);
                }, this);

                Terrasoft.each(factPremiumIds, function (factPremiumId) {
                    var factPremiumInput = document.getElementById(`${factPremiumId}-input`);
                    factPremiumInput.onchange = () => this.saveValue(factPremiumId, factPremiumInput.value);
                }, this);

                Terrasoft.each(planComissionIds, function (planComissionId) {
                    var planComissionInput = document.getElementById(`${planComissionId}-input`);
                    planComissionInput.onchange = () => this.saveValue(planComissionId, planComissionInput.value);
                }, this);

                Terrasoft.each(factComissionIds, function (factComissionId) {
                    var factComissionInput = document.getElementById(`${factComissionId}-input`);
                    factComissionInput.onchange = () => this.saveValue(factComissionId, factComissionInput.value);
                }, this);
            },

            saveValue: function (id, value) {
                var update = this.Ext.create("Terrasoft.UpdateQuery", {
                    rootSchemaName: this.entitySchemaName
                });
                update.filters.add(this.Terrasoft.createColumnFilterWithParameter(
                    this.Terrasoft.ComparisonType.EQUAL,
                    "Id",
                    id));

                update.setParameterValue("Value", value, Terrasoft.DataValueType.INTEGER);
                update.execute(function () {
                    this.updateTotalValues();
                }, this);
            },

            updateTotalValues: function () {
                var monthESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "Month"
                });

                monthESQ.getEntityCollection(function (result) {
                    if (result.success &&
                        result?.collection?.collection?.items?.length > 0) {
                        Terrasoft.each(result.collection.collection.items, function (month) {
                            var columns = [
                                constants.CashFlowColumnIds.planPremium,
                                constants.CashFlowColumnIds.factPremium,
                                constants.CashFlowColumnIds.planComission,
                                constants.CashFlowColumnIds.factComission
                            ];

                            Terrasoft.each(columns, function (column) {
                                var contactCashFlowESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                    rootSchemaName: "ContractCashFlow"
                                });

                                contactCashFlowESQ.addColumn("Month");
                                contactCashFlowESQ.addColumn("Value");
                                contactCashFlowESQ.addColumn("CashFlowColumn");

                                contactCashFlowESQ.filters.add("MonthFilter", this.Terrasoft.createColumnFilterWithParameter(
                                    this.Terrasoft.ComparisonType.EQUAL,
                                    "Month",
                                    month.values.Id));
                                contactCashFlowESQ.filters.add("CashFlowColumnFilter", this.Terrasoft.createColumnFilterWithParameter(
                                    this.Terrasoft.ComparisonType.EQUAL,
                                    "CashFlowColumn",
                                    column));

                                contactCashFlowESQ.getEntityCollection(function (result) {
                                    if (result.success &&
                                        result?.collection?.collection?.items?.length > 0) {
                                        switch (column) {
                                            case constants.CashFlowColumnIds.planPremium:
                                                document.getElementById(`${month.values.Id}-total-plan-premium-label`).textContent =
                                                    `${result.collection.collection.items.reduce((sum, val) => sum + val?.values?.Value, 0)}`;
                                                break;
                                            case constants.CashFlowColumnIds.factPremium:
                                                document.getElementById(`${month.values.Id}-total-fact-premium-label`).textContent =
                                                    `${result.collection.collection.items.reduce((sum, val) => sum + val?.values?.Value, 0)}`;
                                                break
                                            case constants.CashFlowColumnIds.planComission:
                                                document.getElementById(`${month.values.Id}-total-plan-comission-label`).textContent =
                                                    `${result.collection.collection.items.reduce((sum, val) => sum + val?.values?.Value, 0)}`;
                                                break;
                                            case constants.CashFlowColumnIds.factComission:
                                                document.getElementById(`${month.values.Id}-total-fact-comission-label`).textContent =
                                                    `${result.collection.collection.items.reduce((sum, val) => sum + val?.values?.Value, 0)}`;
                                                break;
                                        }
                                    }
                                }, this);
                            }, this);
                        }, this);
                    }
                }, this);
            },

            onRender: function () {
                document.getElementById("button-switch").style.display = "none";
                document.getElementById("ContractCashFlowSectionContainer").style.position = "fixed";
                document.getElementById("ContractCashFlowSectionContainer").style.width = "100%";
                document.getElementById("ContractCashFlowSectionContainer").style.marginLeft = "-3em";
                document.getElementById("ContractCashFlowSectionContainer").style.width =
                    `${document.getElementById("ContractCashFlowSectionContainer").getBoundingClientRect().width -
                    document.getElementById("communicationPanel").getBoundingClientRect().width}px`;

                document.getElementById("ColumnsPanelContainer").style.maxHeight =
                    `${document.getElementById("HeadersPanelContainer").getBoundingClientRect().height}px`

                document.getElementById("HeadersPanelContainer").style.maxHeight =
                    `${document.getElementById("HeadersPanelContainer").getBoundingClientRect().height}px`

                document.getElementById("RightPanelContainer").style.maxWidth =
                    `${document.getElementById("TopPanelContainer").getBoundingClientRect().width -
                    document.getElementById("LeftPanelContainer").getBoundingClientRect().width -
                    document.getElementById("communicationPanel").getBoundingClientRect().width - 150}px`;

                this.insertColumnsHeaders();
            }
        },
        diff: /**SCHEMA_DIFF*/[
            {
                "operation": "insert",
                "name": "ContractCashFlowMainContainer",
                "parentName": "ContractCashFlowSectionContainer",
                "propertyName": "items",
                "values": {
                    "id": "ContractCashFlowMainContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "TopFilterContainer",
                "parentName": "ContractCashFlowMainContainer",
                "propertyName": "items",
                "values": {
                    "id": "TopFilterContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "TopFilterButtonContainer",
                "parentName": "TopFilterContainer",
                "propertyName": "items",
                "values": {
                    "id": "TopFilterButtonContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "TopFilterViewButton",
                "parentName": "TopFilterButtonContainer",
                "propertyName": "items",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "markerValue": "ViewButton",
                    "caption": { "bindTo": "Resources.Strings.ViewButtonCaption" },
                    "menu": {
                        "items": [
                            {
                                "caption": { "bindTo": "Resources.Strings.SetUpTimePeriods" },
                                "click": { "bindTo": "onSetUpTimePeriodsClick" },
                                "markerValue": "TimePeriods",
                                "bindTo": "Month"
                            },
                        ]
                    }
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "ContractsFilterContainer",
                "parentName": "TopFilterButtonContainer",
                "propertyName": "items",
                "values": {
                    "id": "ContractsFilterContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": [
                        {
                            "caption": "Contracts",
                            "itemType": Terrasoft.ViewItemType.BUTTON,
                            "click": { "bindTo": "onContractsFilterClick" },
                            "markerValue": "ContractsFilter"
                        },
                        {
                            "id": "ContractsFilterLabel",
                            "caption": { "bindTo": "ContractsFilterCaption" },
                            "itemType": Terrasoft.ViewItemType.LABEL,
                            "items": []
                        }
                    ]
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "ClientsFilterContainer",
                "parentName": "TopFilterButtonContainer",
                "propertyName": "items",
                "values": {
                    "id": "ClientsFilterContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": [
                        {
                            "caption": "Clients",
                            "itemType": Terrasoft.ViewItemType.BUTTON,
                            "click": { "bindTo": "onClientsFilterClick" },
                            "markerValue": "ClientsFilter"
                        },
                        {
                            "id": "ClientsFilterLabel",
                            "caption": { "bindTo": "ClientsFilterCaption" },
                            "itemType": Terrasoft.ViewItemType.LABEL,
                            "items": []
                        }
                    ]
                },
                "index": 2
            },
            {
                "operation": "insert",
                "name": "OwnersFilterContainer",
                "parentName": "TopFilterButtonContainer",
                "propertyName": "items",
                "values": {
                    "id": "OwnersFilterContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": [
                        {
                            "caption": "Owners",
                            "itemType": Terrasoft.ViewItemType.BUTTON,
                            "click": { "bindTo": "onOwnersFilterClick" },
                            "markerValue": "OwnersFilter"
                        },
                        {
                            "id": "OwnersFilterLabel",
                            "caption": { "bindTo": "OwnersFilterCaption"},
                            "itemType": Terrasoft.ViewItemType.LABEL,
                            "items": []
                        }
                    ]
                },
                "index": 3
            },
            {
                "operation": "insert",
                "name": "TopPanelContainer",
                "parentName": "ContractCashFlowMainContainer",
                "propertyName": "items",
                "values": {
                    "id": "TopPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "LeftPanelContainer",
                "parentName": "TopPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "LeftPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "HeadersPanelContainer",
                "parentName": "LeftPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "HeadersPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "HeaderLabelContainer",
                "parentName": "HeadersPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "HeaderLabelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "HeaderContractLabel",
                "parentName": "HeaderLabelContainer",
                "propertyName": "items",
                "values": {
                    "id": "HeaderContractLabel",
                    "itemType": Terrasoft.ViewItemType.LABEL,
                    "visible": true,
                    "items": [],
                    "caption": { "bindTo": "Resources.Strings.ContractsCaption" }
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "HeaderClientLabel",
                "parentName": "HeaderLabelContainer",
                "propertyName": "items",
                "values": {
                    "id": "HeaderClientLabel",
                    "itemType": Terrasoft.ViewItemType.LABEL,
                    "visible": true,
                    "items": [],
                    "caption": { "bindTo": "Resources.Strings.ClientsCaption" }
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "RowsCenterContainer",
                "parentName": "LeftPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "RowsCenterContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "TotalBottomContainer",
                "parentName": "LeftPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "TotalBottomContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 2
            },
            {
                "operation": "insert",
                "name": "TotalBottomCaption",
                "parentName": "TotalBottomContainer",
                "propertyName": "items",
                "values": {
                    "id": "TotalBottomCaption",
                    "itemType": Terrasoft.ViewItemType.LABEL,
                    "visible": true,
                    "items": [],
                    "caption": { "bindTo": "Resources.Strings.TotalCaption" },
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "RowsFixedContainer",
                "parentName": "RowsCenterContainer",
                "propertyName": "items",
                "values": {
                    "id": "RowsFixedContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "ClientFixedContainer",
                "parentName": "RowsCenterContainer",
                "propertyName": "items",
                "values": {
                    "id": "ClientFixedContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "RightPanelContainer",
                "parentName": "TopPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "RightPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": [],
                    listeners: {
                        scroll: function (e, t, eOpts) {
                            Ext.Msg.alert('Scrolled !!!');
                        }
                    }
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "ColumnsPanelContainer",
                "parentName": "RightPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "ColumnsPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 0
            },
            {
                "operation": "insert",
                "name": "ValuesPanelContainer",
                "parentName": "RightPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "ValuesPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 1
            },
            {
                "operation": "insert",
                "name": "TotalPanelContainer",
                "parentName": "RightPanelContainer",
                "propertyName": "items",
                "values": {
                    "id": "TotalPanelContainer",
                    "itemType": Terrasoft.ViewItemType.CONTAINER,
                    "visible": true,
                    "items": []
                },
                "index": 2
            },
        ]/**SCHEMA_DIFF*/
    };
});
