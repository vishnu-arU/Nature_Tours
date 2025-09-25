const appError=require('../utils/appError')
const User = require("../models/userModel")

const users=""


exports.getAllUsers=async(req,res)=>{
    const users=await User.find()
    res.status(200).json({
        status:'sucess',
        results:users.length,
        data:{
            users
        }
    })
}
exports.createNewUsers=async(req,res)=>{
    res.status(201).json({
        status:'sucess',
        data:{
            users
        }
    })
}

exports.getSingleUsers=async(req,res)=>{
    const users=await User.findById(req.params.id)
    res.status(200).json({
        status:"sucess",
        data:{
            users
        }
    })
}
exports.getMe=(req,res,next)=>{
    req.params.id=req.user.id
    next()
}

const filterObj=(obj,...allowedfields)=>{
    const newObj={}
    Object.keys(obj).forEach(el=>{
        if(allowedfields.includes(el))newObj[el]=obj[el]
    })
    return newObj
}
exports.updateMe=async(req,res,next)=>{
if(req.body.password||req.body.confirmpassword){
    return next(new appError('this route is not for password updates',400))
}
const filteredBody=filterObj(req.body,'name','email')
const updatedUser=await User.findByIdAndUpdate(req.user.id,filteredBody,{new:true,runValidators:true})
    res.status(200).json({
        status:"sucess",
        data:{
            user:updatedUser
        }

})
}

exports.deleteMe=async(req,res,next)=>{
    await User.findByIdAndUpdate(req.user.id,{active:false})


    res.status(204).json({
        status:'sucess',
        data:null
    })
}


exports.updateUsers=async(req,res)=>{
    res.status(200).json({
        status:"sucess",
    data:{
        users
          }
})
}



exports.deleteUsers=(req,res)=>{
    res.status(200).json({
        status:'sucess',
        data:{
            users
        }
    })
}