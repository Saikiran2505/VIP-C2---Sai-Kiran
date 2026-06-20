import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState("");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchVal.trim())}`);
    } else {
      navigate(`/products`);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Logout request failed: ", e);
    }
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '1rem 2rem', 
      background: 'var(--primary-color)', 
      color: 'var(--white)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div className="logo" style={{ display: 'flex', alignItems: 'center' }}>
        <Link to={user && user.usertype === "admin" ? "/admin" : "/"} style={{ 
          color: 'var(--white)', 
          textDecoration: 'none', 
          fontWeight: 'bold',
          fontSize: '1.5rem',
          letterSpacing: '1px'
        }}>
          Shop<span style={{ color: 'var(--secondary-color)' }}>EZ</span>
        </Link>
      </div>

      {(!user || user.usertype !== "admin") && (
        <form onSubmit={handleSearchSubmit} style={{ flex: 1, margin: '0 2rem', maxWidth: '600px', display: 'flex', position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Search Electronics, Fashion, mobiles, etc." 
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '0.6rem 2.5rem 0.6rem 1rem', 
              borderRadius: '24px', 
              border: 'none', 
              outline: 'none',
              fontSize: '0.95rem',
              color: '#111'
            }} 
          />
          <button 
            type="submit" 
            style={{ 
              position: 'absolute', 
              right: '10px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              background: 'none', 
              border: 'none', 
              fontSize: '1.2rem',
              cursor: 'pointer'
            }}
          >
            🔍
          </button>
        </form>
      )}

      <ul style={{ display: 'flex', listStyle: 'none', gap: '1.5rem', margin: 0, alignItems: 'center' }}>
        {(!user || user.usertype !== "admin") && (
          <>
            <li>
              <Link to="/products" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
                Products
              </Link>
            </li>
            <li>
              <Link to="/orders" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
                Returns & Orders
              </Link>
            </li>
            <li>
              <Link to="/cart" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ color: 'var(--secondary-color)' }}>🛒</span> Cart
              </Link>
            </li>
          </>
        )}
        {user && user.usertype === "admin" && (
          <li>
            <Link to="/admin" style={{ color: 'var(--secondary-color)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 'bold' }}>
              Admin Dashboard
            </Link>
          </li>
        )}
        {user ? (
          <>
            <li>
              <Link to="/profile" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
                Hello, {user.username}
              </Link>
            </li>
            <li>
              <button 
                onClick={handleLogout} 
                className="btn-secondary"
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--white)', 
                  cursor: 'pointer', 
                  fontSize: '0.95rem', 
                  fontWeight: 500,
                  padding: 0
                }}
              >
                Sign Out
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
              Hello, Sign in
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
