import { useFormik } from 'formik'
import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allApi'
import { ToastContainer, toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ insideRegister }) {
    const navigate = useNavigate()
    const [togglePassword, setTogglePassword] = useState(false)
    const formik = useFormik({
        initialValues: {
            username: "demo",
            email: "",
            password: ""
        },
        validationSchema: Yup.object({
            username: Yup.string().min(3, "Must have atleast 3 character").required("required"),
            email: Yup.string().email("Invalid Email").required("required"),
            password: Yup.string().required("required")
        }),
        onSubmit: (values) => {
            console.log(values);
            if (insideRegister) {
                handleRegister(values)
            } else {
                console.log("login api call");
                handleLogin(values)
            }
            formik.resetForm()
        }
    })

    const handleRegister = async (userData) => {
        const result = await registerAPI(userData)
        console.log(result);
        if (result.status == 201) {
            toast.success("Registed Successfull..Please Login")
        } else {
            toast.error(result.response)
        }
        navigate('/login')
    }

    const handleLogin = async (userData) => {
        const result = await loginAPI(userData)
        console.log(result);
        if (result.status == 200) {
            toast.success("logged in, Successfully")
            sessionStorage.setItem("token", result.data.token)
            sessionStorage.setItem("token", JSON.stringify(result.data.user))
            setTimeout(() => {
                if (result.data.user.role == 'admin') {
                    navigate('/admin')
                } else {
                    navigate('/')
                }
            }, 2500)
        } else {
            toast.error(result.response)
        }
    }

    const handleGoogleLogin = async (credentialResponse) => {
        console.log(credentialResponse);
        const { email, name, picture } = jwtDecode(credentialResponse.credential)
        console.log(email, name, picture);
        // api call
        const result = await googleLoginAPI({ username: name, email, picture, password: "Googlelogin@123" })
        if (result.status == 200) {
            toast.success("logged in successfully")
            sessionStorage.setItem("token", result.data.token)
            sessionStorage.setItem("user", JSON.stringify(result.data.user))
            setTimeout(() => {
                if (result.data.user.role == 'admin') {
                    navigate('/admin')
                } else {
                    navigate('/')
                }
            }, 2500);
        }
    }

    return (
        <div className='text-white w-full  min-h-screen flex justify-center items-center bg-[url(landing.png)] bg-cover'>
            <div className='p-10'>
                <h1 className='text-3xl text-center font-bold'>BOOKSTORE</h1>
                <div style={{ width: '400px', backgroundColor: 'rgba(0,0,0,0.7)' }} className=' text-white p-5 flex justify-center items-center flex-col my-5'>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%' }} className='border border-2 mb-5  flex justify-center items-center'>
                        <FaUser className='text-3xl' />
                    </div>
                    <h1 className='text-2xl font-semibold'>{insideRegister ? "Register" : "Login"}</h1>
                    <form onSubmit={formik.handleSubmit} className='w-full my-5'>
                        {/* user name */}
                        {
                            insideRegister &&
                            <>
                                <div className='text-red-400 text-xs mb-2'> {formik.errors.username} </div>
                                <input name='username' value={formik.values.username} onChange={formik.handleChange} type="text" placeholder='Username' className='bg-white text-black p-2 mb-5 w-full rounded' />
                            </>
                        }
                        {/* email */}
                        <>
                            <div className='text-red-400 text-xs mb-2'> {formik.errors.email} </div>
                            <input name='email' value={formik.values.email} onChange={formik.handleChange} type="email" placeholder='E Mail' className='bg-white text-black p-2 mb-5 w-full rounded' />
                        </>
                        {/* password */}
                        <div className='text-red-400 text-xs mb-2'> {formik.errors.password} </div>
                        <div className='flex items-cemter'>
                            <input name='password' value={formik.values.password} onChange={formik.handleChange} type={togglePassword ? "text" : "password"} placeholder='password' className='bg-white text-black p-2 mb-5 w-full rounded' />
                            {
                                togglePassword ?
                                    <FaEyeSlash onClick={() => setTogglePassword(!togglePassword)} className='text-black cursor-pointer' style={{ marginLeft: '-30px', marginTop: '13px' }} />
                                    :
                                    <FaEye onClick={() => setTogglePassword(!togglePassword)} className='text-black cursor-pointer' style={{ marginLeft: '-30px', marginTop: '13px' }} />
                            }
                        </div>
                        {/* forgot Password */}
                        <div className='flex justify-between mb-5'>
                            <p className='text-xs text-orange-300'>* Never Share Your Password with others.</p>
                            {
                                !insideRegister &&
                                <button className='text-xs underline cursor-pointer'>Forgot Password</button>
                            }
                        </div>
                        {/* login or reg button */}
                        <div className='text-center my-5'>
                            {
                                insideRegister ?
                                    <button type='submit' className='text-xl bg-green-800 w-full p-2 hover:bg-green-700 transition-colors'>Register</button>
                                    :
                                    <button type='submit' className='text-xl bg-green-800 w-full p-2 hover:bg-green-700 transition-colors'>Login</button>
                            }
                        </div>
                        {/* google login */}
                        {
                            !insideRegister &&
                            <div className='text-center my-5'>
                                <p className='text-xl'>--------------------- or ---------------------</p>
                                <div className='flex justify-center items-center w-full mt-2'>
                                    <GoogleLogin
                                        onSuccess={credentialResponse => {
                                            handleGoogleLogin(credentialResponse)
                                            console.log(credentialResponse);
                                        }}
                                        onError={() => {
                                            console.log('Login Failed');
                                        }}
                                    />
                                </div>
                            </div>
                        }
                        {/*  */}
                        <div className='text-center'>
                            {
                                insideRegister ?
                                    <p className='text-blue-500'>Existing User ? <Link to={'/login'} className='ms-3 underline'>Login</Link></p>
                                    :
                                    <p className='text-blue-500'>New User ? <Link to={'/register'} className='ms-3 underline'>Register</Link></p>
                            }
                        </div>
                    </form>
                </div>
            </div>
            <ToastContainer position="top-center" autoClose={3000} theme="colored" hideProgressBar />
        </div>
    )
}

export default Auth