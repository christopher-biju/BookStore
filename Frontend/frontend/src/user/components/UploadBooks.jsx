import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa'

function UploadBooks() {
    const [bookDetails, setBookDetails] = useState({
        title: "", author: "", pages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
    })
    console.log(bookDetails);

    const handleUploadBookImage = () => {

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
                            <img className=' hover:cursor-pointer' style={{ width: '', height: '', borderRadius: '50%' }} width={'130px'} height={'130px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROKPodXnR6tvE2pTB-ZZMgaD92iwzC9Hq9X7pvFI4v7w&s=10" alt="uploadBook" />
                        </label>
                    </div>
                    {/* preview and add */}
                    <div className='flex justify-center items-center mb-5'>
                        <img width={'70px'} height={'70px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD7KIA91kjhS5h3N-Kz9zcw6nYgqYJ2-TiEahahwsQlw&s=10" alt="" />
                        <label htmlFor="bookupload">
                            <input type="file" id='bookupload' hidden />
                            <FaPlus className='ms-3 text-2xl' />
                        </label>

                    </div>
                </div>
            </div>
            {/* reset and add book  */}
            <div className='flex justify-center mt-10 px-5 md:justify-end'>
                <button className='bg-red-600 px-3 py-2 rounded-md text-white text-lg hover:bg-red-700'>Reset</button>
                <button className='bg-green-600 px-2 py-2 text-white rounded-md ms-5 text-lg hover:bg-green-700'>Add Book Details</button>
            </div>
        </div>
    )
}

export default UploadBooks