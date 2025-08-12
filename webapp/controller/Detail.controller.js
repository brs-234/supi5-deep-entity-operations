sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.brs.sapui5odatamodelapp.controller.Detail", {
        onInit() {
            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.attachRouteMatched(this._onPatternMatched, this);

            // let oModel = this.getView().getModel('PostModel');
            // this.getView().byId('table').setModel(oModel, 'PostProductsModel');
        },
        _onPatternMatched(oEvent){
            let oArgument = oEvent.getParameters().arguments;
            let sPath = decodeURIComponent(oArgument.path);

            if(sPath){
                this.getView().byId('productForm').bindElement({
                    path: sPath                    
                })
            }
            
        },
        onEdit(oEvent){

            this._toggleButtons(true)
        },

        onSave(oEvent){
            let oDataModel = this.getView().getModel('PostModel');
            this.oContext = oDataModel.createEntry("/Products", {
                properties: {
                    ID: this.getView().byId("inputProductID").getValue(),
                    Name: this.getView().byId("inputProductName").getValue(),
                    Description: this.getView().byId("inputUnit").getValue(),
                    Price: this.getView().byId("inputPrice").getValue()
                }
            });
            // this.getView().setBindingContext(this.oContext);
            // this.getView().bindElement(this.oContext.sPath);
            // // this._toggleButtons(false);

            this.getView().byId('productForm1').setBindingContext(this.oContext, 'PostModel');
            this.getView().byId('productForm1').bindElement({
                path: this.oContext.sPath,
                model: 'PostModel'
            });

        },
        onSubmit(oEvent){
            console.log(this.oContext);
            let oModel = this.getView().getModel("PostModel");
            oModel.submitChanges({
                success: () => {
                    this._toggleButtons(false);
                },
                error: (oError) => {
                    console.error("Error submitting changes:", oError);
                }
            });
            this._toggleButtons(false);
            let oListBinding = this.getView().byId('table').getBinding('rows');
            oListBinding.refresh();


        },
        onDelete(oEvent){
            let oButton = oEvent.getSource();
            let oContext = oButton.getBindingContext("PostModel");
            if(oContext){
                let sPath = oContext.getPath();
                let oModel = this.getView().getModel("PostModel");
                oModel.remove(sPath, {
                    success: () => {
                        console.log("Product deleted successfully.");
                    },
                    error: (oError) => {
                        console.error("Error deleting product:", oError);
                    }
                });
            }
        },
        onCancel(oEvent){
            this._toggleButtons(false);
         
        },
        _toggleButtons(bEditMode) {
            let oUIModel = this.getView().getModel("ui");
            oUIModel.setProperty("/editVisible", !bEditMode);
            oUIModel.setProperty("/saveVisible", bEditMode);
            oUIModel.setProperty("/submitVisible", bEditMode);
            oUIModel.setProperty("/cancelVisible", bEditMode);
            this.getView().setModel(oUIModel, "ui");}
                   
    });
});