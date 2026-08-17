import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Components/Navbar'
import { Outlet } from 'react-router-dom'
import MyProductList from './Pages/MyProductList'
import ControlInputForm from './Forms/ControlInputForm'
import { CartProvider } from './Pages/CartContext'
import ProductInfo from './Pages/ProductInfo'
import ErrorBoundary from './Pages/ErrorBoundary'
import Counter from './Memorization/Counter'

function App() {
  const [count, setCount] = useState(0)
  var [theme, setTheme] = useState("light");
  const changeTheme = () => {
    setTheme(() => theme === "light" ? "dark" : "light")
  }
  return (
    <CartProvider>
      <div
        className="app-shell"
        style={{
          backgroundColor: theme === "light" ? "#f8fafc" : "#0f172a",
          color: theme === "light" ? "#0f172a" : "#f8fafc",
        }}
      >
        <Navbar theme={theme} changeTheme={changeTheme} />
        <Outlet />
        {/* <ErrorBoundary><ProductInfo/></ErrorBoundary> */}
        {/* <Counter></Counter> */}
        {/* <ProductInfo/> */}
      </div>
    </CartProvider>
  )
}

export default App
