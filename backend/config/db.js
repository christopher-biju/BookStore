const mongoose = require('mongoose')
const connectionString = process.env.DBCONNECTIONSTRING

mongoose.connect(connectionString).then(res => {
    console.log("connection success");
}).catch(error => {
    console.log("connection failed");
    console.log(error);
})