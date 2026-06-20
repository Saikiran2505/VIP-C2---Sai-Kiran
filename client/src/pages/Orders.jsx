import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancellingOrderId, setCancellingOrderId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");

  const handleCancelOrder = async (orderId) => {
    if (!cancelReason.trim()) {
      alert("Please provide a reason for cancelling your order.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/cancel`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cancellationReason: cancelReason }),
      });

      if (res.ok) {
        const updatedOrder = await res.json();
        // Update local state
        setOrders(prevOrders => 
          prevOrders.map(order => 
            order._id === orderId 
              ? { ...order, orderStatus: "Cancelled", cancellationReason: updatedOrder.cancellationReason }
              : order
          )
        );
        setCancellingOrderId(null);
        setCancelReason("");
      } else {
        const data = await res.json();
        alert(data.message || "Failed to cancel order");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server. Try again.");
    }
  };

  // Retrieve userId dynamically from logged-in session, fallback to default seed user ID
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const userId = parsedUser ? parsedUser._id : "66f001234567890abcdef123";

  if (!parsedUser) {
    return (
      <div style={{ padding: '3rem 2rem', maxWidth: '600px', margin: '3rem auto', textAlign: 'center', background: 'white', borderRadius: '8px', boxShadow: 'var(--box-shadow)' }}>
        <h2 style={{ marginBottom: '1rem', fontWeight: 500 }}>Access Denied</h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>Please sign in to view your returns and order history.</p>
        <Link 
          to="/login"
          style={{
            display: 'inline-block',
            background: '#e77600',
            color: 'white',
            padding: '0.8rem 2rem',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          Sign In
        </Link>
      </div>
    );
  }

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/orders/${userId}`);
        if (!res.ok) throw new Error("Failed to fetch orders");
        const data = await res.json();
        setOrders(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div style={{ padding: '2rem' }}>Loading your orders...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Order History</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>Track all your previous orders below.</p>

      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map(order => (
            <div key={order._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.4rem 0', color: '#555' }}>Order ID: {order._id}</h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#888' }}>Placed on: {new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    display: 'inline-block', 
                    padding: '0.3rem 0.8rem', 
                    borderRadius: '20px', 
                    fontSize: '0.9rem', 
                    fontWeight: 'bold', 
                    background: order.orderStatus === 'Pending' ? '#fff3cd' : order.orderStatus === 'Cancelled' ? '#f8d7da' : '#d4edda',
                    color: order.orderStatus === 'Pending' ? '#856404' : order.orderStatus === 'Cancelled' ? '#721c24' : '#155724'
                  }}>
                    {order.orderStatus}
                  </span>
                  <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold' }}>Total: ₹{order.price * order.quantity}</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <img 
                  src={order.mainImg || "https://via.placeholder.com/100"} 
                  alt={order.title} 
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} 
                />
                <div>
                  <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1.1rem' }}>{order.title}</h3>
                  <p style={{ margin: '0 0 0.3rem 0', color: '#555' }}>Size: {order.size} | Qty: {order.quantity}</p>
                  <p style={{ margin: '0', color: '#555', fontSize: '0.9rem' }}>Payment Method: <span style={{ fontWeight: 'bold' }}>{order.paymentMethod}</span></p>
                </div>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #eee', fontSize: '0.9rem', color: '#666', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <strong style={{ color: '#333' }}>Shipping Address:</strong> {order.address}, {order.pincode}
                </div>
                
                {order.orderStatus === 'Pending' && cancellingOrderId !== order._id && (
                  <button
                    onClick={() => {
                      setCancellingOrderId(order._id);
                      setCancelReason("");
                    }}
                    style={{
                      background: 'none',
                      border: '1px solid #b12704',
                      color: '#b12704',
                      padding: '0.4rem 1rem',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#fdf2f2';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'none';
                    }}
                  >
                    Cancel Order
                  </button>
                )}
              </div>

              {/* Cancellation Reason collection UI */}
              {cancellingOrderId === order._id && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #eee' }}>
                  <div style={{ background: '#fcfcfc', border: '1px solid #eee', padding: '1rem', borderRadius: '6px' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem', color: '#333' }}>
                      Reason for cancellation:
                    </label>
                    <textarea
                      value={cancelReason}
                      onChange={(e) => setCancelReason(e.target.value)}
                      placeholder="Please tell us why you are cancelling this order..."
                      rows="3"
                      style={{
                        width: '100%',
                        padding: '0.6rem',
                        borderRadius: '4px',
                        border: '1px solid #ccc',
                        fontSize: '0.95rem',
                        outline: 'none',
                        fontFamily: 'inherit',
                        resize: 'vertical',
                        marginBottom: '0.8rem'
                      }}
                      required
                    />
                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        style={{
                          background: '#b12704',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1.2rem',
                          borderRadius: '4px',
                          fontSize: '0.85rem',
                          fontWeight: 'bold',
                          cursor: 'pointer'
                        }}
                      >
                        Confirm Cancel
                      </button>
                      <button
                        onClick={() => {
                          setCancellingOrderId(null);
                          setCancelReason("");
                        }}
                        style={{
                          background: '#e7e9ec',
                          color: '#111',
                          border: '1px solid #adb1b8',
                          padding: '0.5rem 1.2rem',
                          borderRadius: '4px',
                          fontSize: '0.85rem',
                          fontWeight: 'bold',
                          cursor: 'pointer'
                        }}
                      >
                        Keep Order
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Cancelled Order details display */}
              {order.orderStatus === 'Cancelled' && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed #eee', fontSize: '0.9rem', color: '#721c24' }}>
                  <div style={{ background: '#fdf2f2', padding: '0.8rem 1rem', borderRadius: '4px', border: '1px solid #f5c6cb' }}>
                    <strong>Cancellation Reason:</strong> "{order.cancellationReason || 'No reason provided.'}"
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
