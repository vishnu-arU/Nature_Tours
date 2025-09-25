const app=require('./app')
const dotenv=require('dotenv')
const { json } = require('express')
const mongoose=require('mongoose')


dotenv.config({path:'./config.env'})
// console.log(process.env)
const DB=process.env.DB.replace('<db_password>',process.env.DB_PASSWORD)
mongoose.connect(DB).then(()=>console.log("db connected successfully"))

port=process.env.PORT ||7000
app.listen(port,()=>{
    console.log(`running on the port ${port}`)
})