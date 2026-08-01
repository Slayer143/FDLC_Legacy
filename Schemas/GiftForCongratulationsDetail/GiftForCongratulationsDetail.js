define("GiftForCongratulationsDetail", ["GiftForCongratulationsDetailResources"], function(resources) {
	return {
		entitySchemaName: "GiftForCongratulations",
		messages: {
			"GetClientGiftsGiftListId": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
            }
        },
		attributes: {
			"MasterRecordId": {
				"dataValueType": Terrasoft.DataValueType.GUID
			},
			"MasterColumnName": {
				"dataValueType": Terrasoft.DataValueType.GUID
			}
		},
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			addRecord: function () {
				if (this.sandbox) {
					if (this.sandbox.id.indexOf("GiftList") != -1) {
						this.set("MasterColumnName", "GiftList");
						this.set("MasterRecordId", this.get("MasterRecordId"));
					}

					if (this.sandbox.id.indexOf("ClientGifts") != -1) {
						this.set("MasterColumnName", "GiftList");

						var giftListId = this.sandbox.publish("GetClientGiftsGiftListId", null, ["GetClientGiftsGiftListId"]);

						if (giftListId) {
							this.set("MasterRecordId", giftListId);
						}
						else {
							Terrasoft.showErrorMessage(resources.localizableStrings.ClientGiftListIdIsNotSet);
							return;
                        }
					}

					if (this.sandbox.id.indexOf("UpcomingEvents") != -1) {
						this.set("MasterColumnName", "UpcomingEvents");
						this.set("MasterRecordId", this.get("MasterRecordId"));
                    }

					var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: this.entitySchemaName
					});

					esq.addColumn(this.get("MasterColumnName"));
					esq.addColumn("GiftStorage");

					esq.filters.add("currentResponsible", this.Terrasoft.createColumnFilterWithParameter(
						Terrasoft.ComparisonType.EQUAL, this.get("MasterColumnName"), this.get("MasterRecordId")));

					esq.getEntityCollection(function (result) {
						if (result.success) {
							var existsCollection = [];

							var config = {
								entitySchemaName: "GiftStorage",
								multiSelect: false,
								columns: ["Name", "Owner", "Price"]
							};

							if (result?.collection?.collection?.items?.length > 0) {
								Terrasoft.each(result.collection.collection.items, function (item) {
									existsCollection.push(item.values.GiftStorage.value);
								}, this);

								var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id", existsCollection);
								existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
								existsFilter.Name = "existsFilter";
								config.filters = existsFilter;
							}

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
				insertQuery.setParameterValue(this.get("MasterColumnName"), this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);

				insertQuery.execute(this);
				this.sandbox.publish("UpdateDetail", { reloadAll: true }, [this.sandbox.id]);
			}
		}
	};
});
