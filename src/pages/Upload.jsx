import Password from 'antd/es/input/Password';
import axios from 'axios';
import React, { useState } from 'react'

const Upload = () => {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("")

    const handleImage = (e) => {
    e.preventDefault()
   //Uploading of file
    const file = e.target.files[0];
    setImage(file);
    //Using API
    const formData= new FormData();
    formData.append("file", file);

    axios.post("https://www.uploadimage.com", {
      Password,
      formData,
    })
   // Image Preview
    const url = URL.createObjectURL(file);
    setPreview(url)

    // const deleteImage = () => {
    //   setImage("null");
    // }
    }
  return (
    <div>
        <input type='file' accept='image/*.png.jpeg.docx' onChange={handleImage}/>
       {preview && <div>
          <img src={preview} alt='preview' className='size-40 rounded-md object-cover mt-5 ml-4'/>
        </div>}
        {/* <button className='size-9 bg-red-500'>{deleteImage}</button> */}
    </div>
    
  )
}

export default Upload