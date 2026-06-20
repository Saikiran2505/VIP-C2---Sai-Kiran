import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Retrieve userId dynamically from logged-in session, fallback to default seed user ID
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const userId = parsedUser ? parsedUser._id : "66f001234567890abcdef123";

  const handlePlaceOrder = () => {
    if (!parsedUser) {
      alert("Please sign in to place an order.");
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/cart/${userId}`);
      if (!res.ok) throw new Error("Failed to fetch cart");
      const data = await res.json();
      setCartItems(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleUpdate = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      const res = await fetch(`http://localhost:5000/api/cart/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, quantity: newQuantity }),
      });
      if (res.ok) fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/cart/${id}`, {
        method: "DELETE",
      });
      if (res.ok) fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading cart...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;

  // Calculate pricing breakdown
  let totalMRP = 0;
  let totalDiscount = 0;
  let finalPrice = 0;

  cartItems.forEach(item => {
    const qty = item.quantity || 1;
    const itemPrice = item.price || 0;
    const discountPct = item.discount || 0;

    const originalPrice = discountPct > 0 
      ? Math.round(itemPrice / (1 - discountPct / 100))
      : itemPrice;

    totalMRP += originalPrice * qty;
    totalDiscount += (originalPrice - itemPrice) * qty;
  });

  const deliveryCharges = totalMRP > 0 ? 0 : 0; // Free delivery
  finalPrice = totalMRP - totalDiscount + deliveryCharges;

  return (
    <div style={{ padding: '2rem', maxWidth: '1100px', margin: '0 auto', backgroundColor: 'var(--bg-color)', minHeight: 'calc(100vh - 120px)' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 500, marginBottom: '2rem' }}>Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div style={{ padding: '3rem', textAlign: 'center', background: 'var(--white)', borderRadius: '8px', boxShadow: 'var(--box-shadow)' }}>
          <p style={{ color: 'var(--text-light)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Your cart is empty.</p>
          <Link to="/products" className="btn-primary" style={{ padding: '0.8rem 2rem', textDecoration: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start' }}>
          
          {/* Left Column: Cart Items List */}
          <div style={{ flex: '2 1 600px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cartItems.map(item => (
              <div 
                key={item._id} 
                className="card"
                style={{ 
                  display: 'flex', 
                  background: 'var(--white)', 
                  padding: '1.5rem', 
                  borderRadius: '8px', 
                  boxShadow: 'var(--box-shadow)',
                  alignItems: 'center',
                  gap: '1.5rem'
                }}
              >
                <img 
                  src={item.mainImg || "https://via.placeholder.com/100"} 
                  alt={item.title} 
                  style={{ width: '110px', height: '110px', objectFit: 'contain', borderRadius: '4px' }} 
                />
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1.15rem', fontWeight: 500 }}>{item.title}</h3>
                  <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    {item.description ? item.description.substring(0, 80) + '...' : ''}
                  </p>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
                    Size: <span style={{ fontWeight: 600 }}>{item.size || 'N/A'}</span>
                  </p>
                  
                  {/* Price display */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '1.15rem' }}>₹{item.price}</span>
                    {item.discount > 0 && (
                      <span style={{ textDecoration: 'line-through', color: '#777', fontSize: '0.85rem' }}>
                        ₹{Math.round(item.price / (1 - item.discount / 100))}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity adjustments */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid #ccc', borderRadius: '4px', padding: '0.2rem' }}>
                    <button 
                      onClick={() => handleUpdate(item._id, item.quantity - 1)}
                      style={{ background: '#f5f5f5', border: 'none', width: '28px', height: '28px', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold' }}
                    >
                      -
                    </button>
                    <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
                    <button 
                      onClick={() => handleUpdate(item._id, item.quantity + 1)}
                      style={{ background: '#f5f5f5', border: 'none', width: '28px', height: '28px', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold' }}
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => handleRemove(item._id)}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--danger)', 
                      cursor: 'pointer', 
                      fontSize: '0.9rem',
                      fontWeight: 500
                    }}
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>
          
          {/* Right Column: Price Details summary card */}
          <div style={{ flex: '1 1 350px', background: 'var(--white)', padding: '1.5rem', borderRadius: '8px', boxShadow: 'var(--box-shadow)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-light)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem', marginBottom: '1.2rem' }}>
              Price Details
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total MRP:</span>
                <span>₹{totalMRP}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                <span>Discount on MRP:</span>
                <span>- ₹{totalDiscount}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Delivery Charges:</span>
                <span style={{ color: 'var(--success)' }}>+ ₹{deliveryCharges}</span>
              </div>
              
              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <span>Final Price:</span>
                <span>₹{finalPrice}</span>
              </div>
              
              <button
                onClick={handlePlaceOrder}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '1rem',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  borderRadius: '4px',
                  border: 'none',
                  marginTop: '1rem'
                }}
              >
                Place order
              </button>

            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
