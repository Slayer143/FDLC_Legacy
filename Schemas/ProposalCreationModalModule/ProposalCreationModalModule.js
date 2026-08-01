  define("ProposalCreationModalModule", ["ModalBox", "BaseSchemaModuleV2"],
	function () {
		Ext.define("Terrasoft.configuration.ProposalCreationModalModule", {
			extend: "Terrasoft.BaseSchemaModule",
			alternateClassName: "Terrasoft.ProposalCreationModalModule",
			
			/**
			 * @inheritDoc Terrasoft.BaseSchemaModule#generateViewContainerId
			 * @overridden
			 */
			generateViewContainerId: false,

			_messages: {
				"CallOnChangedBusinessImpact": {
					"mode": Terrasoft.MessageMode.PTP,
					"direction": Terrasoft.MessageDirectionType.PUBLISH
				}
            },

			/**
			 * @inheritDoc Terrasoft.BaseSchemaModule#initSchemaName
			 * @overridden
			 */
			initSchemaName: function () {
				this.schemaName = "ProposalCreationModalPage";
			},

			init: function () {
				this.callParent(arguments);
				this.sandbox.registerMessages(this._messages);
            },

			/**
			 * @overridden
			 */
			createViewModel: function (viewModelClass) {
				var viewModel = this.callParent(arguments);
				var parameters = this.parameters;
				if (parameters) {
					viewModel.set("OpportunityId", parameters.opportunityId);
				}
				return viewModel;
			},
			
			/**
			 * @inheritDoc Terrasoft.BaseSchemaModule#initHistoryState
			 * @overridden
			 */
			initHistoryState: Terrasoft.emptyFn,
		});
		return Terrasoft.ProposalCreationModalModule;
	}); 