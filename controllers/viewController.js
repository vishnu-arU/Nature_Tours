const Tour=require('../models/tourModel')

exports.getAll=async(req,res)=>{
// get tour data from the collection
const tours=await Tour.find()


    res.status(200).render('overview',{
        title:"AllTours",
        tours
    })
}
exports.getTourDetails=async(req,res)=>{

    const tour = await Tour.findOne({slug:req.params.slug}).populate({
        path:'reviews',
        fields:'review rating user'})
    res.status(200).render('tour',{
        title:"TourDetails",
        tour
    })
}

exports.getLoginForm=(req,res)=>{
    res.status(200).render('login',{
        title:'login'
    })
}
exports.getSignUpForm=(req,res)=>{
    res.status(200).render('signup',{
        title:'signup'
    })
}