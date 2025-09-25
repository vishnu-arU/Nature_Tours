const express=require('express')
const router=express.Router({mergeParams:true})

const reviewController=require('../controllers/reviewContollers')
const authController=require('../controllers/authController')


router.route('/').get(authController.protect,reviewController.getAllReviews).post(authController.protect,authController.restrict('user'),reviewController.createNewReviews)
// router.route('/:id').get(reviewController.getSingleReviews).patch(reviewController.updateReviews).delete(reviewController.deleteReviews)

module.exports=router