import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ProductPage = () => {
//     fetch('https://fakestoreapi.com/products')
//   .then((response) => response.json())
//   .then((data) => console.log(data)).catch((error =>console.log(error))) ;

// useEffect (() => {
//     const getProduct = async() => {
//     try {
//         const response = await  fetch('https://fakestoreapi.com/products');
//         const data = await response.json();
//         console.log(data)
//     } catch (error) {
//         console.error ("error", error)
//     }
// }
// getProduct();
// })
const [products, setProducts] = useState([])
useEffect (() => {
   const getProducts = async() => {
     try {
   const response = await axios('https://fakestoreapi.com/products')
   console.log(response.data)
   setProducts(response.data)
    } catch (err) {
        console.error ("Error", err)
    }
   }
   getProducts();
}, [])
  return (
     <section className='p-10 grid grid-cols-4'>
        {products.map((p, idx)=>(
            <article key={idx} className='mt-6 px-5'>
        <img width={300} src= {p.image}
        className='w-[300px]'
        ></img>
        <h1 className='text-xl font-semibold mb-1'>{p.title}</h1>
        <h4 className='text-gray-400 mb-1'>{p.category}</h4>
        <span className='text-sm font-bold'>{p.price}</span>
        

    </article>
        ))}
        
     </section>
  )
}

export default ProductPage

//1 Fetch
//2 Asynchronous Function
//3 Axios