import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Login from "./Pages/Login";
import Register from "./Forms/MultipleInputForm";
import Cart from "./Pages/Cart";
import Payment from "./Pages/Payment";
import OrderSuccess from "./Pages/OrderSuccess";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "Login", element: <Login /> },
      { path: "Register", element: <Register /> },
      { path: "Cart", element: <Cart /> },
      { path: "payment", element: <Payment /> },
      { path: "success", element: <OrderSuccess/> }
    ]
  }
]);

export default router;