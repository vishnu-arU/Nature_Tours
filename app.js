const express=require('express')
const app=express();
const tourRouter=require('./routes/tourRouter')
const userRouter=require('./routes/userRoutes')
const reviewRouter=require('./routes/reviewRouter')
const viewRouter=require('./routes/viewRoutes')
const cookieparser=require('cookie-parser')

const path=require('path')
const rateLimt=require('express-rate-limit')
const mongoSantize=require('express-mongo-sanitize')
const xss=require('xss')
const compression=require('compression')

const helmet=require('helmet')


app.set('view engine','pug')
app.set('views',path.join(__dirname,'views'))
app.use(express.static(path.join(__dirname,'public')))
app.use(cookieparser());


app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: [
        "'self'",
        "https://api.mapbox.com",
        "https://cdnjs.cloudflare.com"   // ✅ allow axios from CDN
      ],

      styleSrc: [
        "'self'",
        "https://api.mapbox.com",
        "https://fonts.googleapis.com",
        "'unsafe-inline'"                // sometimes required for Google Fonts
      ],

      fontSrc: [
        "'self'",
        "https://fonts.gstatic.com"
      ],

      connectSrc: [
        "'self'",
        "https://api.mapbox.com",
        "https://events.mapbox.com",
        "ws://127.0.0.1:*" 
      ],

      imgSrc: [
        "'self'",
        "data:",
        "blob:",
        "https://api.mapbox.com",
        "https://*.tiles.mapbox.com",
        "https://*.mapbox.com"
      ],

      workerSrc: ["'self'", "blob:"],
      objectSrc: ["'none'"]
    },
  })
);
 



app.use(express.json());
// data sanitization
// app.use(mongoSantize());
// app.use(xss())

app.use(compression())


app.use((req,res,next)=>{
  req.requestTime=new Date().toISOString();
  
  console.log(req.cookies)
  next()
})

const limiter=rateLimt({
    max:100,
    window:60*60*1000,
    message:"too many requests from this ip ,Please Try Again After an Hour"
})
app.use('/api',limiter)

app.use('/',viewRouter)
app.use('/api/v1/test',tourRouter)
app.use('/api/v1/test/:id',tourRouter)
app.use('/api/v1/users',userRouter)
app.use('/api/v1/users/:id',userRouter)
app.use('/api/v1/reviews',reviewRouter)
// app.use('/api/v1/reviews/:id',reviewRouter)




module.exports=app
