const mongoose=require('mongoose')
const slugify = require('slugify');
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
    startDates:[Date],
    startLocation:{
        type:{
            type:String,
            default:'Point',
            enum:['Point']
    
        },coordinates:[Number],
        address:String,
        description:String
    },
    slug:{
        type:String
    },locations:[{
        type:{
            type:String,
            default:'Point',
            enum:['Point']     
        },coordinates:[Number],
        address:String,
        description:String,
        day:Number
    }],
    guides:[{
        type:mongoose.Schema.ObjectId,
        ref:'User'
    }]

},{
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});

// this is embedding this is avoided
// tourSchema.pre('save',async function(next){
// const guidesPromises=this.guide.map(async id =>await User.findById(id))
// this.guides=await promise.all(guidesPromises)

//     next();
// })
tourSchema.pre('save', function(next) {
    this.slug = slugify(this.name, { lower: true });
    next();
  });

tourSchema.virtual('reviews',{
    ref:'Review',
    foreignField:'tour',
    localField:'_id'
})

tourSchema.pre(/^find/,function(next){
    this.populate({
        path:'guides',
        select:'-__v -passwordChangedAt'

    })
    next();
})

const Tour=mongoose.model('Tour',tourSchema)
module.exports=Tour