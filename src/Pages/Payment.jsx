import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext"
import { useContext } from "react";
function Payment()
{
    var navigate=useNavigate();
    var{cart}=useContext(CartContext);
    var total=cart.reduce((sum,item)=>sum+item.price,0);
    var handlePayment=()=>{
        alert("Payment done Successfully");
        navigate("/success");

    }
    return (<div>
        <div className="payment-container">
            <div className="payment-card">
                <h4>Payment</h4>
                <p>Total : {total}</p>
                <input type="text" placeholder="Card Holder Name"/>
                <input type="number" placeholder="Card Number"/>
                <input type="date" placeholder="Expiry date"/>
                <input type="number" placeholder="cvv"/>
                <button onClick={handlePayment}>Pay now</button>
            </div>
        </div>
    

    </div>)
}
export default Payment