import React from "react";

// function Product({name})
// {
//    console.log("Rendering......Product Component");
// return (<>

// <h4>{name}</h4>

// </>)
// }





const Product=React.memo(function Product({name})
{
   console.log("Rendering......Product Component");
return (<>

<h4>{name}</h4>

</>)
})
export default Product;