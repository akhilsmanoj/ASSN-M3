import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

function Cart() {
  const { cart } = useContext(CartContext);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const tax = subtotal * 0.05;

  const total = subtotal + tax;

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <h3>Your cart is empty.</h3>
      ) : (
        <>
          <div>
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>

            <p>Subtotal: ${subtotal.toFixed(2)}</p>

            <p>Tax (5%): ${tax.toFixed(2)}</p>

            <h2>Total: ${total.toFixed(2)}</h2>

            <button onClick={() => alert("Order placed successfully!")}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
