// Backend/model/OrdersModel.js
const { model } = require("mongoose");
const { OrdersSchema } = require("../schemas/OrdersSchemas"); // adjust path if needed

// create the model (do NOT use `new`)
const OrdersModel =new model("Order", OrdersSchema);

// Export the model. Use the same identifier you created.
module.exports ={ OrdersModel };
