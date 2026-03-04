import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Products() {
  const [products, setProducts] = useState([]);
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/products/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log("Product fetch error:", err));
  }, []);

  const addToCart = async (productId) => {
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      await API.post(
        "/cart/",
        {
          product_id: Number(productId),   // 🔥 force integer
          quantity: 1                      // 🔥 force number
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      alert("Added to cart successfully");
    } catch (err) {
      console.log("FULL ERROR:", err.response?.data);
      alert("Failed to add to cart");
    }
  };

  return (
    <div>
      <h2>Blackbox</h2>

      {user?.role === "admin" && (
        <button onClick={() => navigate("/create-product")}>
          + Add Product
        </button>
      )}

      <hr />

      {products.map((p) => (
        <div key={p.id} style={{ marginBottom: "30px" }}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>₹{p.price}</p>

          <img
            src={p.image_url}
            alt={p.name}
            width="200"
          />

          <br />
          <button onClick={() => addToCart(p.id)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;