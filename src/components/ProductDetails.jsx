import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addItem } from '../store/cartSlice';

const ProductDetails = () => {
  const [details, setDetails] = useState(null);
  const { productId } = useParams()

  const dispatch = useDispatch();

  useEffect(() => {
    fetchData()
  }, [])



  const fetchData = async () => {
    const data = await fetch(`https://dummyjson.com/products/${productId}`)
    const json = await data.json();
    setDetails(json)

  }

  if (details === null) {
    return <h1>Loading...</h1>
  }

  const addToCart = () => {
    dispatch(addItem(details))
  }
  return (
    <div>
      <h1>{details.title}</h1>
      <p>{details.description}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  )
}

export default ProductDetails