import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const FoodCard = ({ item }) => {
  const { dispatch } = useContext(CartContext);

  // 🎯 Generate random price (₹100 - ₹500)
  const price = Math.floor(Math.random() * 400) + 100;

  // ⭐ Random rating (3.5 - 5.0)
  const rating = (Math.random() * 1.5 + 3.5).toFixed(1);

  // ⏱ Delivery time (20–45 mins)
  const time = Math.floor(Math.random() * 25) + 20;

  return (
    <div className="card">
      <img src={item.strMealThumb} />

      <h3>{item.strMeal}</h3>

      <p>⭐ {rating}</p>
      <p>⏱ {time} mins</p>

      <p className="price">₹{price}</p>

      <button
        onClick={() =>
          dispatch({
            type: "ADD",
            payload: { ...item, price }
          })
        }
      >
        Add to Cart
      </button>
    </div>
  );
};

export default FoodCard;
