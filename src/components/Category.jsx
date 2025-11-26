import React from 'react'
import Card from '../utils/card'
import Card2 from '../utils/Card2'

const Category = () => {
  return (
    <>
    <section className='grid lg:grid-cols-3 grid-cols-1 justify-center gap-10 my-40 text-white p-4'>
    <Card
    title = "20% discount"
    subtitle = "this is subtitle 1"
    text = "SHOP NOW"
    backImg = "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/women-fashion-free-img.jpg"

    />
    <Card 
    title = "40% discount"
    subtitle = "this is subtitle 2"
    text = "SHOP NOW"
    backImg = "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/men-fashion-free-img.jpg"
    />
    <Card 
    title = "60% discount"
    subtitle = "this is subtitle 3"
    text = "SHOP NOW"
    backImg = "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2018/12/footwear-free-img.jpg"
    />
    </section>
    </>
  )
}

export default Category