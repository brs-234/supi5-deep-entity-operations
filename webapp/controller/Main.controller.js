sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.brs.sapui5odatamodelapp.controller.Main", {
        onInit() {
        },
        onAfterRendering() {
            var oList = this.getView().byId("list");
            var itemsBinding = oList.getBinding("items");
            itemsBinding.attachEvent("dataReceived",() => {
               if(itemsBinding.isLengthFinal() && itemsBinding.isFirstCreateAtEnd() == undefined) {
                    this.onCreateActivateProduct()
                }
            });

        },
        onCreateActivateProduct(oEvent) {
            if(oEvent){
                let oContext = oEvent.getParameter('context');
                if(!oContext.getProperty("ProductID")) {
                    oEvent.preventDefault();
                    return;
                }
                 
            }
            let oItemsBinding = this.getView().byId("list").getBinding("items");
            oItemsBinding.create({
                ProductName: "New Product",
                UnitPrice: 10,
                QuantityPerUnit: "1 unit"
            }, true, {
                inactive: true
            });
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