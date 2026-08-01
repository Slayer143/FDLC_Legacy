define("SocialFeed", ["FDLCConstants"], function (FDLCConstants) {
	return {
		attributes: {
			"FeedObjectsData": {
				"dataValueType": this.Terrasoft.DataValueType.COLLECTION,
				"value": this.Ext.create("Terrasoft.BaseViewModelCollection")
			}
		},
		messages: {
		},
		modules: /*SCHEMA_MODULES*/{}/*SCHEMA_MODULES*/,
		details: /*SCHEMA_DETAILS*/{
		}/*SCHEMA_DETAILS*/,
		businessRules: /*SCHEMA_BUSINESS_RULES*/{}/*SCHEMA_BUSINESS_RULES*/,
		methods: {
			// @override:
			//init: function () {
			//	const historyState = this.sandbox.publish("GetHistoryState");
			//	this.set("MasterRecordId", historyState.hash.recordId);
			//	this.callParent(arguments);
			//},

			//// @override:
			//onInsertSocialMessageReceived: function () {
			//	this.callParent(arguments);
			//	// @!require refactoring
			//	setTimeout(() => {
			//		this.removeDoublicates();
			//	}, 200);
			//},

			///*
			//*/
			//// #region
			//// @override:
			//publishSocialMessage: function () {
			//	if (!this.validateNewSocialMessageData()) {
			//		return;
			//	}
			//	const historyState = this.sandbox.publish("GetHistoryState");

			//	if (historyState.hash.entityName != "SocialChannelPageV2") {
			//		Terrasoft.chain(
			//			function (next, feed) {
			//				this.setFeedObjectsCollection(next, feed);
			//			},
			//			function (next, feed) {
			//				this._stdPublishSocialMessage();
			//				this._publishSocialMessage(feed);
			//				next();
			//			},
			//			this);
   //             }

			//	else if (historyState.hash.entityName == "SocialChannelPageV2") {
			//		this._stdPublishSocialMessage();
   //             }
			//},

			//// @comment: главные методы для отправки сообщения
			//_publishSocialMessage: function (feed) {
			//	var socialMessageData = this.getNewSocialMessageData(feed);
			//	this.insertSocialMessage(socialMessageData, this.socialMessageInserted, this);
			//	this.updateSubscribeAction();
			//	this.saveCurrentChannelToProfile();
			//},
			//_stdPublishSocialMessage: function () {
			//	var socialMessageData = this.getStdSocialMessageData();
			//	this.insertSocialMessage(socialMessageData, this.socialMessageInserted, this);
			//	this.updateSubscribeAction();
			//	this.saveCurrentChannelToProfile();
   //         },

			//getNewSocialMessageData: function (feed) {
			//	return {
			//		entitySchemaId: FDLCConstants.Feed.SocialFeed,
			//		entityId: feed?.values?.SocialFeedId,
			//		message: this.get("SocialMessageText"),
			//		sandbox: this.sandbox
			//	}; 
			//},

			//// @override
			//getStdSocialMessageData: function () {
			//	var socialChannel = this.get("SocialChannel");
			//	return {
			//		entitySchemaId: this.get("entitySchemaUId"),
			//		entityId: socialChannel.value,
			//		message: this.get("SocialMessageText"),
			//		sandbox: this.sandbox
			//	};
			//},

			//getFeedColumn: function (arg) {
			//	const c = FDLCConstants.Feed;
			//	switch (arg) {
			//		case "ContactPageV2": return c.Contacts;
			//		case "ClientPage": return c.Clients;
			//		case "ContractPage": return c.Contracts;
			//		case "AccountPageV2": return c.Accounts;
			//		default: return null;
   //             }
			//},

			//getPageName: function (arg) {
			//	const c = FDLCConstants.Feed;
			//	switch (arg) {
			//		case c.Contacts: return "ContactPageV2";
			//		case c.Clients: return "ClientPage";
			//		case c.Contracts: return "ContractPage";
			//		case c.Accounts: return "AccountPageV2";
			//		default: return null;
			//	}
			//},

			//// @comment: FeedObjectsData
			//setFeedObjectsCollection: function (callback, scope, feed) {
			//	const historyState = this.sandbox.publish("GetHistoryState");
			//	var feed = historyState.hash.entityName;
			//	var esq = this.Ext.create("Terrasoft.EntitySchemaQuery", {
			//		rootSchemaName: "FeedObjects"
			//	});
			//	esq.addColumn("SocialFeedId");
			//	esq.addColumn("Feed");

			//	var filterGroup = new this.Terrasoft.createFilterGroup();
			//	filterGroup.add("IdFilter", this.Terrasoft.createColumnFilterWithParameter(
			//		this.Terrasoft.ComparisonType.EQUAL, "Feed", this.getFeedColumn(feed)));
			//	esq.filters.addItem(filterGroup);

			//	var collection = this.get("FeedObjectsData");
			//	collection.clear();

			//	esq.getEntityCollection(function (response) {
			//		var entities = response.collection;
			//		if (entities.getCount() > 0) {
			//			collection.loadAll(entities);
			//			callback.call(scope || this, collection.collection);
			//		}
			//		callback.call(scope || this, feed);
			//	}, this);
			//},
			//// #endregion

			///*
			//*/
			//removeDoublicates: function () {
			//	const historyState = this.sandbox.publish("GetHistoryState");
			//	document.querySelectorAll('a[class="t-label label-link entity label-url"]').forEach(el => {
			//		if (!el.href.includes(historyState.hash.recordId)) {
			//			let postItemContainer = el.parentNode.parentNode.parentNode.parentNode.parentNode;
			//			let sidebarModule = el.parentNode.parentNode.parentNode.parentNode.parentNode.parentNode;
			//			sidebarModule.removeChild(postItemContainer);
			//		}
			//	});
			//},

			///*
			//*/
			//// #region
			//getFeedActionMenuItems: function () {
			//	var items = [{
			//		caption: { bindTo: "Resources.Strings.SortCreatedOn" },
			//		click: { bindTo: "onCreatedOnSortClick" },
			//		enabled: true
			//	}, {
			//		caption: { bindTo: "Resources.Strings.SortLastActionOn" },
			//		click: { bindTo: "onLastActionOnSortClick" },
			//		enabled: true
			//	}, {
			//		caption: { bindTo: "Resources.Strings.SetFeedFilter" },
			//		click: { bindTo: "openFeedLookup" },
			//		enabled: true
			//	}];
			//	if (this.$IsSubscriptionEnabled) {
			//		items.push({
			//			caption: { bindTo: "getChangeUserSubscriptionCaption" },
			//			enabled: { bindTo: "getChangeUserSubscriptionIsEnabled" },
			//			click: { bindTo: "provideSubscriptionAction" }
			//		});
			//	}
			//	return items;
			//},

			//openFeedLookup: function () {
			//	var config = {
			//		entitySchemaName: "Feed",
			//		multiSelect: true,
			//		columnName: "Name",
			//		hideActions: true,
			//		selectedRows: [],
			//		filters: null,
			//		sortedColumns: [{
			//			name: "Name",
			//			orderPosition: 1,
			//			orderDirection: this.Terrasoft.core.enums.OrderDirection.ASC
			//		}]
			//	};
			//	this.openLookup(config, this.choiseLookupFilter, this);
			//},

			//choiseLookupFilter: function (result) {
			//	const entities = result.selectedRows.collection.items;
			//	var feedIds = [];
			//	if (entities.length > 0) {
			//		entities.forEach(item => {
			//			feedIds.push(this.getPageName(item.Id));
			//		});
			//	}
			//	this.removeFromLookupFilter(feedIds);
			//},

			//removeFromLookupFilter: function (feedFilter) {
			//	document.querySelectorAll('a[class="t-label label-link entity label-url"]').forEach(el => {
			//		var condition = false;
			//		feedFilter.forEach(page => {
			//			if (el.href.includes(page)) {
			//				condition = true;
			//				return;
			//			}
			//		});
			//		if (!condition) {
			//			let postItemContainer = el.parentNode.parentNode.parentNode.parentNode.parentNode;
			//			let sidebarModule = el.parentNode.parentNode.parentNode.parentNode.parentNode.parentNode;
			//			sidebarModule.removeChild(postItemContainer);
			//		}
			//	});
			//}
			//// #endregion
		},
		dataModels: /*SCHEMA_DATA_MODELS*/{}/*SCHEMA_DATA_MODELS*/,
		diff: /*SCHEMA_DIFF*/[
		]/*SCHEMA_DIFF*/
	};
});