import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaBars } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { getAllBooksAPI } from '../../services/allApi'

function Books() {
  const [toggleFilter, setToggleFilter] = useState(false)
  const [dummybooks,setDummybooks] = useState([])
  const [token, setToken] = useState("")
  console.log(token);
  const [allBooks, setAllBooks] = useState([])
  const [categoryList, setCategoryList] = useState([])
  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      getBooks()
    }
  }, [])
  const getBooks = async () => {
    const result = await getAllBooksAPI()
    // console.log(result);
    setAllBooks(result.data)
    setDummybooks(result.data)
    const tempCategory = result.data.map(item => item.category)
    console.log(tempCategory);
    setCategoryList([... new Set(tempCategory)])
    console.log(categoryList);
  }

  const filterBooks = (category) => {
    if(category != 'all'){
      setAllBooks(dummybooks?.filter(book=>book.category==category))
    }else{
      getBooks()
    }
  }

  return (
    <>
      <Header />
      {
        token ?
          <>
            <div className='flex flex-col justify-center items-center my-5'>
              <h1 className='font-bold text-3xl my-5'>All Books</h1>
              <div className='my-5'>
                <input type="text" placeholder='Search By Book Title' className='border border-black-300 w-100 p-2 rounded' />
                <button className='bg-blue-800 text-white hover:bg-blue-600 p-2 ms-1 rounded'>Search</button>
              </div>
            </div>
            {/* books card */}
            <div className='md:grid grid-cols-4 p-5 md:px-40 mb-10'>
              {/* filter */}
              <div className='col-span-1'>
                <div className='flex justify-between'>
                  <h1 className='fond-bold text-2xl'>Filter</h1>
                  <button onClick={() => setToggleFilter(!toggleFilter)} className='text-2xl md:hidden'><FaBars /></button>
                </div>
                {/* filter category */}
                <div className={toggleFilter ? 'block' : 'hidden md:block'} >
                  <div className='mt-3'>
                    <input onClick={()=>filterBooks('all')} type="radio" name='filtering' id='no-filter' />
                    <label htmlFor="no-filter" className='ms-2'>All</label>
                  </div>
                  {/* duplicate filter category */}

                  {
                    categoryList?.map(cate => (
                      <div className='mt-3'>
                        <input onClick={()=>filterBooks(cate)} type="radio" name='filtering' id='no-filter' />
                        <label htmlFor="no-filter" className='ms-2'>{cate}</label>
                      </div>
                    ))
                  }



                </div>
              </div>
              {/* book cards */}
              <div className='col-span-3'>
                <div className='md:grid grid-cols-4 gap-x-15'>
                  {/* duplicate book cards */}
                  {
                    allBooks.length > 0 ?
                      allBooks.map(book => (
                        <div key={book._id} className='shadow-xl  border border-gray-200 rounded p-2 m-4 w-45'>
                          <img className='w-80 h-50' src={book?.imageURL} alt="Book" />
                          <div className='flex flex-col justify-center items-center mt-4'>
                            <h2 className='font-bold text-xl text-blue-700'>{book?.author}</h2>
                            <h3 className='text-lg font-semibold my-2'>{book?.title}</h3>
                            <Link to={`/books/${book?._id}`} className='bg-blue-800 text-white p-2 rounded font-semibold'>View Book</Link>
                          </div>
                        </div>
                      ))
                      :
                      <div className='text-center my-5 font-bold'>Book's Not Found</div>
                  }
                </div>
              </div>
            </div >
          </>
          :
          <div className='w-full h-screen flex justify-center items-center flex-col'>
            <img style={{ height: '120px' }} src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGlucHg4ZGFmNmZzaXM5ODJyNDFtMzY1b2djbTJxaTFpNHluamJkMCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/BblLzHb0AfGUuU5hvp/giphy.webp" alt="lock image" />
            <p className='text-lg font-semibold my-15'>Please <Link to={'/login'} className='text-blue-400'>Login</Link> to Explore More...</p>
          </div>
      }
      <Footer />
    </>
  )
}

export default Books