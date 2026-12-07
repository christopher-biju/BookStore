const express = require('express')
const userController = require('../controllers/userController')
const router = new express.Router()

router.post('/register',userController.registerContoller)

module.exports = router