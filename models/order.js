const mongoose = require('mongoose');  

const orderSchema = new mongoose.Schema({ 
      user: {
         type: mongoose.Schema.Types.ObjectId,
          ref:"user"
         }, 

        items: [{
            food: {type:String}, 
            quantity:{type:Number}
          }], 
             total:{type:Number} });  

module.exports = mongoose.model("order",orderSchema); 