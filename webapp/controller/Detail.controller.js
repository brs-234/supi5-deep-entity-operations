sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.brs.sapui5odatamodelapp.controller.Detail", {
        onInit() {
            let oRouter = this.getOwnerCompnonent().getRouter();
            oRouter.attachPatternMatched(this._onPatternMatched, this);
        },
        _onPatternMatched(oEvent){
            let oArgument = oEvent.getParamters().arguments;
            let sPath = decodeURIComponent(oArgument.path);

            if(sPath){
                this.getView().bindElement({
                    path: sPath                    
                })
            }

        }
    });
});