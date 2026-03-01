require('dotenv').config();
const express = require('express'); 
const cookieParser = require('cookie-parser');
const connectDB = require('./src/config/db');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

const authRoutes = require('./src/routes/authRoutes');
const sleepRoute = require('./src/routes/sleepRoute');
const workoutRoute = require('./src/routes/workoutRoute');
const userRoutes = require('./src/routes/userRoute');


app.use(express.json());//Middleware

app.use(cookieParser());//Middleware

const corsOptions={//Accessing env variable
    origin: process.env.CLIENT_ENDPOINT,
    credentials: true
}

app.use(cors({
    origin: "http://localhost:3000", //  Allow requests from your React app
    credentials: true                //  Allow cookies/credentials if needed
}));

app.use('/auth',authRoutes);
app.use("/sleep", sleepRoute);
app.use('/workout', workoutRoute);
app.use('/user', userRoutes);

connectDB();

PORT=process.env.PORT || 5500;

app.listen(PORT,(error)=>{
    if(error){
        console.log('Server is not running: ',error);
    }else{
        console.log(`Server is running on port ${PORT}`);
    }
});