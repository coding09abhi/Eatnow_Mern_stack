const Food = require('../models/food');  
const mongoose = require('mongoose');

const getFoods = async (req, res) => { 
      const foods = await Food.find();  
        res.json(foods);
     }; 

     module.exports = {getFoods};
