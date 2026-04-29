
// Backend/schemas/OrdersSchemas.js
const { Schema } = require("mongoose");

const OrdersSchema = new Schema({
  // example fields – adjust to your real data
  name:String,
    price:Number,
    qty:Number,
    mode:String,
});

module.exports = { OrdersSchema }; 
