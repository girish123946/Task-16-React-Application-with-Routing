import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, dispatch } = useContext(CartContext);

  // 🛒 EMPTY CART UI
  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty 🛒</h2>
        <p>Add delicious food items to your cart</p>
      </div>
    );
  }

  // 🛒 CART ITEMS UI
  return (
    <div className="page">
      <h2>Your Cart 🛒</h2>

      {cart.map((item, index) => (
        <div className="cart-item" key={index}>
          <h3>{item.strMeal}</h3>
          <p>₹{item.price}</p>

          <button
            onClick={() =>
              dispatch({ type: "REMOVE", index })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
