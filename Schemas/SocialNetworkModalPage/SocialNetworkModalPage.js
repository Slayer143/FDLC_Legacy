define("SocialNetworkModalPage", ["SocialNetworkModalPageResources", "ModalBox", "sandbox", "FDLCConstants"],
	function (resources, ModalBox, Sandbox, FDLCConstants) {
		return {
			attributes: {
				"Link": {
					dataValueType: Terrasoft.DataValueType.TEXT,
					type: Terrasoft.ViewModelColumnType.VIRTUAL_COLUMN
				}
			},
			messages: {
				"DataSocialNetworkModalPage": {
					mode: Terrasoft.MessageMode.PTP,
					direction: Terrasoft.MessageDirectionType.PUBLISH
				},
				"UpdateContactCommunicationDetail": {
					mode: Terrasoft.MessageMode.PTP,
					direction: Terrasoft.MessageDirectionType.PUBLISH
                }
			},
			methods: {
				// @button: Save
				onCloseButtonClick: function () {
					if (this.linkValidator().invalidMessage != "") return;

					let dataFromContactModal = this.get("DataFromContactModal") ? this.get("DataFromContactModal") : null;
					if (dataFromContactModal) {
						this.getReopenContactData(this.sandbox);
						return;
					}

					this.sandbox.publish("DataSocialNetworkModalPage", {
						Link: this.get("Link"),
						SocialNetwork: this.get("SocialNetwork")
					}, ["DataSocialNetworkModalPage"]);

					let socialNetwork = this.get("SocialNetwork") ? this.get("SocialNetwork") : null;
					if (socialNetwork == "Facebook") {
						this.insertContactCommunication();
					}
					else {
						ModalBox.close();
					}
				},

				// @button: Cancel
				onCancelButtonClick: function () {
					let dataFromContactModal = this.get("DataFromContactModal") ? this.get("DataFromContactModal") : null;
					if (dataFromContactModal) {
						this.getReopenContactData();
						return;
					}
					ModalBox.close();
				},

				// @override:
				setValidationConfig: function () {
					this.callParent(arguments);
					this.addColumnValidator("Link", this.linkValidator);
				},

				insertContactCommunication: function () {
					let contactId = this.get("ContactId") ? this.get("ContactId") : null;
					if (!contactId) return;
					const self = this;
					const facebook = FDLCConstants.CommunicationType.Facebook;
					const link = this.get("Link");
					this.sandbox.registerMessages({
						"UpdateContactCommunicationDetail": {
							mode: Terrasoft.MessageMode.PTP,
							direction: Terrasoft.MessageDirectionType.PUBLISH
						}
					});

					var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: "ContactCommunication"
					});
					esq.addColumn("Contact");
					esq.addColumn("Number");
					esq.addColumn("CommunicationType");

					var filterGroup = Terrasoft.createFilterGroup();
					filterGroup.add("IdFilter", Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL, "Contact", contactId));
					filterGroup.add("typeFilter", Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL, "CommunicationType", facebook));
					esq.filters.addItem(filterGroup);

					esq.getEntityCollection(function (response) {
						if (response && response.success) {
							var entities = response.collection.collection;
							if (entities.items.length > 0) {
								var update = Ext.create("Terrasoft.UpdateQuery", { rootSchemaName: "ContactCommunication" });
								update.filters.add("IdFilter", Terrasoft.createColumnFilterWithParameter("Contact", contactId));
								update.filters.add("typeFilter", Terrasoft.createColumnFilterWithParameter("CommunicationType", facebook));
								update.setParameterValue("Number", link, this.Terrasoft.DataValueType.TEXT);
								update.execute(function (result) {
									if (result.success) {
										self.sandbox.publish("UpdateContactCommunicationDetail", {}, ["UpdateContactCommunicationDetail"]);
										ModalBox.close();
									}
									else {
										console.log("bad request insertFromModal");
										ModalBox.close();
									}
								}, this);
								ModalBox.close();
							}
							else {
								var insert = Ext.create("Terrasoft.InsertQuery", { rootSchemaName: "ContactCommunication" });
								insert.setParameterValue("Contact", contactId, Terrasoft.DataValueType.GUID);
								insert.setParameterValue("Number", link, Terrasoft.DataValueType.TEXT);
								insert.setParameterValue("CommunicationType", facebook, Terrasoft.DataValueType.GUID);
								insert.execute(function (result) {
									if (result.success) {
										sandbox.publish("UpdateContactCommunicationDetail", {}, ["UpdateContactCommunicationDetail"]);
										ModalBox.close();
									}
									else {
										console.log("bad request insertFromModal");
										ModalBox.close();
									}
								}, this);
                            }
						}
					})
                },

				testttt: function (result, self) {
					if (result.success) {
						self.sandbox.publish("UpdateContactCommunicationDetail", {}, ["UpdateContactCommunicationDetail"]);
						ModalBox.close();
					}
					else {
						console.log("bad request insertFromModal");
						ModalBox.close();
					}
                },

				linkValidator: function () {
					var invalidMessage = "";
					var link = this.get("Link") ? this.get("Link") : null;
					var socialNetwork = this.get("SocialNetwork");
					var self = this;
					const exit = function () {
						invalidMessage = self.get("Resources.Strings.LinkValidation");
						if (socialNetwork == "Facebook") {
							invalidMessage += ": https://www.facebook.com/username";
						}
						else if (socialNetwork == "Instagram") {
							invalidMessage += ": https://www.instagram.com/username";
						}
						else if (socialNetwork == "LinkedIn") {
							invalidMessage += ": https://www.linkedin.com/in/username";
						}
						return { invalidMessage: invalidMessage };
					}

					if (!link) {
						return exit();
					}
					else {
						link = link.split("://");
						if (link[0] != "https") {
							return exit();
						}

						link = link[1].toString().split('/');
						switch (socialNetwork) {
							case "Facebook":
								if (link[0] != "www.facebook.com" && link.length == 2 ) {
									return exit();
								}
								break;
							case "Instagram":
								if (link[0] != "www.instagram.com" && link.length == 2) {
									return exit();
								}
								break;
							case "LinkedIn":
								if (link[0] != "www.linkedin.com" && link.length == 2) {
									return exit();
								}
								break;
						}
					}
					return { invalidMessage: invalidMessage };
				},

				// check data from Contact Modal
				getReopenContactData: function (skip) {
					let dataFromContactModal = this.get("DataFromContactModal") ? this.get("DataFromContactModal") : null;
					let socialNetwork = "GKI" + this.get("SocialNetwork");
					if (dataFromContactModal && !skip) {
						if (dataFromContactModal.includes(socialNetwork)) {
							for (var i = dataFromContactModal.length - 1; i != 0; --i) {
								if (dataFromContactModal[i] == socialNetwork) {
									dataFromContactModal.splice(i, 1);
									dataFromContactModal.splice(i, 1);
									break;
								}
							}
						}
						dataFromContactModal.push(socialNetwork);
						dataFromContactModal.push(this.get("Link"));
					}
					this.reopenContactModal(dataFromContactModal);
				},

				// show modal
				reopenContactModal: function (dataFromContactModal) {
					ModalBox.close();
					const sandbox = Sandbox.prototype;

					var config = {
						heightPixels: 554,
						widthPixels: 424
					};
					var moduleName = "ContactModalModule";
					var moduleId = sandbox.id + "_" + moduleName;
					var renderTo = ModalBox.show(config, function (config) {
						sandbox.unloadModule(moduleId, renderTo);
					});
					sandbox.loadModule(moduleName, {
						id: moduleId,
						renderTo: renderTo,
						parameters: {
							dataFromContactModal: dataFromContactModal
						}
					});
				},
			},
			diff: [
				{
					"operation": "insert",
					"name": "MainContainer",
					"propertyName": "items",
					"values": {
						"wrapClass": ["main-container"],
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"items": []
					}
				},
				{
					"operation": "insert",
					"parentName": "MainContainer",
					"propertyName": "items",
					"name": "Link",
					"values": {
						"bindTo": "Link",
						"caption": "Link",
					}
				},
				{
					"operation": "insert",
					"name": "ButtonContainer",
					"parentName": "MainContainer",
					"propertyName": "items",
					"values": {
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"wrapClass": ["button-container"],
						"items": []
					}
				},
				{
					"operation": "insert",
					"propertyName": "items",
					"parentName": "ButtonContainer",
					"name": "CloseButton",
					"values": {
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"wrapClass": ["close-button"],
						"items": [
							{
								"itemType": Terrasoft.ViewItemType.BUTTON,
								"classes": { "textClass": ["gki-grey-btn-style", "customize-button "] },
								"click": { "bindTo": "onCloseButtonClick" },
								"markerValue": "CloseButton",
								"caption": { "bindTo": "Resources.Strings.CloseButton" }
							}
						]
					}
				},
				{
					"operation": "insert",
					"propertyName": "items",
					"parentName": "ButtonContainer",
					"name": "CancelButton",
					"values": {
						"itemType": Terrasoft.ViewItemType.CONTAINER,
						"wrapClass": ["cancel-button"],
						"items": [
							{
								"itemType": Terrasoft.ViewItemType.BUTTON,
								"classes": { "textClass": ["gki-default-btn-style", "customize-button"] },
								"click": { "bindTo": "onCancelButtonClick" },
								"markerValue": "CancelButton",
								"caption": { "bindTo": "Resources.Strings.CancelButton" },
							}
						]
					}
				},
			]
		};
});