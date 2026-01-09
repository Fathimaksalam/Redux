import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import { Link } from 'react-router-dom'

const Body = () => {

  const [products,setProducts] =useState([])

  useEffect(()=>{
    fetchProducts();
  },[])

  const fetchProducts= async() =>{
    const data=await fetch("https://dummyjson.com/products")
    const json= await data.json();
    console.log(json)
    setProducts(json.products)
  }
  return (
    <div className='body-container'>
      {products.map((product) =>
        <Link to={`/products/${product.id}`}>
        <ProductCard key={product.id} products={product} /></Link>
      )}        
    </div>
  )
}

export default Body