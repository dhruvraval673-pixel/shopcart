import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const MyProductList = ({products}) => {

    var {addToCart} = useContext(CartContext);
    return <div className="card">
      <img src={Products.image}  />
      <h3>{products.title}</h3>
      <h4>₹ {products.price}</h4>
      <p>{products.category}</p>
      <button onClick={()=>addToCart(products)}>Add To Cart</button>
    </div>

};

export default MyProductList;

