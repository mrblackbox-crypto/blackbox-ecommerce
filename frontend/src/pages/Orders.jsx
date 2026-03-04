import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function Orders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchUser();
      fetchOrders();
    }
  }, [token]);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      console.log("Order fetch error:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch (err) {
      console.log("User fetch error:", err.response?.data);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await API.put(
        `/orders/${orderId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Order updated ✅");
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to update ❌");
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Orders</h2>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <p><b>Order ID:</b> {order.id}</p>
          <p><b>Total:</b> ₹{order.total_amount}</p>
          <p><b>Status:</b> {order.status}</p>

          {user?.role === "admin" && order.status === "Pending" && (
            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => updateStatus(order.id, "Confirmed")}
                style={{ marginRight: "10px" }}
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(order.id, "Cancelled")}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Orders;