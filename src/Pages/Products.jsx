import React, { useEffect, useState } from 'react'
import { useCart } from './CartContext'

const Products = () => {
const { addToCart } = useCart();
var [products,setProducts]=useState([]);
useEffect((()=>{loadProductData();}),[]);
 var loadProductData=async()=>{
  var  res= await fetch('https://fakestoreapi.com/products');
  var data = await res.json()
  setProducts(data)
 }

  return (
    <div>
      <div className='cart-container'>
        {products.map((p) => (
          <div key={p.id} className='cart'>
            <img src={p.image} alt={p.title}/>
            <h3>{p.title}</h3>
            <p id='price'>{p.price.toFixed(2)}</p>
            <button onClick={() => addToCart(p)}>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products;