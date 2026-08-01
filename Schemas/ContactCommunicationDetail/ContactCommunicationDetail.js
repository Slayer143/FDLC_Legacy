define("ContactCommunicationDetail", ["ContactCommunicationDetailResources", "ModalBox"], function (resources, ModalBox) {
	return {
		entitySchemaName: "ContactCommunication",
		messages: {
			"DataSocialNetworkModalPage": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		attributes: {},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			// #region
			// @override: Facebook and Instagram menu init ('+' button)
			addSocialNetworkMenuItem: function () { },
			getToolsMenuItems: function () {
				var menuItems = this.callParent(arguments);
				var restrictionsItem = this.getRestrictionsMenuItemF();
				menuItems.addItem(restrictionsItem);
				return menuItems;
			},
			getRestrictionsMenuItemF: function () {
				var restrictionsMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");
				var restrictionsItem = Ext.create("Terrasoft.BaseViewModel", {
					values: {
						Caption: "Social",
						Id: Terrasoft.generateGUID(),
						Items: restrictionsMenuItems
					}
				});
				var restrictions = this.getRestrictionsF();
				Terrasoft.each(restrictions, function (restrictionConfig, restrictionName) {
					var instagram = this.Ext.create("Terrasoft.BaseViewModel", {
						values: {
							Id: Terrasoft.generateGUID(),
							Caption: "Instagram",
							Tag: restrictionName,
							Click: { bindTo: "onInstagramMenuButtonClick" }
						}
					});
					var facebook = this.Ext.create("Terrasoft.BaseViewModel", {
						values: {
							Id: Terrasoft.generateGUID(),
							Caption: "Facebook",
							Tag: restrictionName,
							Click: { bindTo: "onFacebookMenuButtonClick" }
						}
					});
					var linkedIn = this.Ext.create("Terrasoft.BaseViewModel", {
						values: {
							Id: Terrasoft.generateGUID(),
							Caption: "LinkedIn",
							Tag: restrictionName,
							Click: { bindTo: "onLinkedInMenuButtonClick" }
						}
					});
					restrictionsMenuItems.addItem(instagram);
					restrictionsMenuItems.addItem(facebook);
					restrictionsMenuItems.addItem(linkedIn);
				}, this);
				return restrictionsItem;
			},
			getRestrictionsF: function () {
				return {
					"test": {
						"RestrictCaption": "test",
						"Caption": "test"
					}
				};
			},

			// @override:
			subscribeSandboxEvents: function () {
				this.callParent(arguments);
				this.sandbox.subscribe("DataSocialNetworkModalPage", function (arg) {
					switch (arg.SocialNetwork) {
						case "Instagram":
							this.setInstagram(arg.Link);
							break;
						case "Facebook":
							this.setFacebook(arg.Link);
							break;
						case "LinkedIn":
							this.setLinkedIn(arg.Link);
							break;
                    }
				}, this, ["DataSocialNetworkModalPage"]);
			},

			loadMyModal: function (socialNetwork) {
				var sandbox = this.sandbox;
				var config = {
					heightPixels: 250,
					widthPixels: 560
				};
				var moduleName = "SocialNetworkModule";
				var moduleId = sandbox.id + "_" + moduleName;
				var renderTo = ModalBox.show(config, function () {
					sandbox.unloadModule(moduleId, renderTo);
				});
				sandbox.loadModule(moduleName, {
					id: moduleId,
					renderTo: renderTo,
					parameters: {
						socialNetwork: socialNetwork,
						contactId: this.get("MasterRecordId")
					}
				});
			},

			// update Instagram Facebook in Contact
			setInstagram(ref) {
				const historyState = this.sandbox.publish("GetHistoryState");
				const contactId = historyState.hash.recordId;

				var update = Ext.create("Terrasoft.UpdateQuery", { rootSchemaName: "Contact" });
				update.filters.add("IdFilter", this.Terrasoft.createColumnFilterWithParameter("Id", contactId));
				update.setParameterValue("Instagram", ref, this.Terrasoft.DataValueType.TEXT);
				update.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.InstagramMessage_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.InstagramMessage_Success);
					}
				}, this);
			},

			setFacebook(ref) {
				const historyState = this.sandbox.publish("GetHistoryState");
				const contactId = historyState.hash.recordId;

				var update = Ext.create("Terrasoft.UpdateQuery", { rootSchemaName: "Contact" });
				update.filters.add("IdFilter", this.Terrasoft.createColumnFilterWithParameter("Id", contactId));
				update.setParameterValue("Facebook", ref, this.Terrasoft.DataValueType.TEXT);
				update.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.FacebookMessage_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.FacebookMessage_Success);
					}
				}, this);
			},

			setLinkedIn(ref) {
				const historyState = this.sandbox.publish("GetHistoryState");
				const contactId = historyState.hash.recordId;

				var update = Ext.create("Terrasoft.UpdateQuery", { rootSchemaName: "Contact" });
				update.filters.add("IdFilter", this.Terrasoft.createColumnFilterWithParameter("Id", contactId));
				update.setParameterValue("LinkedIn", ref, this.Terrasoft.DataValueType.TEXT);
				update.execute(function (result) {
					if (!result.success) {
						this.showInformationDialog(resources.localizableStrings.LinkedIn_Fail);
					}
					else {
						this.showInformationDialog(resources.localizableStrings.LinkedIn_Success);
					}
				}, this);
			},

			// on menu click
			onInstagramMenuButtonClick: function () {
				const socialNetwork = "Instagram";
				this.loadMyModal(socialNetwork, false);
			},

			onFacebookMenuButtonClick: function () {
				const socialNetwork = "Facebook";
				this.loadMyModal(socialNetwork, false);
			},

			onLinkedInMenuButtonClick: function () {
				const socialNetwork = "LinkedIn";
				this.loadMyModal(socialNetwork, false);
			},

			// on icon click
			onInstagramButtonClick: function () {
				const socialNetwork = "Instagram";
				const historyState = this.sandbox.publish("GetHistoryState");
				const contactId = historyState.hash.recordId;
				var self = this;

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});
				esq.addColumn("Instagram");
				esq.getEntity(contactId, function (result) {
					if (result.success) {
						const entity = result.entity;
						var instagram = entity.get("Instagram") ? entity.get("Instagram") : null;

						if (instagram) {
							window.open(instagram);
						}
						else {
							self.loadMyModal(socialNetwork, true);
						}
					}
				}, this);
			},

			onFacebookButtonClick: function () {
				const socialNetwork = "Facebook";
				const historyState = this.sandbox.publish("GetHistoryState");
				const contactId = historyState.hash.recordId;
				var self = this;

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});
				esq.addColumn("Facebook");
				esq.getEntity(contactId, function (result) {
					if (result.success) {
						const entity = result.entity;
						var facebook = entity.get("Facebook") ? entity.get("Facebook") : null;

						if (facebook) {
							window.open(facebook);
						}
						else {
							self.loadMyModal(socialNetwork, true);
						}
					}
				}, this);
			},

			onLinkedInButtonClick: function () {
				const socialNetwork = "LinkedIn";
				const historyState = this.sandbox.publish("GetHistoryState");
				const contactId = historyState.hash.recordId;
				var self = this;

				var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});
				esq.addColumn("LinkedIn");
				esq.getEntity(contactId, function (result) {
					if (result.success) {
						const entity = result.entity;
						var linkedIn = entity.get("LinkedIn") ? entity.get("LinkedIn") : null;

						if (linkedIn) {
							window.open(linkedIn);
						}
						else {
							self.loadMyModal(socialNetwork, true);
						}
					}
				}, this);
			},
			// #endregion
		},
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "remove",
				"name": "TwitterButton"
			},
			{
				"operation": "merge",
				"name": "FacebookButton",
				"parentName": "SocialNetworksContainer",
				"propertyName": "items",
				"index": 0,
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"click": { "bindTo": "onFacebookButtonClick" },
					"classes": {
						"wrapperClass": ["t-btn-full-image", "t-btn-facebook"]
					},
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.FacebookLinkImage" },
					"markerValue": { "bindTo": "getFacebookButtonMarkerValue" }
				}
			},
			{
				"operation": "insert",
				"name": "InstagramButton",
				"parentName": "SocialNetworksContainer",
				"propertyName": "items",
				"index": 1,
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"click": { "bindTo": "onInstagramButtonClick" },
					"classes": {
						"wrapperClass": ["t-btn-full-image", "t-btn-facebook"]
					},
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.InstagramLinkImage" },
					"markerValue": { "bindTo": "getInstagramButtonMarkerValue" }
				}
			},
			{
				"operation": "insert",
				"name": "LinkedInButton",
				"parentName": "SocialNetworksContainer",
				"propertyName": "items",
				"index": 1,
				"values": {
					"itemType": Terrasoft.ViewItemType.BUTTON,
					"click": { "bindTo": "onLinkedInButtonClick" },
					"classes": {
						"wrapperClass": ["t-btn-full-image", "t-btn-facebook"]
					},
					"style": Terrasoft.controls.ButtonEnums.style.TRANSPARENT,
					"imageConfig": { "bindTo": "Resources.Images.LinkedInLinkImage" },
					"markerValue": { "bindTo": "getLinkedInButtonMarkerValue" }
				}
			}
		]/**SCHEMA_DIFF*/
	};
});
