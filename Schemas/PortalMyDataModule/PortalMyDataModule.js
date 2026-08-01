define("PortalMyDataModule", ["PortalMyDataModuleResources", "css!PortalMyDataModule"], function (resources) {

    function createConstructor(context) {

        var Ext = context.Ext;
        var sandbox = context.sandbox;
        var Terrasoft = context.Terrasoft;

        function createViewConfig() {
            return {
                className: "Terrasoft.Container",
                id: "ContactPortalModuleContainer",
                classes: {
                    wrapClassName: ["contact-info-container"]
                },
                selectors: {
                    el: "#ContactPortalModuleContainer",
                    wrapEl: "#ContactPortalModuleContainer"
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
                            },
                        ]
                    },
                    {
                        className: "Terrasoft.Container",
                        id: "FieldContactPortalModuleContainer",
                        classes: {
                            wrapClassName: ["fields-contact-info-container"]
                        },
                        selectors: {
                            el: "#FieldContactPortalModuleContainer",
                            wrapEl: "#FieldContactPortalModuleContainer"
                        },
                        items: [
                            {
                                className: "Terrasoft.Container",
                                id: "NameFieldsContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#NameFieldsContainer",
                                    wrapEl: "#NameFieldsContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.NameCaption,
                                        width: "100%"
                                    },
                                    {
                                        id: "NameEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    }
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "ResidentCountryFieldsContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#ResidentCountryFieldsContainer",
                                    wrapEl: "#ResidentCountryFieldsContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.CountryCaption,
                                        width: "100%"
                                    },
                                    {
                                        id: "ResidentCountryEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    }
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "TypeFieldsContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#TypeFieldsContainer",
                                    wrapEl: "#TypeFieldsContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.TypeCaption,
                                        width: "100%"
                                    },
                                    {
                                        id: "TypeEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    },
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "EmailContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#EmailContainer",
                                    wrapEl: "#EmailContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.Email,
                                        width: "100%"
                                    },
                                    {
                                        id: "EmailEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    },
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "AddressContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#AddressContainer",
                                    wrapEl: "#AddressContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.Address,
                                        width: "100%"
                                    },
                                    {
                                        id: "AddressEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    },
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "FacebookContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#FacebookContainer",
                                    wrapEl: "#FacebookContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.Facebook,
                                        width: "100%"
                                    },
                                    {
                                        id: "FacebookEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    },
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "InstagramContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#InstagramContainer",
                                    wrapEl: "#InstagramContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.Instagram,
                                        width: "100%"
                                    },
                                    {
                                        id: "InstagramEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    },
                                ]
                            },
                            {
                                className: "Terrasoft.Container",
                                id: "OldNumberClientContainer",
                                classes: {
                                    wrapClassName: ["contact-fields-container"]
                                },
                                selectors: {
                                    el: "#OldNumberClientContainer",
                                    wrapEl: "#OldNumberClientContainer"
                                },
                                items: [
                                    {
                                        className: "Terrasoft.Label",
                                        caption: resources.localizableStrings.OldNumberClient,
                                        width: "100%"
                                    },
                                    {
                                        id: "OldNumberClientEditId",
                                        className: "Terrasoft.TextEdit",
                                        readonly: true,
                                        width: "100%"
                                    },
                                ]
                            }
                        ]
                    }
                ]
            };
        }

        function createViewModel(viewConfig, container) {
            var view = Ext.create(viewConfig.className || "Terrasoft.Container", viewConfig);

            var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
                rootSchemaName: "Contact"
            });
            esq.addColumn("Name");
            esq.addColumn("Type");
            esq.addColumn("ResidentCountry");
            esq.addColumn("Address");
            esq.addColumn("Email");
            esq.addColumn("Facebook");
            esq.addColumn("Instagram");
            esq.addColumn("[Client:Contact].OldNumberClient", "Number");
            esq.getEntity(Terrasoft.SysValue.CURRENT_USER_CONTACT, function (result) {
                view.render(container);

                if (result.success) {
                    const values = result.entity.values;
                    this.document.getElementById("NameEditId-el").value =
                        values.Name ? values.Name : "none";
                    this.document.getElementById("TypeEditId-el").value =
                        values.Type.displayValue ? values.Type.displayValue : "none";
                    this.document.getElementById("ResidentCountryEditId-el").value =
                        values.ResidentCountry.displayValue ? values.ResidentCountry.displayValue : "none";
                    this.document.getElementById("AddressEditId-el").value =
                        values.Address ? values.Address : "none";
                    this.document.getElementById("EmailEditId-el").value =
                        values.Email ? values.Email : "none";
                    this.document.getElementById("FacebookEditId-el").value =
                        values.Facebook ? values.Facebook.replace("https://www.facebook.com/", "") : "none";
                    this.document.getElementById("InstagramEditId-el").value =
                        values.Instagram ? values.Instagram.replace("https://www.instagram.com/", "") : "none";
                    this.document.getElementById("OldNumberClientEditId-el").value =
                        values.Number ? values.Number : "none";
                }
            }, this);
        }

        function render(renderTo) {
            var container = this.renderTo = renderTo;
            if (!container.dom) {
                return;
            }

            var viewConfig = createViewConfig();
            createViewModel(viewConfig, container);
        }
        var instance = Ext.define("PortalMyDataModule", {
            render: render
        });
        return instance;
    }
    return createConstructor;
});
