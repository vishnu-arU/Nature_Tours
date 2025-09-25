const mongoose=require('mongoose')
const validator=require('validator')
const bcrypt=require('bcryptjs')
const crypto=require('crypto')

const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'a name must be given'],
        unique:[true,'the given name already exists,please provide a unique name']
     },role:{
      type:String,
      enum:['user','guide','admin'],
      default:'user'
     },
     email:{
        type:String,
        required:[true,'an Email must be provided'],
        unique:true,
        lowercase:true,
        validate:[validator.isEmail,'please provide a valid email']
     },
     password:{
        type:String,
        required:[true,'an password must be provided'],
        minlength:8,
        select:false
    
     },
     confirmpassword:{
        type:String,
        require:[true,"please confirm the password"],
         validate:{
            validator:function(el){
               return el===this.password;
            }
         }
     },
     photo:String,
     passwordChangedAt:Date,
     passwordResetToken:String,
     passwordResetTokenExpires:Date,
     active:{
      type:Boolean,
      default:true,
      select:false
     }
})

UserSchema.pre('save',async function(next){
   if(!this.isModified('password'))return next();
   this.password=await bcrypt.hash(this.password,12);
   this.confirmpassword=undefined;
   next();
})
UserSchema.pre('save',function(next){
if(!this.isModified('password')||this.isNew) return next();
this.passwordChangedAt=Date.now()-1000
next()
})
UserSchema.pre(/^find/,function(){
   this.find({active:{$ne:false}})
})



UserSchema.methods.correctPassword=async function(candidatePassword,userPassword){
   return await  bcrypt.compare(candidatePassword,userPassword)
}
UserSchema.methods.changedPassword=function(JWT_TOKEN){
  if(this.passwordChangedAt){
   const changedTime=parseInt(this.passwordChangedAt.getTime() /1000,10)
   return JWT_TOKEN <changedTime 

  }
   return false
}


UserSchema.methods.createPasswordResettoken=function(){
const resetToken=crypto.randomBytes(32).toString('hex')
this.passwordResetToken=crypto.createHash('sha256').update(resetToken).digest('hex')
this.passwordResetTokenExpires=Date.now() +10 *60 *1000; 
return resetToken
}

const User=mongoose.model('User',UserSchema)
module.exports=User