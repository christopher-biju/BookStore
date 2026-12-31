const books = require('../models/bookModel')

// add book

exports.addBookController = async (req, res) => {
    console.log("Inside add Book Controller");
    // get book details from req body
    const { title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category } = req.body
    const uploadImages = req.files.map(item => item.filename)
    const sellerMail = req.payload
    console.log(title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages, sellerMail);

    // check book existing
    const existingBook = await books.findOne({ title, sellerMail })
    // if books already exists : send response as denied
    if (existingBook) {
        res.status(409).json("Book already exists..operation denied")
    } else {
        // else : add books to db, send success res to client
        const newBook = await books.create({
            title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages, sellerMail
        })
        res.status(201).json(newBook)
    }
}

// get latest books
exports.getHomePageBookController = async (req,res) => {
    console.log("inside getHomePageBookController");
    const homeBooks = await books.find().sort({_id:-1}).limit(4)
    res.status(200).json(homeBooks)
}

// get all books exclusing logined user 
exports.getBooksPageController = async (req,res) => {
    console.log("inside getBooksPageController");
    const loginedUserMail = req.payload
    const allBooks = await books.find({sellerMail:{$ne:loginedUserMail}})
    res.status(200).json(allBooks)    
}

// get all user uploaded books  
exports.getUserUploadBookController = async (req,res) => {
    console.log("inside getUserUploadBookController");
    const loginedUserMail = req.payload
    const userUploadBooks = await books.find({sellerMail:loginedUserMail})
    res.status(200).json(userUploadBooks)    
}


