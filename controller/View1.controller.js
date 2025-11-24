sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("project1.controller.View1", {

        onBeforeRebindTable: function (oEvent) {

            var oBindingParams = oEvent.getParameter("bindingParams");

            // Expand navigation properties
            oBindingParams.parameters.expand = "Supplier";

            // Select only required fields including expand fields
            oBindingParams.parameters.select = [ "Supplier/Name","Supplier/ContactPhone2",
                "Id","Name","Price", "WeightUnit","ImageUrl","DimensionHeight","AverageRating","RatingCount"
              
            ].join(",");
        }

       
        

    });

});



