import React, { useEffect } from 'react'
import Aos from 'aos';
import "aos/dist/aos.css";
const Products = [{
    image: "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2021/03/sports-shoe3-600x600.jpg",
    name :"DNK Yellow Shoes",
    Category : "Men",
    Price : "$120.00",
    
},
{
    image: "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2021/03/sports-shoe3-600x600.jpg",
    name :"DNK Yellow Shoes",
    Category : "Men",
    Price : "$120.00",
    
},
{
    image: "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2021/03/sports-shoe3-600x600.jpg",
    name :"Blue Denim Jean",
    Category : "Men",
    Price : "$120.00",
    
},
{
    image: "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2021/03/sports-shoe3-600x600.jpg",
    name :"Basic Gray Jeans",
    Category : "Women",
    Price : "$150.00",
    
},
{
    image: "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2021/03/sports-shoe3-600x600.jpg",
    name :"Basic Gray Jeans",
    Category : "Women",
    Price : "$150.00",
    
},
{
    image: "https://websitedemos.net/brandstore-02/wp-content/uploads/sites/150/2021/03/sports-shoe3-600x600.jpg",
    name :"Basic Gray Jeans",
    Category : "Women",
    Price : "$150.00",
    
}


]
const ProductCard = () => {
//mapping
useEffect(() => {
    Aos.init();
}, []);
    
  return (
    <>
    {Products.map((P, index) => (
        <div className='flex'>
            <article key={index} data-aos="fade-up" data-aos-duration="3000"
             className='mt-6 px-5'>
        <img width={300} src= {P.image}
        className='w-[300px]'
        ></img>
        <h1 className='text-xl font-semibold mb-1'>{P.name}</h1>
        <h4 className='text-gray-400 mb-1'>{P.Category}</h4>
        <span className='text-sm font-bold'>{P.Price}</span>
        

    </article>
        </div>))}
    </>
  )
}

export default ProductCard