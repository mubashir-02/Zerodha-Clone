const {Schema} = require('mongoose');

const  HoldingsSchema = new Schema({
    name: String,
    qty: Number,
    mode : String,
    price: Number,
   
});

module.exports = HoldingsSchema;