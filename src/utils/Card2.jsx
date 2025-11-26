import React from 'react'

const Card2 = ({heading, subheading, Img}) => {
  return (
   <article>
    <div className='flex flex-col justify-center px-9 mt-20 gap-3 w-[100%]'>
        <img src= {Img} 
        className='w-12 ml-20'
        ></img>
    <h1 className='text-xl font-semibold pl-10'>{heading}</h1>
    <h4 className='font-sans '>{subheading}</h4>
    </div>
   </article>
  )
}

export default Card2