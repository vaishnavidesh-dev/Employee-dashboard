sap.ui.define([], function () {
    "use strict";

    return {
        statusState: function (sStatus) {
            switch (sStatus) {
                case "Active": return "Success";
                case "On Leave": return "Warning";
                case "Inactive": return "Error";
                default: return "None";
            }
        }
    };
});