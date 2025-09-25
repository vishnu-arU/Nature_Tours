const fs=require('fs')
const app=require('../app')
const dotenv=require('dotenv')
// const tourModels=require('../models/tourModels')
dotenv.config({path:'./config.env'})

const mongoose=require('mongoose')
const Tour = require('../models/tourModel')
// console.log(app.get('env'))
// console.log(process.env)
DB=process.env.DB.replace('<db_password>',process.env.DB_PASSWORD)
mongoose.connect(DB,).then(()=>console.log("db connected successfully)"))


// read the File

const tours=JSON.parse(fs.readFileSync(`${__dirname}/data/tours.json`,'utf8'))

// import the file

const importData=async ()=>{
try{
    await Tour.create(tours)
    console.log('data sucessfully loaded')


}catch(err){
    console.log(err)
} 
}
console.log(process.argv)




// DELETE ALL DATA FROM DB
const deleteData = async () => {
    try {
      await Tour.deleteMany();
    //   await User.deleteMany();
    //   await Review.deleteMany();
      console.log('Data successfully deleted!');
    } catch (err) {
      console.log(err);
    }
    process.exit();
  };
  
  if (process.argv[2] === '--import') {
    importData();
  } else if (process.argv[2] === '--delete') {
    deleteData();
  }
  




// if (process.argv[2]==='--import'){
//     importData()
// }

// else{
//     console.log('not possible')
// }