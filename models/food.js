const mongoose = require('mongoose');  

const foodSchema = new mongoose.Schema(
    {  
        name: {type:String},
        price:{type:Number},  
        image: {type:String}

    });  
module.exports = mongoose.model("food",foodSchema); 