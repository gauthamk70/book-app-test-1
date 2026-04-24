

const express = require('express')
const userController = require('../controller/userController')
const bookController = require('../controller/bookController')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerMiddleware = require('../middleware/multerMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

const router = new express.Router()

// register
router.post('/register', userController.registerController)

// login
router.post('/login', userController.loginController)

// google-login
router.post('/google-login', userController.googleLoginController)

// home-books
router.get('/home-books', bookController.getHomeBooksController)


// --------------Authorised user routes------------------------
// add book
router.post('/user/add-book', jwtMiddleware, multerMiddleware.array('uploadImg', 3), bookController.addBookController)
// get all user books
router.get('/all-books', jwtMiddleware, bookController.getAllUserBookController)
// get user profile books
router.get('/user-books', jwtMiddleware, bookController.getUserProfileBookController)
// get user purchased book
router.get('/user-books/buy', jwtMiddleware, bookController.getPurchaseBookController)
// view book
router.get('/view/:id', jwtMiddleware, bookController.viewBookController)
// update user
router.put('/user/:id/edit', jwtMiddleware, multerMiddleware.single('picture'), userController.editUserController)
// makePayment
router.put('/user/:id/buy', jwtMiddleware, bookController.bookPaymentController)
// remove book
router.delete('/user/:id/delete', jwtMiddleware, bookController.removeBooksController)

// --------------Admin routes------------------------

// get all books
router.get('/admin/all-books',adminMiddleware,bookController.getAllBooksController)
// get all users
router.get('/admin/all-users',adminMiddleware,userController.getAllUsersController)
// updateStaus
router.put('/admin/:id/update',adminMiddleware,bookController.updateBookStatusController )


module.exports = router