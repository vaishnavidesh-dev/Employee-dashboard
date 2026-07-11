sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "employeedashboard/model/formatter"
], function (Controller, Filter, FilterOperator, formatter) {
    "use strict";

    return Controller.extend("employeedashboard.controller.Master", {

        formatter: formatter,

        onInit: function () {
            this._sSearchQuery = "";
            this._sDepartment = "";
            this._sStatus = "";
        },

        onSearch: function (oEvent) {
            this._sSearchQuery = oEvent.getParameter("newValue");
            this._applyFilters();
        },

        onFilterChange: function () {
            this._sDepartment = this.byId("departmentFilter").getSelectedKey();
            this._sStatus = this.byId("statusFilter").getSelectedKey();
            this._applyFilters();
        },

        onClearFilters: function () {
            this._sSearchQuery = "";
            this._sDepartment = "";
            this._sStatus = "";

            this.byId("searchField").setValue("");
            this.byId("departmentFilter").setSelectedKey("");
            this.byId("statusFilter").setSelectedKey("");

            this._applyFilters();
        },

        _applyFilters: function () {
            var aFilters = [];

            if (this._sSearchQuery) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("fullName", FilterOperator.Contains, this._sSearchQuery),
                        new Filter("department", FilterOperator.Contains, this._sSearchQuery),
                        new Filter("designation", FilterOperator.Contains, this._sSearchQuery)
                    ],
                    and: false
                }));
            }

            if (this._sDepartment) {
                aFilters.push(new Filter("department", FilterOperator.EQ, this._sDepartment));
            }

            if (this._sStatus) {
                aFilters.push(new Filter("status", FilterOperator.EQ, this._sStatus));
            }

            var oBinding = this.byId("employeeTable").getBinding("items");
            oBinding.filter(aFilters);
        },

        onEmployeePress: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext("employeeModel");
            var sEmployeeId = oContext.getProperty("employeeId");

            this.getOwnerComponent().getRouter().navTo("detail", {
                employeeId: sEmployeeId
            });
        }
    });
});