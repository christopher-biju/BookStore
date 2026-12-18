const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    console.log("inside authentication middleware");
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    if (token) {
        try {
            const jwtRespones = jwt.verify(token, process.env.JWTSECRET)
            console.log(jwtRespones);
            req.payload = jwtRespones.userMail
            next()
        } catch (error) {
            res.status(401).json("invalid token... please login")
        }
    } else {
        res.status(401).json("Authorization failed...Token Not Found")
    }
}

module.exports = authMiddleware