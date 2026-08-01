define("ChangeLanguageButtonsMixin", ["ChangeLanguageButtonsMixinResources", "ConfigurationConstants", "ServiceHelper", "css!ChangeLanguageButtonsMixin"],
    function (Resources, ConfigConstants, ServiceHelper) {

        const { ENU } = ConfigConstants.SysCulture;
        const IT = Terrasoft.coreVersion == "8.0.4.1870" ? "f60c67fb-ac37-4912-a083-1072c9d21340" : "94084416-e8e5-49cd-932e-f5a057eb7940";
        const DE = Terrasoft.coreVersion == "8.0.4.1870" ? "eb5780a3-445d-471b-a4ae-14e74a793aed" : "78b23b57-aa8c-4110-b981-d2268ff145ae";
        const FR = Terrasoft.coreVersion == "8.0.4.1870" ? "32284762-0c14-4f99-ac64-efc07ca3f1c7" : "036437d9-a1cc-4cdb-948f-105bc482818e";
        const ES = "7c6d8261-bae9-498a-8525-cce99528a5fe";

        const CurrentCultureId = Terrasoft.SysValue.CURRENT_USER_CULTURE.value.toUpperCase();

        function changeLanguageCurrentUser(languageId) {
            const data = {
                Id: Terrasoft.SysValue.CURRENT_USER.value,
                SysCulture: languageId,
            };

            ServiceHelper.callService({
                serviceName: "UserProfileEditService",
                methodName: "UpdateUserProfile",
                data: {
                    jsonObject: JSON.stringify(data),
                },
                callback: function (respons) {
                    if (respons.UpdateUserProfileResult === "") {
                        logout();
                    }
                },
                scope: this
            });
        }

        function logout() {
            ServiceHelper.callService({
                serviceName: "MainMenuService",
                methodName: "Logout",
                callback: function (respons) {
                    var newLocation = location.href.split('/0/');
                    location.href = newLocation[0] + '/Login/NuiLogin.aspx';
                },
            });
        }

        function isSelectLanguage(languageId) {
            return (CurrentCultureId == languageId) ? "selected-language-button" : "";
        }

        function isEnabledSelectLanguageButton(languageId) {
            return !(CurrentCultureId == languageId);
        }

        Ext.define("Terrasoft.configuration.mixins.ChangeLanguageButtonsMixin", {
            alternateClassName: "Terrasoft.ChangeLanguageButtonsMixin",

            changeLanguageOnES: function () {
                changeLanguageCurrentUser(ES);
            },

            changeLanguageOnENG: function () {
                changeLanguageCurrentUser(ENU);
            },

            changeLanguageOnIT: function () {
                changeLanguageCurrentUser(IT);
            },

            changeLanguageOnDE: function () {
                changeLanguageCurrentUser(DE);
            },

            changeLanguageOnFR: function () {
                changeLanguageCurrentUser(FR);
            },

            diff: [
                {
                    "operation": "insert",
                    "name": "LanguageButtonContainer",
                    "parentName": "RightHeaderContainer",
                    "propertyName": "items",
                    "values": {
                        "id": "LanguageButtonContainer",
                        "itemType": Terrasoft.ViewItemType.CONTAINER,
                        "items": [],
                    },
                    "index": 1,
                },
                {
                    "operation": "insert",
                    "name": "ITButton",
                    "parentName": "LanguageButtonContainer",
                    "propertyName": "items",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "click": {
                            "bindTo": "changeLanguageOnIT"
                        },
                        "caption": "IT",
                        "enabled": isEnabledSelectLanguageButton(IT),
                        "style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
                        "classes": {
                            "textClass": [isSelectLanguage(IT), "lang-button"]
                        },
                    },
                    "index": 0,
                },
                {
                    "operation": "insert",
                    "name": "DEButton",
                    "parentName": "LanguageButtonContainer",
                    "propertyName": "items",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "click": {
                            "bindTo": "changeLanguageOnDE"
                        },
                        "caption": "DE",
                        "enabled": isEnabledSelectLanguageButton(DE),
                        "style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
                        "classes": {
                            "textClass": [isSelectLanguage(DE), "lang-button"]
                        },
                    },
                    "index": 1,
                },
                {
                    "operation": "insert",
                    "name": "FRButton",
                    "parentName": "LanguageButtonContainer",
                    "propertyName": "items",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "click": {
                            "bindTo": "changeLanguageOnFR"
                        },
                        "caption": "FR",
                        "enabled": isEnabledSelectLanguageButton(FR),
                        "style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
                        "classes": {
                            "textClass": [isSelectLanguage(FR), "lang-button"]
                        },
                    },
                    "index": 2,
                },
                {
                    "operation": "insert",
                    "name": "ESButton",
                    "parentName": "LanguageButtonContainer",
                    "propertyName": "items",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "click": {
                            "bindTo": "changeLanguageOnES"
                        },
                        "caption": "ES",
                        "enabled": isEnabledSelectLanguageButton(ES),
                        "style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
                        "classes": {
                            "textClass": [isSelectLanguage(ES), "lang-button"]
                        },
                    },
                    "index": 3,
                },
                {
                    "operation": "insert",
                    "name": "ENGButton",
                    "parentName": "LanguageButtonContainer",
                    "propertyName": "items",
                    "values": {
                        "itemType": Terrasoft.ViewItemType.BUTTON,
                        "click": {
                            "bindTo": "changeLanguageOnENG"
                        },
                        "caption": "ENG",
                        "enabled": isEnabledSelectLanguageButton(ENU),
                        "style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
                        "classes": {
                            "textClass": [isSelectLanguage(ENU), "lang-button"]
                        },
                    },
                    "index": 4,
                },                
            ],

        });
        return Ext.create(Terrasoft.ChangeLanguageButtonsMixin);
    });