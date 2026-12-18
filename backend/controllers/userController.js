const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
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
        const isPasswordMatch = await bcrypt.compare(password, exisitingUser.password)
        if (isPasswordMatch) {
            const token = jwt.sign({ userMail: email, role: exisitingUser.role }, process.env.JWTSECRET)
            res.status(200).json({
                user: exisitingUser, token
            })
        } else {
            res.status(409).json("Invalid Email / password")
        }

    } else {
        // if not present
        res.status(409).json("Invalid Email...")
    }
}

// google login

exports.googleLoginController = async (req, res) => {
    console.log("Inside google login");
    const { email, username, password, picture } = req.body
    const exisitingUser = await users.findOne({ email })
    if (exisitingUser) {
        // if present
        const token = jwt.sign({ userMail: exisitingUser.email, role: exisitingUser.role }, process.env.JWTSECRET)
        res.status(200).json({ user: exisitingUser, token })
    } else {
        let encryptedPassword = await bcrypt.hash(password, 10)
        const newUser = await users.create({
            username, email, password: encryptedPassword, picture
        })
        const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.JWTSECRET)
        res.status(200).json({ user: newUser, token })
    }
}

// edit

exports.userEditController = async (req, res) => {
    console.log("Inside user Edit");
    console.log(req.body);
    res.status(200).json("user edit request received")       
}