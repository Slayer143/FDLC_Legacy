define("GiftListDetail", [], function() {
	return {
		entitySchemaName: "GiftList",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		attributes: {
			"ResponsibleId": {
				"dataValueType": Terrasoft.DataValueType.GUID
			}
        },
		messages: {
			"GetContactId": {
				mode: this.Terrasoft.MessageMode.PTP,
				direction: this.Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			getAddRecordButtonVisible: function () {
				if (location.href.indexOf("ContactPageV2") != -1 ||
					location.href.indexOf("ContactSectionV2") != -1)
					return false;

				return true;
            },

			addRecord: function () {
				if (this.sandbox) {
					this.set("ResponsibleId", this.sandbox.publish("GetContactId", null, ["GetContactId"]).value);

					var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: this.entitySchemaName
					});

					esq.addColumn("Responsible");
					esq.addColumn("GiftStorage");

					esq.filters.add("currentResponsible", this.Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL, "Responsible", this.get("ResponsibleId")));

					esq.getEntityCollection(function (result) {
						if (result.success) {
							var existsCollection = [];

							var config = {
								entitySchemaName: "GiftStorage",
								multiSelect: false,
								columns: ["Name"]
							};

							if (result?.collection?.collection?.items?.length > 0) {
								Terrasoft.each(result.collection.collection.items, function (item) {
									existsCollection.push(item.values.GiftStorage.value);
								}, this);
							}

							var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id", existsCollection);
							existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
							existsFilter.Name = "existsFilter";
							config.filters = existsFilter;

							this.openLookup(config, this.addGiftStorageToGiftList, this);
						}
                    }, this);
				}
                else 
					this.callParent(arguments);
			},

			addGiftStorageToGiftList: function (args) {
				var insertQuery = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.entitySchemaName
				});

				insertQuery.setParameterValue("GiftStorage", args.selectedRows.collection.items[0].Id, this.Terrasoft.DataValueType.GUID);
				insertQuery.setParameterValue("Responsible", this.get("ResponsibleId"), this.Terrasoft.DataValueType.GUID);

				insertQuery.execute(this);
				this.updateDetail({ reloadAll: true });
            }
		}
	};
});
