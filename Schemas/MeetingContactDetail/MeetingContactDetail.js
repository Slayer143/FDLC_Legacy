define("MeetingContactDetail", [], function() {
	return {
		entitySchemaName: "MeetingContact",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
		methods: {
			addRecord: function () {
				this.openContactLookup();
			},

			openContactLookup: function () {
				var existsCollection = [];

				Terrasoft.each(this.get("Collection").collection.items, function (item) {
					existsCollection.push(item.values.Contact.value);
				}, this);

				var config = {
					entitySchemaName: "Contact",
					multiSelect: true,
					columns: ["Name", "Email", "Phone"]
				};

				if (existsCollection.length > 0) {
					var existsFilter = Terrasoft.createColumnInFilterWithParameters("Id",
						existsCollection);
					existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
					existsFilter.Name = "existsFilter";
					config.filters = existsFilter;
				}
				this.openLookup(config, this.addCallBack, this);
			},

			addCallBack: function (args) {
				var bq = this.Ext.create("Terrasoft.BatchQuery");
				this.selectedRows = args.selectedRows.getItems();

				this.selectedRows.forEach(function (item) {
					bq.add(this.getMeetingContactInsertQuery(item));
				}, this);

				if (bq.queries.length) {
					this.showBodyMask.call(this);
					bq.execute(this.onMeetingContactInsert, this);
				}
			},

			getMeetingContactInsertQuery: function (item) {
				var insert = Ext.create("Terrasoft.InsertQuery", {
					rootSchemaName: this.entitySchemaName
				});
				insert.setParameterValue("Contact", item.Id, this.Terrasoft.DataValueType.GUID);
				insert.setParameterValue("Meeting", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);
				return insert;
			},

			onMeetingContactInsert: function (response) {
				this.hideBodyMask.call(this);
				this.beforeLoadGridData();
				var filterCollection = [];
				response.queryResults.forEach(function (item) {
					filterCollection.push(item.id);
				});
				var esq = Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: this.entitySchemaName
				});
				this.initQueryColumns(esq);
				esq.filters.add("recordId", Terrasoft.createColumnInFilterWithParameters("Id", filterCollection));
				esq.getEntityCollection(function (response) {
					this.afterLoadGridData();
					if (response.success) {
						var responseCollection = response.collection;
						this.prepareResponseCollection(responseCollection);
						this.getGridData().loadAll(responseCollection);
					}
				}, this);
			},

			deleteRecords: function () {
				var selectedRows = this.getSelectedItems();
				if (selectedRows.length > 0) {
					this.set("SelectedRows", selectedRows);
					this.callParent(arguments);
				}
			},

			getCopyRecordMenuItem: Terrasoft.emptyFn,
			getEditRecordMenuItem: Terrasoft.emptyFn,
			getDataImportMenuItem: Terrasoft.emptyFn,
			editRecord: Terrasoft.emptyFn,
			editCurrentRecord: Terrasoft.emptyFn,
		}
	};
});
