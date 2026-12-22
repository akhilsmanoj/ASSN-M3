import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to ShopNest</h1>

      <p>Find your favourite products at great prices.</p>

      <Link to="/products">
        <button>Shop Now</button>
      </Link>
    </div>
  );
}

export default Home;
