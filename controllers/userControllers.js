const User = require("../models/userModel")

const users=""


exports.getAllUsers=async(req,res)=>{
    const users=await User.find(req.body)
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
    res.status(200).json({
        status:"sucess",
        data:{
            users
        }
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