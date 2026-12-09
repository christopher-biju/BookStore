const express = require('express')
const userController = require('../controllers/userController')
const router = new express.Router()

//registor
router.post('/register',userController.registerContoller)
//login
router.post('/login',userController.loginContoller)

module.exports = router