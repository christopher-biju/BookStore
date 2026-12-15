const express = require('express')
const userController = require('../controllers/userController')
const router = new express.Router()

// registor
router.post('/register', userController.registerContoller)
// login
router.post('/login', userController.loginContoller)
// google login
router.post('/google-login', userController.googleLoginController)

module.exports = router