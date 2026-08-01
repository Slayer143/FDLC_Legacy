define("ContactSectionV2", ["ContactSectionV2Resources"], function (resources) {
	return {
		entitySchemaName: "Contact",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			getSectionActions: function () {
				var actionMenuItems = this.callParent(arguments);

				this.addActionMenuItemsForContact(actionMenuItems);

				return actionMenuItems;
			},

			addActionMenuItemsForContact: function (actionMenuItems) {
				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "openFamilyLookup" },
					Caption: { "bindTo": "Resources.Strings.OpenFamilyLookupButtonMenuItemCaption" },
				}));
			},

			openFamilyLookup: function () {
				if (this.getSelectedItems().length == 0) {
					Terrasoft.showMessage(resources.localizableStrings.NoContactSelected);
				}
				else {
					var config = {
						entitySchemaName: "Family",
						multiSelect: false,
						columns: ["Title", "MailContact", "Status", "FamilyAddress", "Email"]
					};
					this.openLookup(config, this.addContactToFamily, this);
                }
			},

			addContactToFamily: function (args) {
				var bq = this.Ext.create("Terrasoft.BatchQuery");

				Terrasoft.each(this.getSelectedItems(), function (contactId) {
					bq.add(this.createInsertQuery(contactId, args.selectedRows.collection.items[0].Id));
				}, this);

				if (bq.queries.length) {
					bq.execute(this.onBatchInsertResult, this);
					this.unSetMultiSelect();
				}
			},

			onBatchInsertResult: function (result) {
                if (result.success)
					Terrasoft.showMessage(resources.localizableStrings.InsertedWithSuccess);
				else
					Terrasoft.showMessage(resources.localizableStrings.NotInserted);
            },

			createInsertQuery: function (contactId, familyId) {
				var insertQuery = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: "FamilyMember"
				});

				insertQuery.setParameterValue("Family", familyId, this.Terrasoft.DataValueType.GUID);
				insertQuery.setParameterValue("Contact", contactId, this.Terrasoft.DataValueType.GUID);

				return insertQuery;
            },

			init: function () {
				this.callParent(arguments);
				this.set("UseStaticFolders", true);
            }
		}
	};
});
