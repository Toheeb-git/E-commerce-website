import React from 'react'
import error from '../assets/Generic_error_message.png'

const Error = () => {
  return (
    <div className='h-screen'>
        <img src={error} 
        className='m-auto mt-28 w-[400px]'
        ></img>
    </div>
  )
}

export default Error