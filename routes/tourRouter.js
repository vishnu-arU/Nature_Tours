const express=require('express')
const router=express.Router()

const tourControllers=require('../controllers/tourControllers')
const authController=require('../controllers/authController')


router.route('/').get(authController.protect,tourControllers.getAlltours).post(authController.protect,tourControllers.createNewTours)
router.route('/:id').get(authController.protect,tourControllers.getSingleTours).patch(authController.protect,tourControllers.updateTours).delete(authController.protect,authController.restrict('admin','guide'),tourControllers.deleteTours)

module.exports=router