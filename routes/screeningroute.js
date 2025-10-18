const screeningRoute = require('express').Router();
const { screeningDBInsert } = require('../controller/screeningController');



screeningRoute.post("/screening-insert",screeningDBInsert);



module.exports = screeningRoute;