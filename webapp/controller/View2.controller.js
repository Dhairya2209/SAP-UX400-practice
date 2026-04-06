
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(controller,MessageToast){
    "use strict";
    return controller.extend("demo.practice.practice.controller.View2",{
        onInputChange: function(oEvent){
            var sValue = oEvent.getParameter("value");
            var bEnable = sValue.trim().length >0;

            this.byId("submitButton").setEnabled(bEnable);
        },
        onSubmit:function () {
            MessageToast.show("button clicked");
        }
    });
});
