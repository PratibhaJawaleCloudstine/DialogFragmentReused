sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("empcapnsp.empcapui.controller.Master", {

        onSearch: function (oEvent) {
            const sQuery = oEvent.getParameter("newValue");
            const oTable = this.byId("employeesTable");
            const oBinding = oTable.getBinding("items");

            if (!sQuery) {
                oBinding.filter([]);
                return;
            }

            const aFilters = [
                new Filter("Name", FilterOperator.Contains, sQuery),
                new Filter("Department", FilterOperator.Contains, sQuery)
            ];

            oBinding.filter(new Filter(aFilters, false));
        },
      onAdd: function () {
    this.getOwnerComponent()
        .getRouter()
        .navTo("create");
}
,

   onItemPress: function (oEvent) {
    const oItem = oEvent.getParameter("listItem");
    const sEmpID = oItem.getBindingContext().getProperty("EmpID");

    this.getOwnerComponent()
        .getRouter()
        .navTo("detail", { EmpID: sEmpID });
}



    });
});
