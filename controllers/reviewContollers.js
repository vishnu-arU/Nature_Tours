
const Review=require('../models/reviewModel')


exports.getAllReviews=async(req,res)=>{
    let filter={}

    if(req.params.tourId)filter={tour:req.params.tourId}
    const review=await Review.find(filter)

    res.status(200).json({
        status:'sucess',
        results:review.length,
        data:{
            review
        }
    })
}
exports.createNewReviews=async(req,res)=>{
    if(!req.body.tour)req.body.tour=req.params.tourId
    if(!req.body.user)req.body.user=req.user.id

    const review=await Review.create(req.body)
    res.status(201).json({
        status:'sucess',
        data:{
            review
        }
    })
}

// exports.getSingleReviews=async(req,res)=>{
//     const review=await Review.findById(req.params.id)
//     res.status(200).json({
//         status:"sucess",
//         data:{
//             review
//         }
//     })
// }
// exports.updateReviews=async (req,res)=>{
//     const review=await Review.findByIdAndUpdate(req.params.id)
//     res.status(200).json({
//         status:"sucess",
//     data:{
//         review
//           }
// })
// }

// exports.deleteReviews=async(req,res)=>{
//     // const tour=await Tour.deleteOne(req.body)
//     const review = await Review.findByIdAndDelete(req.params.id)
//     res.status(200).json({
//         status:'sucess',
//         data:{
//             review
//         }
//     })
// }