const express = require('express')
const routes = require('./routes/routes')
const {connectToDatabase} = require('./connect')
 
const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectToDatabase("mongodb://127.0.0.1:27017/short-url")
  .then(() => {
    console.log("Connected to database");
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });

app.use('/', routes);



app.listen(3001 ,()=>{
    console.log('server is running at port number 3001')
})