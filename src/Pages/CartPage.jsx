import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'
import CartComponent from '../Components/Cart/CartComponent'

function CartPage() {
  return (
    <div>
      <div>
        <Navbar/>
      </div>
      <div>
        <CartComponent/>
      </div>
      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default CartPage