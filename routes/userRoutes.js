const express=require('express')
const router=express.Router()

const userControllers=require('../controllers/userControllers')
const authcontrollers=require('../controllers/authController')
// const authCon=require('../controllers/authCon')



router.post('/signup',authcontrollers.signup)
router.post('/login',authcontrollers.login)
router.post('/forgotpassword',authcontrollers.forgotPassword)
router.post('/resetpassword',authcontrollers.resetPassword)



router.route('/').get(userControllers.getAllUsers).post(userControllers.createNewUsers)
router.route('/:id').get(userControllers.getSingleUsers).patch(userControllers.updateUsers).delete(userControllers.deleteUsers)

module.exports=router