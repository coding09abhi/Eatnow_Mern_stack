const express = require('express'); 
const { getFoods } = require('../controllers/foodController');

const routes = express.Router();  
routes.get('/', getFoods); 

module.exports = routes; 