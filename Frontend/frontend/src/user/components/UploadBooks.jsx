import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { ToastContainer, toast } from 'react-toastify';
import { addBookAPI } from '../../services/allApi';

function UploadBooks() {
    const [bookDetails, setBookDetails] = useState({
        title: "", author: "", pages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
    })
    console.log(bookDetails);
    const [preview, setPreview] = useState("")
    const [previewList, setPreviewList] = useState([])

    const handleUploadBookImage = (e) => {
        const imageFile = e.target.files[0]
        console.log(imageFile);

        const uploadBookImageArray = bookDetails.uploadImages
        uploadBookImageArray.push(imageFile)
        setBookDetails({ ...bookDetails, uploadImages: uploadBookImageArray })
        const url = URL.createObjectURL(imageFile)
        setPreview(url)
        const demoPreviewList = previewList
        demoPreviewList.push(url)
        setPreviewList(demoPreviewList)
    }

    const resetForm = () => {
        setBookDetails({ title: "", author: "", pages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: [] })
        setPreview("")
        setPreviewList([])
    }

    const handleAddBook = async () => {
        const { title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages } = bookDetails
        if (!title || !author || !pages || !imageURL || !price || !discountPrice || !abstract || !publisher || !isbn || !language || !category || uploadImages.length == 0) {
            toast.info("please fill the form completely")
        } else {
            const reqBody = new FormData()
            for (let key in bookDetails) {
                if (key != 'uploadImages') {
                    reqBody.append(key, bookDetails[key])
                } else {
                    bookDetails.uploadImages.forEach(imageURL => {
                        reqBody.append('uploadImages', imageURL)
                    })
                }
            }
            //api call
            const result = await addBookAPI(reqBody)
            console.log(result);
            if (result.status == 201) {
                toast.success("Book Add Successfully")
            } else {
                toast.warning(result.response)
            }
            resetForm()
        }
    }

    return (
        <div className='bg-gray-200 my-20 mx-10 p-10 '>
            <h1 className='text-center fond-bold text-3xl'>Upload Book Detail's</h1>
            <div className='md:grid grid-cols-2 w-full mt-10'>
                {/* section*/}
                <div className='px-5'>
                    <div className='mb-6'>
                        <input value={bookDetails.title} onChange={e => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Book Title' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-6'>
                        <input value={bookDetails.author} onChange={e => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-6'>
                        <input value={bookDetails.imageURL} onChange={e => setBookDetails({ ...bookDetails, imageURL: e.target.value })} type="text" placeholder='Book Cover Image Url' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-6'>
                        <input value={bookDetails.pages} onChange={e => setBookDetails({ ...bookDetails, pages: e.target.value })} type="text" placeholder='Total Pages' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-6'>
                        <input value={bookDetails.price} onChange={e => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Orginal Price' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-6'>
                        <input value={bookDetails.discountPrice} onChange={e => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} type="text" placeholder='Discount Price' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-5'>
                        <textarea value={bookDetails.abstract} onChange={e => setBookDetails({ ...bookDetails, abstract: e.target.value })} rows={'5'} type="text" placeholder='Abstract' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                </div>
                {/* section 2 */}
                <div className='px-5'>
                    <div className='mb-5'>
                        <input value={bookDetails.publisher} onChange={e => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-5'>
                        <input value={bookDetails.isbn} onChange={e => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-5'>
                        <input value={bookDetails.language} onChange={e => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    <div className='mb-5'>
                        <input value={bookDetails.category} onChange={e => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Caterogy' className='w-full border-1 rounded bg-white text-black p-2' />
                    </div>
                    {/* upload book img  */}

                    <div className='my-10 flex justify-center items-center'>
                        <label htmlFor="bookImages">
                            <input onChange={e => handleUploadBookImage(e)} type="file" id='bookImages' hidden />
                            <img className=' hover:cursor-pointer' style={{ width: '', height: '', borderRadius: '50%' }} width={'130px'} height={'130px'} src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROKPodXnR6tvE2pTB-ZZMgaD92iwzC9Hq9X7pvFI4v7w&s=10"} alt="uploadBook" />
                        </label>
                    </div>




                    {/* preview and add */}
                    {
                        preview &&
                        <div className='flex justify-center items-center mb-5'>
                            {
                                previewList?.map((imageURL, index) => (
                                    <img className='mx-1' width={'70px'} height={'70px'} src={imageURL} alt="" />
                                ))
                            }
                            {
                                previewList.length < 3 &&
                                <label htmlFor="bookupload">
                                    <input onChange={e => handleUploadBookImage(e)} type="file" id='bookupload' hidden />
                                    <FaPlus className='ms-3 text-2xl' />
                                </label>
                            }
                        </div>
                    }
                </div>
            </div>
            {/* reset and add book  */}
            <div className='flex justify-center mt-10 px-5 md:justify-end'>
                <button onClick={resetForm} className='bg-red-600 px-3 py-2 rounded-md text-white text-lg hover:bg-red-700'>Reset</button>
                <button onClick={handleAddBook} className='bg-green-600 px-2 py-2 text-white rounded-md ms-5 text-lg hover:bg-green-700'>Add Book Details</button>
            </div>
            <ToastContainer position="top-center" autoClose={3000} theme="colored" hideProgressBar />
        </div>
    )
}

export default UploadBooks