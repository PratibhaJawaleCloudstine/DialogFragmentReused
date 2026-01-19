sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment"
], function (Controller, Fragment) {
    "use strict";

    return Controller.extend("empcapnsp.empcapui.controller.Detail", {

        onInit: function () {

            // 🔴 THIS WAS MISSING
            const oViewModel = new sap.ui.model.json.JSONModel({
                createMode: false
            });

            this.getView().setModel(oViewModel, "view");
            this._oViewModel = oViewModel;

            this.getOwnerComponent()
                .getRouter()
                .getRoute("detail")
                .attachPatternMatched(this._onRouteMatched, this);

            this.getOwnerComponent()
                .getRouter()
                .getRoute("create")
                .attachPatternMatched(this._onRouteMatched, this);
        }

        ,

        _onRouteMatched: function (oEvent) {
            const sRouteName = oEvent.getParameter("name");
            const oView = this.getView();
            const oModel = oView.getModel();

            if (sRouteName === "create") {
                // CREATE
                const oListBinding = oModel.bindList("/Employees");
                const oContext = oListBinding.create({
                    EmpID: "",
                    Name: "",
                    Department: "",
                    Role: "",
                    Email: ""
                });

                oView.setBindingContext(oContext);
                this._oViewModel.setProperty("/createMode", true);
                return;
            }

            // EDIT
            const sEmpID = oEvent.getParameter("arguments").EmpID;

            oView.bindElement({
                path: "/Employees('" + sEmpID + "')"
            });

            this._oViewModel.setProperty("/createMode", false);
        }

        ,


        // ✏️ EDIT MODE
        _onEdit: function (oEvent) {
            const sEmpID = oEvent.getParameter("arguments").EmpID;

            this.getView().bindElement({
                path: "/Employees('" + sEmpID + "')"
            });

            this.byId("page").setTitle("Edit Employee");
        },

        // ➕ CREATE MODE
        _onCreate: function () {
            const oModel = this.getView().getModel();

            // 🔑 Create via ListBinding (V4)
            const oListBinding = oModel.bindList("/Employees");
            const oContext = oListBinding.create({
                EmpID: "",
                Name: "",
                Department: "",
                Role: "",
                Email: ""
            });

            this.getView().setBindingContext(oContext);
            this.byId("page").setTitle("Add Employee");
        },

        // 💾 SAVE
        onSave: function () {
            const oModel = this.getView().getModel();

            oModel.submitBatch()
                .then(() => {
                    sap.m.MessageToast.show("Employee saved");
                    this.getOwnerComponent().getRouter().navTo("master");
                })
                .catch(err => {
                    console.error(err);
                    sap.m.MessageToast.show("Save failed");
                });
        }

        ,

        // ❌ CANCEL
        onCancel: function () {
            const oModel = this.getView().getModel();
            oModel.resetChanges("$$updateGroup");
            this.getOwnerComponent().getRouter().navTo("master");
        }
        ,

        // 🔍 Department VH
        onVH: function () {
            if (!this._vh) {
                Fragment.load({
                    name: "empcapnsp.empcapui.fragment.DepartmentVH",
                    controller: this
                }).then(oDialog => {
                    this._vh = oDialog;
                    this.getView().addDependent(oDialog);
                    oDialog.open();
                });
            } else {
                this._vh.open();
            }
        },

        onConfirm: function (oEvent) {
            const sDept = oEvent.getParameter("selectedItem").getTitle();
            this.getView().getBindingContext().setProperty("Department", sDept);
        }
    });
});
