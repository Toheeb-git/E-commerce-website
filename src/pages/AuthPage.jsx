import axios from 'axios';
import React, { useState } from 'react'
import { FaEye } from 'react-icons/fa';
import { IoMdEyeOff } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import Spinner from '../utils/Spinner';
import { useUser } from '../Context/UserContext';
import { AuthUser } from '../Context/AuthContext';

const AuthPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isChecked, setIsChecked] = useState ("")


    // const login = (e) => {
    //     e.preventDefault()
    //     if(username == "Admin" && password == "1234") {
    //           navigate("/") 
    //     } else {
    //         alert("Invalid credential")
    //     }
      
    // }

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     if (username == "Admin" && password == 1234) {
    //      <Link to={'/'}/>
    //     } else {
    //         alert ("incorrect credential")
    //     }
    // }

    const [showEye, setShowEye] = useState(false)
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState(false)
    const {setUser} = useUser()
    const {setUserAuth} = AuthUser()
    const handleLogin = async (e) => {
        e.preventDefault();
        try{
            setLoading(true)
 const response = await axios.post("https://dummyjson.com/auth/login",{username, password})
 console.log(response)
 if (response.status === 400) {
    navigate("/");
    setErrorMessage(false)
    setLoading(false)
    setUser(response.data.firstName)
    setUserAuth(response.data.image)
 }
        } catch(err) {
            console.error("Error", err);
            setLoading(false)
            setErrorMessage(err.response.data)
        }
    }
  return (
       <section className='h-screen flex justify-center items-center bg-gradient-to-tl from-blue-300 via-white to-red-300 '>
        <div className=' w-[500px] p-6 border-[1px] bg-white border-blue-500 rounded-2xl shadow-xl'>
            <h1 className='text-3xl mb-5 text-center font-bold text-gray-500'>Sign Up</h1>
           {username ? <p className='pb-2 text-xl font-bold'>welcome {username}</p> :<p className='pb-2 text-xl font-bold'>welcome user</p>}
            <form 
            onSubmit={handleLogin}
             className='space-y-4' >
                <div className=' w-full h-[40px] border-2 border-blue-500 rounded-lg'>
                    <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="name" className='w-full indent-4 h-full bg-transparent outline-none' placeholder='Enter Your Username' />
                </div>
{/* <p className='mb-2 text-xl font-bold'>{password}</p> */}
<div className=' w-full h-[40px] relative border-2 border-blue-500 rounded-lg'>
    
                    <input
                    value={password}
                    onChange={(e) =>setPassword(e.target.value)}
                   type={showEye? "text" : "password"} className='w-full indent-4 h-full bg-transparent outline-none' name='' placeholder='Enter Your Password' />
                    {showEye ?(< IoMdEyeOff
                    onClick={() => setShowEye(!showEye)}
                    className='absolute right-3 top-3 text-xl' />) :
                    (<FaEye
                    onClick={() => setShowEye(!showEye)}
                    className='absolute right-3 top-3 text-xl' />)}
                </div>
                <div>
                    <input type='checkbox' 
                    checked ={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                    ></input>
                </div>
                {setErrorMessage && <p className='text-red-500 font-semibold italic'>{errorMessage}</p>}
                <button
                className='flex items-center justify-center text-center w-full bg-blue-500 py-2 text-white rounded-md transition-all duration-150 ease-in hover:bg-slate-500 animate-pulse'>
                    {loading? <Spinner/> : "Submit"}
                </button>
            </form>
            </div>
    </section>
  )
}

export default AuthPage
//STEPS FOR FORM HANDLING
//1. DEFINE USESTATE
//2 GIVE INPUT VALUE
//3. GIVE INPUT ONCHANGE

// CRUD
// C-CREATE
// R-READ
// U-UPDATE
// D-DELETE