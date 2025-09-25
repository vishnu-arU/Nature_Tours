const express=require('express')
const router=express.Router()

const userControllers=require('../controllers/userControllers')
const authcontrollers=require('../controllers/authController')
// const authCon=require('../controllers/authCon')



router.post('/signup',authcontrollers.signup)
router.post('/login',authcontrollers.login)
router.get('/logout',authcontrollers.logout)

router.get('/me',authcontrollers.protect,userControllers.getMe,userControllers.getSingleUsers)
router.post('/forgotpassword',authcontrollers.forgotPassword)
router.patch('/resetpassword/:token',authcontrollers.resetPassword)


router.patch('/updateMyPassword',authcontrollers.protect,authcontrollers.updatePassword)
router.patch('/updateMe',authcontrollers.protect,userControllers.updateMe)
router.delete('/deleteMe',authcontrollers.protect,userControllers.deleteMe)





router.route('/').get(userControllers.getAllUsers).post(userControllers.createNewUsers)
router.route('/:id').get(userControllers.getSingleUsers).patch(userControllers.updateUsers).delete(userControllers.deleteUsers)

module.exports=router