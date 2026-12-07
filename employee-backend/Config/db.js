const mongoose=require('mongoose')
const connectionString=process.env.connectionString
mongoose.connect(connectionString).then(res=>{
    console.log("mongodb is connected");
})
.catch(err=>{
    console.log("err in mongodb connection",err);
})