define("PortalBannerModule", ["PortalBannerModuleResources", "ModalBox", "css!PortalBannerModule"], function (resources, ModalBox) {
    function createConstructor(context) {
        var Ext = context.Ext;
        var sandbox = context.sandbox;
        var Terrasoft = context.Terrasoft;
		changeHeaderCaption();
		function changeHeaderCaption(){
			sandbox.registerMessages({
				"ChangeHeaderCaption": {
					mode: Terrasoft.MessageMode.PTP,
					direction: Terrasoft.MessageDirectionType.PUBLISH
				}
			});
			sandbox.publish("ChangeHeaderCaption", {
                caption: resources.localizableStrings.HeaderCaption,
                markerValue: "Portal",
			});
        }

        /**
         * ####### ViewConfig ###### ###### ## #### ######.
         * @protected
         * @returns {Object} ###### #############.
         */
        function createViewConfig() {
            return {
                className: "Terrasoft.Container",
                id: "PortalBannerHeaderContainer",
                classes: {
                    wrapClassName: ["header-container"]
                },
                selectors: {
                    el: "#PortalBannerHeaderContainer",
                    wrapEl: "#PortalBannerHeaderContainer"
                },
                items: [
                    {
                        className: "Terrasoft.Container",
                        id: "PortalBannerContainer",
                        selectors: {
                            el: "#PortalBannerContainer",
                            wrapEl: "#PortalBannerContainer"
                        },
                        classes: {
                            wrapClassName: ["banner-container"]
                        },
                        items: [
                            {
                                className: "Terrasoft.Container",
                                id: "ModuleImageContainer",
                                classes: {
                                    wrapClassName: ["module-image-container"]
                                },
                                selectors: {
                                    el: "#ModuleImageContainer",
                                    wrapEl: "#ModuleImageContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.ModuleCaption
                                    }
                                ]
                            } 
                        ]
                    },
                    {
                        className: "Terrasoft.Container",
                        id: "PortalSocialNetworkContainer",
                        selectors: {
                            el: "#PortalSocialNetworkContainer",
                            wrapEl: "#PortalSocialNetworkContainer"
                        },
                        classes: {
                            wrapClassName: ["social-container"]
                        },
                        items: [
                            {
                                className: "Terrasoft.ImageEdit",
                                imageSrc: location.href.split('/0/')[0] + "/0/Terrasoft.Configuration/Pkg/FDLC/Files/Images/FacebookIcon.svg",
                                clearButtonEnabled: false,
                                uploadButtonEnabled: false,
                                readonly: true,
                                wrapClasses: ["social-image"],
                                uploadButtonClasses: "empty-element",
                                clearButtonClasses: "empty-element",
                                disabledButtonClass: "empty-element",
                                imageElClasses: ["social-image"],
                                onClick: function () {
                                    return socialNetworkClick("Facebook")
                                }
                            },
                            {
                                className: "Terrasoft.ImageEdit",
                                imageSrc: location.href.split('/0/')[0] + "/0/Terrasoft.Configuration/Pkg/FDLC/Files/Images/InstagramIcon.svg",
                                clearButtonEnabled: false,
                                uploadButtonEnabled: false,
                                readonly: true,
                                wrapClasses: ["social-image"],
                                uploadButtonClasses: "empty-element",
                                clearButtonClasses: "empty-element",
                                disabledButtonClass: "empty-element",
                                imageElClasses: ["social-image"],
                                onClick: function () {
                                    return socialNetworkClick("Instagram")
                                }
                            }
                        ]
                    },
                ],
            };
        }
        function socialNetworkClick(socialNetwork) {
            if (socialNetwork == "Instagram")
                window.open("");
            else if (socialNetwork == "Facebook")
                window.open("https://www.facebook.com/");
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
        var instance = Ext.define("PortalBannerContainer", {
            render: render
        });
        return instance;
    }
    return createConstructor;
});
