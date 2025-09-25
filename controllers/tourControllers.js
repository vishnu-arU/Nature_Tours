
const Tour=require('../models/tourModel')

const tours=''



exports.getAlltours=async(req,res)=>{
    const tour=await Tour.find(req.body)

    res.status(200).json({
        status:'sucess',
        results:tour.length,
        data:{
            tour
        }
    })
}
exports.createNewTours=async(req,res)=>{
    const tour=await Tour.create(req.body)
    res.status(201).json({
        status:'sucess',
        data:{
            tour
        }
    })
}

exports.getSingleTours=async(req,res)=>{
    const tour=await Tour.findById(req.params.id).populate('reviews')
    res.status(200).json({
        status:"sucess",
        data:{
            tour
        }
    })
}
exports.updateTours=(req,res)=>{
    const tour=Tour.findByIdAndUpdate(req.params.id)
    res.status(200).json({
        status:"sucess",
    data:{
        tours
          }
})
}

exports.deleteTours=async(req,res)=>{
    // const tour=await Tour.deleteOne(req.body)
    const tour = await Tour.findByIdAndDelete(req.params.id)
    res.status(200).json({
        status:'sucess',
        data:{
            tour
        }
    })
}