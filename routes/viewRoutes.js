const express=require('express')

const router=express.Router()
const viewController=require('../controllers/viewController')
const authControllers=require('../controllers/authController')

router.use(authControllers.isLoggedIn)

  
router.get('/',viewController.getAll)
router.get('/tour/:slug',viewController.getTourDetails)
router.get('/login',viewController.getLoginForm)
router.get('/signup',viewController.getSignUpForm)


module.exports=router