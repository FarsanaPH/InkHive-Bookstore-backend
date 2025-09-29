// import mongoose
const mongoose = require("mongoose")

const connectionString = process.env.DATABASE //accessing the environment variable

// connection
mongoose.connect(connectionString).then(()=>{   // connection method returns a promise
    console.log(`MongoDB Connected Successfully`);   
}).catch((err)=>{
    console.log(`MongoDB connection Failed Due to : ${err} `);
    
})