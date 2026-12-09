const users = require('../models/userModel')
const bcrypt = require('bcrypt')

//register
exports.registerContoller = async (req, res) => {
    console.log("inside register control");
    console.log(req.body);
    const { username, email, password, role } = req.body
    // check the email in db
    const exisitingUser = await users.findOne({ email })
    if (exisitingUser) {
        // if present send res as already exist plz login
        res.status(409).json("user Already Exists... please login")
    } else {
        // if not add all details to db and send res as registered successfully 
        let encryptedPassword = await bcrypt.hash(password, 10)
        const newUser = await users.create({
            username, email, password: encryptedPassword
        })
        res.status(201).json(newUser)
    }
}

// login
exports.loginContoller = async (req, res) => {
    console.log("inside register control");
    const { email, password } = req.body
    // check the email in db
    const exisitingUser = await users.findOne({ email })
    if (exisitingUser) {
        // if present
        const isPasswordMatch = await bcrypt.compare(password,exisitingUser.password)  
        if(isPasswordMatch){

        }else{
            res.status(409).json("Invalid Email / password")
        }
        
    } else {
        // if not present
        res.status(409).json("Invalid Email...")       
    }
}