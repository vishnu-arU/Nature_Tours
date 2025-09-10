const User=require('../models/userModel')
const { promisify }=require('util')
const catchAsync=require('../utils/catchAsync')
const jwt=require('jsonwebtoken')
const appError=require('../utils/appError')

const signToken=id=>{

return jwt.sign({id},process.env.JWT_TOKEN,{
    expiresIn:process.env.JWT_EXPIRES_IN
})
}

exports.signup = catchAsync(async(req,res,next)=>{
const newUser = await User.create({
    name:req.body.name,
    email:req.body.email,
    password:req.body.password,
    confirmpassword:req.body.confirmpassword
})
const token=signToken(newUser._id)

res.status(201).json({
    status:'sucess',
    token,
    data:{
        
        newUser
    }
})
})

exports.login=async(req,res,next)=>{
    const { email,password }=req.body
    
// 1)check if email and username exists
if (!email||!password){
   return  next(new appError('please enter the email and password',400))
}
// 2)check if the user exists &password  is correct
const user=await User.findOne({email}).select('+password')
// console.log(user)
// const correct=await user.correctPassword(password,user.password)
if(!user||!await user.correctPassword(password,user.password)){
    return next(new appError("please enter correct username and password",401))

}
// 3)if everthing is ok login
const token=signToken(user._id)
res.status(200).json({
    status:"sucess",
    token
})

}

exports.protect=catchAsync(async(req,res,next)=>{
// 1)getting the token and see if  its there
let token;
if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
    token = await req.headers.authorization.split(' ')[1]
}
if(!token){
    return next(new appError('your are no login to view this please kindly login to acess the page',401 ))
}

// 2)verfying the token
const decoded=await promisify(jwt.verify)(token,process.env.JWT_TOKEN)
console.log(decoded)
// 3)check if the user still exists

const freshUser=await User.findById(decoded.id)
if(!freshUser){
    return next(new appError('the token belong to the user doesnot exists',401))
}
// 4)check if the userchanged password
if(freshUser.changedPassword(decoded.iat)){
    return next(new appError('the user has changed password recently.please login again  ',400))

}
req.user=freshUser 
    next()

})

exports.restrict=(...roles)=>{
    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return next(new appError('you donot have access to delete this',403))
        }
        next()
    }
}

exports.forgotPassword=async(req,res,next)=>{
    // 1) check if user/email.valid
    const user=await User.findOne({email:req.body.email})
    if(!user){
       return  next(new appError('the requested email is not a registered user ',404))
    }
    // 2)generate an random token
    const resetToken=user.createPasswordResettoken();
    await user.save({validateBeforSave:false})
    // 3)send it to the users email
    console.log({resetToken},this.forgotPassword)
}
exports.resetPassword=(req,res,next)=>{}
