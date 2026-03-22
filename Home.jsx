import { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";
import FoodCard from "../components/FoodCard";

const images = [
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1541542684-4a3d1cbe3b8b?auto=format&fit=crop&w=1600&q=80"
];

const Home = () => {
  const { data, loading } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );

  const [index, setIndex] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (loading) return <h2>Loading...</h2>;

  const filtered = data.meals.filter((item) =>
    item.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div
        className="home-banner"
        style={{
          backgroundImage: `url(${images[index]})`
        }}
      >
        <h1>Food Delivery App 🍔</h1>
      </div>

      <div className="search-bar">
        <input
          placeholder="Search food..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="container">
        {filtered.map((item) => (
          <FoodCard key={item.idMeal} item={item} />
        ))}
      </div>
    </>
  );
};

export default Home;


