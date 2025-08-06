const express = require('express');
const router = require('./routes/router');
const connectDB = require('./db/connect')
const { errorHandler} = require('./middleware/ErrorHandler')
const {notFound} = require('./middleware/notFound')
require('dotenv').config()

const app = express();
const port = 3001

//middleware
app.use(express.json())

//routes
app.use('/api/v1/tasks',router)
app.use(notFound)
app.use(errorHandler)

const Start = async()=>{
    try{
        await connectDB(process.env.MONGO_URI)
        app.listen(port);
    }catch(e){
        console.log(e.message);
    }
}
console.log(process)
Start()