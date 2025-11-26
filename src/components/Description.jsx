import React from 'react'
import Card2 from '../utils/Card2'

const Description = () => {
  return (
    <section className='lg:flex grid grid-cols-1 gap-4 p-4 justify-center bg-[#f5f7f9] h-[400px]'>
        <Card2 
           Img = "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/globe-free-img.png"
            heading= "Worldwide Shipping"
            subheading= "It elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <Card2
            Img= "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/quality-free-img.png"
            heading= "Best Quality"
            subheading= "It elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <Card2
            Img= "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/tag-free-img.png"
            heading= "Best Offers"
            subheading= "It elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <Card2 
            Img = "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/lock-free-img.png"
            heading= "Secure Payments"
            subheading= "It elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
    </section>
    
    
  )
}

export default Description