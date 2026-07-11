sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "employeedashboard/model/formatter"
], function (Controller, formatter) {
    "use strict";

    return Controller.extend("employeedashboard.controller.Detail", {

        formatter: formatter,

        onInit: function () {
            this.getOwnerComponent().getRouter()
                .getRoute("detail")
                .attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var sEmployeeId = oEvent.getParameter("arguments").employeeId;
            var oModel = this.getOwnerComponent().getModel("employeeModel");
            var aEmployees = oModel.getProperty("/Employees");

            var iIndex = aEmployees.findIndex(function (oEmp) {
                return oEmp.employeeId === sEmployeeId;
            });

            if (iIndex > -1) {
                this.getView().bindElement({
                    path: "/Employees/" + iIndex,
                    model: "employeeModel"
                });
            }
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("master");
        }
    });
});