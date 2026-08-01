define("ResidentCountryLookupPageModule", ["LookupPage", "LookupPageViewGenerator", "LookupPageViewModelGenerator",
	"ProcessModuleUtilities", "LookupUtilities", "css!LookupPageCSS"],
	function(LookupPage, LookupPageViewGenerator, LookupPageViewModelGenerator, ProcessModuleUtilities) {
		return Ext.define("Terrasoft.configuration.ResidentCountryLookupPageModule", {
			alternateClassName: "Terrasoft.ResidentCountryLookupPageModule",
			extend: "Terrasoft.LookupPage",
			gridWrapClasses: ["custom-lookup-control"],

			generateViewModel: function() {
                var vm = this.callParent(arguments);
                
				this.getSelectViewModel = vm.getSelect.bind(vm);
				vm.getSelect = this.getSelect.bind(this);

				return vm;
			},
			getSelectViewModel: {},

			
			getSelect: function(){
				var select = this.getSelectViewModel();

				var priorityColumn = select.addColumn("Sort");
				priorityColumn.orderDirection = Terrasoft.OrderDirection.ASC;
				priorityColumn.orderPosition = 0;

				return select;
			},

		});
	}
);