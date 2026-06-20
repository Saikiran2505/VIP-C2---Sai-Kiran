import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  // Retrieve userId dynamically from logged-in session, fallback to default seed user ID
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const userId = parsedUser ? parsedUser._id : "66f001234567890abcdef123";

  const [user, setUser] = useState({ username: "", email: "" });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ username: "", email: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        // Fetch User Profile
        // Note: For demonstration without seeded users, this might 404
        // We will catch it gracefully.
        const userRes = await fetch(`http://localhost:5000/api/users/${userId}`);
        if (userRes.ok) {
          const userData = await userRes.json();
          setUser(userData);
          setEditForm({ username: userData.username, email: userData.email });
        } else {
          // Mock data if user not found just for preview purposes
          setUser({ username: "Guest User", email: "guest@example.com" });
          setEditForm({ username: "Guest User", email: "guest@example.com" });
        }

        // Fetch Order History
        const ordersRes = await fetch(`http://localhost:5000/api/orders/${userId}`);
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setOrders(ordersData);
        }
        
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    
    fetchProfileData();
  }, [userId]);

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });

      if (res.ok) {
        const updatedUser = await res.json();
        setUser(updatedUser);
        setIsEditing(false);
        alert("Profile updated successfully!");
      } else {
        alert("Could not update profile because user doesn't exist in DB.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    // Call server logout
    try {
      await fetch("http://localhost:5000/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error(e);
    }
    // Perform client logout actions (clear tokens/storage)
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading profile...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>
      
      {/* Left Column: User Details */}
      <div style={{ flex: '1 1 300px', background: '#f9f9f9', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', height: 'fit-content' }}>
        <h2 style={{ margin: '0 0 1.5rem 0' }}>My Profile</h2>
        
        {!isEditing ? (
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <span style={{ display: 'block', color: '#666', fontSize: '0.9rem' }}>Username</span>
              <strong style={{ fontSize: '1.2rem' }}>{user.username}</strong>
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <span style={{ display: 'block', color: '#666', fontSize: '0.9rem' }}>Email Address</span>
              <strong style={{ fontSize: '1.2rem' }}>{user.email}</strong>
            </div>
            
            <button 
              onClick={() => setIsEditing(true)}
              style={{ width: '100%', padding: '0.8rem', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '1rem' }}>
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Username</label>
              <input type="text" name="username" value={editForm.username} onChange={handleEditChange} style={{ width: '100%', padding: '0.6rem', boxSizing: 'border-box' }} required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Email Option</label>
              <input type="email" name="email" value={editForm.email} onChange={handleEditChange} style={{ width: '100%', padding: '0.6rem', boxSizing: 'border-box' }} required />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button type="button" onClick={() => setIsEditing(false)} style={{ flex: 1, padding: '0.8rem', background: '#ccc', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Cancel</button>
              <button type="submit" disabled={saving} style={{ flex: 1, padding: '0.8rem', background: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Save</button>
            </div>
          </form>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '2rem 0' }} />
        
        <button 
          onClick={handleLogout}
          style={{ width: '100%', padding: '0.8rem', background: 'transparent', color: '#dc3545', border: '1px solid #dc3545', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Logout securely
        </button>
      </div>

      {/* Right Column: Order History summary (Only for normal users) or Admin Panel link */}
      {parsedUser?.usertype !== "admin" ? (
        <div style={{ flex: '2 1 500px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ margin: 0 }}>Recent Orders</h2>
            <Link to="/orders" style={{ textDecoration: 'none', color: '#0066cc' }}>View All &rarr;</Link>
          </div>

          {orders.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', background: '#f5f5f5', borderRadius: '8px' }}>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>You haven't placed any orders yet.</p>
              <Link to="/products" style={{ display: 'inline-block', marginTop: '1rem', padding: '0.8rem 1.5rem', background: '#333', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>Start Shopping</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.slice(0, 3).map(order => (
                <div key={order._id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={order.mainImg || "https://via.placeholder.com/60"} alt={order.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <h4 style={{ margin: '0 0 0.2rem 0' }}>{order.title}</h4>
                      <span style={{ fontSize: '0.85rem', color: '#777' }}>Placed: {new Date(order.orderDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong style={{ display: 'block' }}>${(order.price * order.quantity).toFixed(2)}</strong>
                    <span style={{ fontSize: '0.85rem', color: order.orderStatus === 'Pending' ? '#856404' : '#155724' }}>{order.orderStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ flex: '2 1 500px', background: '#f9f9f9', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Admin Mode Active</h2>
          <p style={{ color: '#555', marginBottom: '2rem', maxWidth: '400px', lineHeight: '1.6' }}>
            You are logged in as an administrator. You do not have shopping privileges or order history. Use the admin panel to manage users, orders, and products.
          </p>
          <Link 
            to="/admin" 
            style={{ 
              display: 'inline-block', 
              padding: '0.8rem 2rem', 
              background: '#febd69', 
              color: '#111', 
              textDecoration: 'none', 
              borderRadius: '4px', 
              fontWeight: 'bold',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            Go to Admin Dashboard &rarr;
          </Link>
        </div>
      )}

    </div>
  );
};

export default Profile;
