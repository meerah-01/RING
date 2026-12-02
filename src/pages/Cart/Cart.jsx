import './Cart.css'

export function Cart () {
  return (
    <>
     <div className='cart-section'>
        <h1> Your Cart </h1>
      <div className='cartBody'>
        <p>Your cart is empty.</p>
        <button>Browse Products</button>
      </div>
     </div>
    </>
  )
}