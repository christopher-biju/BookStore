const mongoose = require('mongoose')
const connectionString = process.env.DBCONNECTIONSTRING

mongoose.connect(connectionString).then(res => {
    console.log("DB connection success");
}).catch(error => {
    console.log("DB connection failed");
    console.log(error);
})