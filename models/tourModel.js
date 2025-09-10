const mongoose=require('mongoose')
const tourSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        required:true
    },
    duration:{
        type:Number,
        required:[true,"a tour must have a duration"]
    },
    maxGroupSize:{
        type:Number,
        required:[true,'a tour must have a maxGroupSize']
    },
    difficulty:{
        type:String,
        required:[true,'a tour must have difficulty mentioned']
    },
    ratingAverage:{
        type:Number,
        default:4.5
    },ratingQuantity:{
        type:Number,
        default:0
    },
    priceDiscount:Number,
    summary:{
        type:String,
        trim:true,
        required:true
    },
    description:{
        type:String,
        trim:true
    },
    imageCover:{
        type:String,
        trim:true,
        required:[true,'a tour must have a coverimage']
    },
    images:[String],
    createdAt:{
        type:Date,
        default:Date.now(),
        select:false
    },
    startDates:[Date]
    
    
    
    

});
const Tour=mongoose.model('Tour',tourSchema)
module.exports=Tour