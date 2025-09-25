const User=require('../models/userModel')
const { promisify }=require('util')
const catchAsync=require('../utils/catchAsync')
const jwt=require('jsonwebtoken')
const appError=require('../utils/appError')
const sendEmail=require('../utils/email')
const crypto=require('crypto')

const signToken=id=>{

return jwt.sign({id},process.env.JWT_TOKEN,{
    expiresIn:process.env.JWT_EXPIRES_IN
})
}

const createSendToken = (user, statusCode, res) => {
    const token = signToken(user._id);
    const cookieOptions = {
      expires: new Date(
        Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
      ),
      httpOnly: true
    };
    if (process.env.NODE_ENV === 'production') cookieOptions.secure = true;
  
    res.cookie('jwt', token, cookieOptions);
  
    // Remove password from output
    user.password = undefined;
  
    res.status(statusCode).json({
      status: 'success',
      token,
      data: {
        user
      }
    });
  };
  

exports.signup = catchAsync(async(req,res,next)=>{
const newUser = await User.create({
    name:req.body.name,
    email:req.body.email,
    password:req.body.password,
    confirmpassword:req.body.confirmpassword
})
createSendToken(newUser, 201, res)
})


// const token=signToken(newUser._id)

// res.status(201).json({
//     status:'sucess',
//     token,
//     data:{
        
//         newUser
//     }
// })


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
createSendToken(user, 200, res)

}

exports.logout=(req,res)=>{
    res.cookie('jwt','loggedOut',{
        expires:new Date(Date.now()+ 10*1000),
        httpOnly:true
    })
    res.status(200).json({
        status:'success'
    })

} 

exports.protect=catchAsync(async(req,res,next)=>{
// 1)getting the token and see if  its there
let token;
if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
    token = await req.headers.authorization.split(' ')[1]
}else if(req.cookies.jwt){
    token=req.cookies.jwt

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
    const restUrl=`${req.protocol}://${req.get('host')}/api/v1/users/resetpassword/${resetToken}`
    const message=`forget your password use ${restUrl} to change Pasword`
try{
    await sendEmail({
        email:user.email,
        subject:'your password reset token valid or 10 min',
        message
    })
    res.status(200).json({
        status:'sucess',
        message:'you token has been send'
    })
}catch{
    user.passwordResetToken=undefined,
    user.passwordResetTokenExpires=undefined
    await user.save({validateBeforSave:false})
    return next(new appError('email doesnot send please try again later',500))


}

}
exports.resetPassword= async (req,res,next)=>{
    // 1)
    const hashedToken= await crypto.createHash('sha256').update(req.params.token).digest('hex')
    const user= await User.findOne({passwordResetToken:hashedToken,passwordResetTokenExpires:{$gt:Date.now()}})
    // 2)
    if(!user){
        return next(new appError('invalid token or token expired',400))
    }
    user.password=req.body.password
    user.confirmpassword=req.body.password
    user.passwordResetToken=undefined
    user.passwordResetTokenExpires=undefined

    user.save()
    // 3

    // 4)
    createSendToken(user, 200, res);
}
exports.updatePassword=async (req,res,next)=>{
    const user=await User.findById(req.user.id).select('+password')
    if(!await user.correctPassword(req.body.passwordCurrent,user.password)){
        return next(new appError('your current password is not correct',401))
    }

    user.password=req.body.password
    user.confirmpassword=req.body.confirmpassword
    await user.save()
    createSendToken(user, 200, res);
}


exports.isLoggedIn=catchAsync(async(req,res,next)=>{
    // 1)getting the token and see if  its there
    let token;
    if(req.cookies.jwt){
        try{
        const decoded=await promisify(jwt.verify)(req.cookies.jwt,process.env.JWT_TOKEN)
    
    
    
    // 3)check if the user still exists
    
    const freshUser=await User.findById(decoded.id)
    if(!freshUser){
        return next()
    }
    // 4)check if the userchanged password
    if(freshUser.changedPassword(decoded.iat)){
        return next()
    
    }
    res.locals.user=freshUser 
  
     return next()
}catch(err){
return next()
}
}
    next()
    })
    

    exports.logout=(req,res)=>{
        res.cookie('jwt','loggedOut',{
            expires:new Date(Date.now()+ 10*1000),
            httpOnly:true
        })
        res.status(200).json({
            status:'success'
        })
    
    } 