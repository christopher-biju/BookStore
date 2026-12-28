const express = require('express')
const userController = require('../controllers/userController')
const authMiddleware = require('../middlewares/authMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')
const bookController = require('../controllers/bookController')
const router = new express.Router()

// registor
router.post('/register', userController.registerContoller)
// login
router.post('/login', userController.loginContoller)
// google login
router.post('/google-login', userController.googleLoginController)
// user Edit
router.put('/user/:id', authMiddleware, multerMiddleware.single('picture'), userController.userEditController)
// add books
router.post('/books', authMiddleware, multerMiddleware.array('uploadImages'), bookController.addBookController)



module.exports = router