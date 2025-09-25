const express=require('express')
const router=express.Router()

const tourControllers=require('../controllers/tourControllers')
const authController=require('../controllers/authController')
// const reviewController=require('../controllers/reviewContollers')
const reviewRouter=require('../routes/reviewRouter')


router.route('/').get(tourControllers.getAlltours).post(authController.protect,tourControllers.createNewTours)
router.route('/:id').get(authController.protect,tourControllers.getSingleTours).patch(authController.protect,tourControllers.updateTours).delete(authController.protect,authController.restrict('admin','guide'),tourControllers.deleteTours)



router.use('/:tourId/reviews',reviewRouter)
module.exports=router