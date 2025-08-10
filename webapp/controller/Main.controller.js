sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.brs.sapui5odatamodelapp.controller.Main", {
        onInit() {
        },
        onNavigation(oEvent){
            const sPath = oEvent.getSource().getBindingContext().getPath();

            let oRouter = this.getOwnerComponent().getRouter();
            // let oRoute = oRouter.getRoute();
            oRouter.navTo("Detail",{
                path:encodeURIComponent(sPath)
            })
        }
    });
});