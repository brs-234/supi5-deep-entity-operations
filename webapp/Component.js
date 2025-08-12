sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/brs/sapui5odatamodelapp/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("com.brs.sapui5odatamodelapp.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            var oUIModel = new JSONModel({
                editVisible: true,
                saveVisible: false,
                submitVisible: false,
                cancelVisible: false
            });
            this.setModel(oUIModel, "ui");

            // enable routing
            this.getRouter().initialize();
        }
    });
});