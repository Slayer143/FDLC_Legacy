define("PortalNavigationButtonsModule", ["PortalNavigationButtonsModuleResources", "css!PortalNavigationButtonsModule"], function (resources) {
    function createConstructor(context) {
        var Ext = context.Ext;
        var sandbox = context.sandbox;
        var Terrasoft = context.Terrasoft;

        /**
         * ####### ViewConfig ###### ###### ## #### ######.
         * @protected
         * @returns {Object} ###### #############.
         */
        function createViewConfig() {
            return {
                className: "Terrasoft.Container",
                id: "PortalNavigationButtonsContainer",
                classes: {
                    wrapClassName: ["buttons-collection-container"]
                },
                selectors: {
                    el: "#PortalNavigationButtonsContainer",
                    wrapEl: "#PortalNavigationButtonsContainer"
                },
                items: [
                    {
                        className: "Terrasoft.Container",
                        id: "PortalButtonContainer",
                        selectors: {
                            el: "#PortalButtonContainer",
                            wrapEl: "#PortalButtonContainer"
                        },
                        classes: {
                            wrapClassName: ["buttons-container"]
                        },
                        items: [
                            {
                                className: "Terrasoft.Button",
                                id: "ButtonMyProfile",
                                selectors: {
                                    el: "#ButtonMyProfile",
                                    wrapEl: "#ButtonMyProfile"
                                },
                                caption: resources.localizableStrings.ButtonMyProfileCaption,
                                listeners: {
                                    click: function () {
                                        var host = location.href.split('/0/');
                                        location.href = host[0] + '/0/Nui/ViewModule.aspx#CardModuleV2/SspProfileContactPage/edit/' + Terrasoft.SysValue.CURRENT_USER_CONTACT.value;
                                    }
                                },
                            },
                            {
                                className: "Terrasoft.Button",
                                id: "ButtonMyContracts",
                                selectors: {
                                    el: "#ButtonMyContracts",
                                    wrapEl: "#ButtonMyContracts"
                                },
                                caption: resources.localizableStrings.ButtonMyContractsCaption,
                                listeners: {
                                    click: function () {
                                        var host = location.href.split('/0/');
                                        location.href = host[0] + '/0/Nui/ViewModule.aspx#CardModuleV2/ContractPage/edit/' + Terrasoft.SysValue.CURRENT_USER_CONTACT.value;
                                    }
                                },
                            },
                            {
                                className: "Terrasoft.Button",
                                id: "ButtonMyClaims",
                                selectors: {
                                    el: "#ButtonMyClaims",
                                    wrapEl: "#ButtonMyClaims"
                                },
                                caption: resources.localizableStrings.ButtonMyClaimsCaption,
                                listeners: {
                                    click: function () {
                                        var host = location.href.split('/0/');
                                        location.href = host[0] + '/0/Nui/ViewModule.aspx#CardModuleV2/ClaimPage/edit/' + Terrasoft.SysValue.CURRENT_USER_CONTACT.value;
                                    }
                                },
                            },
                            {
                                className: "Terrasoft.Button",
                                id: "ButtonGetConsultations",
                                selectors: {
                                    el: "#ButtonGetConsultations",
                                    wrapEl: "#ButtonGetConsultations"
                                },
                                caption: resources.localizableStrings.ButtonGetConsultationsCaption,
                                listeners: {
                                    click: function () {
                                        window.open("");
                                    }
                                },
                            },
                            {
                                className: "Terrasoft.Button",
                                id: "ButtonPulstantoWeb",
                                selectors: {
                                    el: "#ButtonPulstantoWeb",
                                    wrapEl: "#ButtonPulstantoWeb"
                                },
                                caption: resources.localizableStrings.ButtonPulstantoWebCaption,
                                listeners: {
                                    click: function () {
                                        window.open("");
                                    }
                                },
                            },
                        ]
                    },
                ],
            };
        }

        /**
         * ####### ViewModel ###### ###### ## #### ######.
         * @protected
         * @returns {Terrasoft.BaseViewModel} ###### #############.
         */
        function createViewModel() {
            var viewModel = Ext.create("Terrasoft.BaseViewModel", {
                values: {
                    selectedValue: null,
                    commandInsertValue: null,
                    commandSelectionText: ""
                }
            });
            return viewModel;
        }

        /**
         * ########## ###### ### ######## # ###### # ######## ##### ####### ## ##### #######.
         * @protected
         * @param {String} schemaName ### ##### ####### ### ########.
         * @returns {Object} url - ###### ## #### ######, sectionSchema - ######## ##### #######.
         */
        function tryGetModuleInfo(schemaName) {
            var moduleStructure = Terrasoft.configuration.ModuleStructure;
            var module = moduleStructure[schemaName];
            var url = module.sectionModule + "/";
            if (module.sectionSchema) {
                url += module.sectionSchema + "/";
            }
            return {
                url: url,
                sectionSchema: module.sectionSchema
            };
        }

        /**
         * ######### ######### ###### # #########.
         * @protected
         * @param {Object} renderTo ######### # ####### ##### ######### ######.
         */
        function render(renderTo) {
            var container = this.renderTo = renderTo;
            if (!container.dom) {
                return;
            }
            var viewConfig = createViewConfig();
            var view = Ext.create(viewConfig.className || "Terrasoft.Container", viewConfig);
            var viewModel = createViewModel();
            viewModel.executeCommand = function (input) {
                if (!input) {
                    return;
                }
                var searchSchemaName = "Contact";
                var value = "%" + input.trim() + "%";
                var moduleInfo = tryGetModuleInfo(searchSchemaName);
                var url = moduleInfo.url;
                var filterModule = moduleInfo.sectionSchema;
                var storage = Terrasoft.configuration.Storage.Filters =
                    Terrasoft.configuration.Storage.Filters || {};
                var sessionFilters = storage[filterModule] =
                    storage[filterModule] || {};
                sessionFilters.CustomFilters = {
                    value: value,
                    displayValue: value,
                    primaryDisplayColumn: true
                };
                sandbox.publish("PushHistoryState", {
                    hash: url
                });
            };
            view.render(container);
            view.bind(viewModel);
        }
        var instance = Ext.define("PortalNavigationButtonsContainer", {
            render: render
        });
        return instance;
    }
    return createConstructor;
});
