import React from 'react'

const ProductCard = ({products}) => {
  return (
    <div className='product-container'>
      <img className='product-icon' src={products.thumbnail} alt="demo" />
      <h2>{products.title}</h2>
      <h3>${products.price}</h3>
      <h3>{products.rating} Rating</h3>
    </div>
  )
}

export default ProductCard