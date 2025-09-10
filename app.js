const express=require('express')
const app=express();
const tourRouter=require('./routes/tourRouter')
const userRouter=require('./routes/userRoutes')
 

app.use(express.json());
app.use('/api/v1/test',tourRouter)
app.use('/api/v1/test/:id',tourRouter)
app.use('/api/v1/users',userRouter)
app.use('/api/v1/users/:id',userRouter)



module.exports=app
