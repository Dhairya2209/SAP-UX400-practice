sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("demo.practice.practice.controller.View1", {
       onInit: function () {
    var oData = {
        buttonText: "CLICK ME"
    };

    var oModel = new sap.ui.model.json.JSONModel(oData);
    this.getView().setModel(oModel);
},

        onButtonPress: function () {
            var oModel = this.getView().getModel();
            var sCurrentText = oModel.getProperty("/buttonText");

            if (sCurrentText === "CLICK ME") {
                oModel.setProperty("/buttonText", "Clicked!");
            } else {
                oModel.setProperty("/buttonText", "CLICK ME");
            }

            MessageToast.show("Button pressed!");
        }

    });
});