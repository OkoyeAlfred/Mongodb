const express = require('express');
const PORT = 2020 || process.env.PORT
require('dotenv').config();
const app = express();
const router = require('./router/footballRouter')
const mongoose = require('mongoose');

app.use(express());
app.use('/api/v1', router)

mongoose.connect(process.env.db).then(()=>{
 console.log('db connection successfully');
 app.listen(PORT, ()=>{
    console.log('Server is runing on PORT', PORT);
 })
 }).catch((err)=>{
   console.log('Unable to connect to the db due to'+err);
   
 })