import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaX } from 'react-icons/fa6'
import axiosInstance from '../../API/axiosInstance'
import { ToastContainer, toast } from 'react-toastify';
import { userUpdateAPI } from '../../services/allApi'
import { useNavigate } from 'react-router-dom'

function Edit() {
    const navigate = useNavigate()
    const [OffCanvas, setOffCanvas] = useState(false)
    const [userDetails, setUserDetails] = useState({
        username: "", password: "", cpassword: "", picture: "", role: "", bio: "", id: ""
    })
    const [exPicture, setExPicture] = useState("")
    const [preview, setPreview] = useState("")
    const [imageFileType, SetImageFileType] = useState(true)
    const [passwordMatch, setPasswordMatch] = useState(false)

    useEffect(() => {
        if (sessionStorage.getItem("user")) {
            const user = JSON.parse(sessionStorage.getItem("user"))
            setUserDetails({ ...userDetails, username: user.username, role: user.role, bio: user.bio, id: user._id })
            setExPicture(user?.picture)
        }
    }, [])

    const handleFileUpload = (e) => {
        console.log(e.target.files[0]);
        const imageFile = e.target.files[0]
        if (imageFile.type.startsWith("image/")) {
            setUserDetails({ ...userDetails, picture: e.target.files[0] })
            const url = URL.createObjectURL(e.target.files[0])
            setPreview(url)
            SetImageFileType(false)
        } else {
            SetImageFileType(true)
        }
    }

    const checkPasswordMatch = (data) => {
        setUserDetails({ ...userDetails, cpassword: data })
        userDetails.password == data ? setPasswordMatch(false) : setPasswordMatch(true)

    }

    const resetProfileForm = () => {
        const user = JSON.parse(sessionStorage.getItem("user"))
        setUserDetails({ username: user.username, role: user.role, bio: user.bio, id: user._id, password: "", cpassword: "", picture: "" })
        setExPicture(user?.picture)
        setPreview("")
        SetImageFileType(true)
        setPasswordMatch(false)
    }

    const handleUserUpdate = async () => {
        const { username, password, cpassword, bio, id, picture } = userDetails
        if (!username || !password || !cpassword || !bio) {
            toast.info("please fill the form")
        } else if (!passwordMatch) {
            const reqBody = new FormData()
            for (let key in userDetails) {
                if (key != 'picture') {
                    reqBody.append(key, userDetails[key])
                } else {
                    preview ? reqBody.append("picture", picture) : reqBody.append("picture", exPicture)
                }
            }
            //api call
            const result = await userUpdateAPI(id,reqBody)
            console.log(result);  
            if(result.status==200){
                toast.success("user profile updated successfully..please login!!")
                setTimeout(() => {
                    sessionStorage.clear()
                    navigate('/login')                    
                }, 1500);
            }        
        }
    }

    return (
        <div>
            {/* Button */}
            <button onClick={() => setOffCanvas(!OffCanvas)} className='bg-mist-600 text-white font-bold p-2 flex items-center justify-center rounded hover:bg-white hover:text-black border-2'>
                <FaPen className='me-2' /> EDIT
            </button>
            {/* Offcanvas */}
            {
                OffCanvas &&
                <div>
                    <div className='bg-gray-500/75 inset-0 fixed w-full h-full'></div>
                    <div className='bg-white h-full z-50 fixed w-90 top-0 left-0'>
                        <div className='flex justify-between items-center mb-5 bg-neutral-600 text-white p-3 text-2xl'>
                            <h1>Update User Profile</h1>
                            <FaX className='hover:text-red-300' onClick={() => setOffCanvas(!OffCanvas)} />
                        </div>
                        {/* body */}
                        <div className='flex justify-center items-center flex-col my-5'>
                            <label htmlFor="userProfile">
                                <input onChange={e => handleFileUpload(e)} type="file" id='userProfile' hidden />
                                {
                                    exPicture == "" ?
                                        <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU5Q5XmJV9cSFfVL01Fm3HLbpNMnzlsU8xKN7RdiYShUlso0stpFxxOhY-&s=10"} alt="no img" />
                                        :
                                        exPicture.startsWith("https://lh3.googleusercontent.com") ?
                                            <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview ? preview : exPicture} alt="no img" />
                                            :
                                            <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${exPicture}`} alt="no img" />


                                }
                                <button style={{ marginLeft: '60px', marginTop: '-25px', borderRadius: '50%' }} className='bg-black text-white px-2 py-2 rounded fixed'><FaPen /></button>
                            </label>

                            {
                                imageFileType &&
                                <div className='mt-5 text-yellow-500 text-sm'>please upload image file</div>
                            }

                            {/* username */}
                            <div className='mt-10 mb-3 w-full px-4'>
                                <input value={userDetails?.username} onChange={e => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='UserName' className='w-full bg-gray-100 rounded-md border-1 p-2' />
                            </div>
                            {/* password */}
                            <div className='mb-3 w-full px-4'>
                                <input value={userDetails?.password} onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} type="password" placeholder='New Password' className='w-full bg-gray-100 rounded-md border-1 p-2' />
                            </div>
                            {/* new password */}
                            <div className='mb-3 w-full px-4'>
                                <input value={userDetails?.cpassword} onChange={e => checkPasswordMatch(e.target.value)} type="password" placeholder='Confirm Password' className='w-full bg-gray-100 rounded-md border-1 p-2' />
                            </div>

                            {
                                passwordMatch &&
                                <div className='text-sm text-yellow-500 mb-3'>*password and confirm password must be same</div>
                            }

                            {/* bio */}
                            <div className='mb-3 w-full px-4'>
                                <input value={userDetails?.bio} onChange={e => setUserDetails({ ...userDetails, bio: e.target.value })} type="text" placeholder='Bio' className='w-full bg-gray-100 rounded-md border-1 p-2' />
                            </div>
                            <div className='flex justify-end px-5 mt-5 w-full'>
                                <button onClick={resetProfileForm} className='bg-yellow-500 text-white px-5 py-1 font-bold rounded hover:bg-yellow-400 hover:cursor-pointer'>RESET</button>
                                <button onClick={handleUserUpdate} className='bg-green-500 text-white px-5 py-1 font-bold rounded ms-3 hover:bg-green-600 hover:cursor-pointer'>UPDATE</button>
                            </div>
                        </div>
                    </div>
                </div>
            }
            <ToastContainer position="top-center" autoClose={3000} theme="colored" hideProgressBar />
        </div>
    )
}

export default Edit
