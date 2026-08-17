import { useNavigate } from "react-router-dom";

function OrderSuccess()
{
    var navigate=useNavigate();
    return (<div>
        <div className="success-container">
            <div className="success-card">
                <h4>Order Placed Successfully</h4>
                <h5>Thank you for Shoping with ShopCart</h5>
                <button onClick={()=>{navigate("/")}}>Continue Shoping</button>;

            </div>
        </div>
    
    </div>)
}
export default OrderSuccess;