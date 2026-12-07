
//register
exports.registerContoller = async (req, res) => {
    console.log("inside register control");
    console.log(req.body);
    const { username, email, password, role } = req.body
    // check the email in db

    // if present send res as already exist plz login
    
    // if not add all details to db and send res as registered successfully 
    res.status(201).json("register request recevied")
}