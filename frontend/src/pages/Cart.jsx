import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchCart();
  }, [token]);

  const fetchCart = async () => {
    try {
      const res = await API.get("/cart/", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCartItems(res.data);
    } catch (err) {
      console.log("Cart fetch error:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    try {
      await API.delete(`/cart/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchCart();
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to remove item");
    }
  };

  const placeOrder = async () => {
    try {
      await API.post(
        "/orders/",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Order placed successfully ✅");
      setCartItems([]);
      navigate("/orders");
    } catch (err) {
      const message =
        err.response?.data?.detail || "Order failed ❌";

      alert(message);
    }
  };

  if (loading) return <p>Loading cart...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "15px",
          }}
        >
          <p><b>Product ID:</b> {item.product_id}</p>
          <p><b>Quantity:</b> {item.quantity}</p>

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}

      {cartItems.length > 0 && (
        <button
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
          onClick={placeOrder}
        >
          Place Order
        </button>
      )}
    </div>
  );
}

export default Cart;