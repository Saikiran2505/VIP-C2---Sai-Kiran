import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  // Authentication check
  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    // If not logged in or not an admin, redirect to login
    if (!currentUser || currentUser.usertype !== "admin") {
      alert("Access Denied: Admin authorization required.");
      navigate("/login");
    }
  }, [currentUser, navigate]);

  // Tab State: "dashboard", "users", "orders", "products", "add_product"
  const [activeTab, setActiveTab] = useState("dashboard");

  // Stats States
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    bannerUrl: ""
  });
  const [bannerInput, setBannerInput] = useState("");

  // Detailed lists
  const [usersList, setUsersList] = useState([]);
  const [ordersList, setOrdersList] = useState([]);
  const [orderStatuses, setOrderStatuses] = useState({});
  const [productsList, setProductsList] = useState([]);

  // Product Catalog Filter States (Admin panel)
  const [adminSortBy, setAdminSortBy] = useState("popular");
  const [adminSelectedCategories, setAdminSelectedCategories] = useState([]);
  const [adminSelectedGenders, setAdminSelectedGenders] = useState([]);
  const [showAdminFilters, setShowAdminFilters] = useState(true);

  // Product Editing Modal States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Add Product Form State
  const [newProduct, setNewProduct] = useState({
    title: "",
    description: "",
    mainImg: "",
    carouselImg1: "",
    carouselImg2: "",
    carouselImg3: "",
    price: "",
    discount: "0",
    category: "Fashion",
    gender: "Unisex",
    sizes: { S: false, M: false, L: false, XL: false }
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch admin dashboard details
  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
        setBannerInput(data.bannerUrl || "");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/users", {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setUsersList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/orders", {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setOrdersList(data);
        // Initialize status map for the dropdowns
        const statusMap = {};
        data.forEach(o => {
          statusMap[o._id] = o.orderStatus || "Pending";
        });
        setOrderStatuses(statusMap);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      if (res.ok) {
        const data = await res.json();
        setProductsList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      await fetchStats();
      await fetchUsers();
      await fetchOrders();
      await fetchProducts();
      setLoading(false);
    };
    loadAllData();
  }, []);

  const handleUpdateBanner = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    try {
      const res = await fetch("http://localhost:5000/api/admin/banner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentUser?.token}`
        },
        body: JSON.stringify({ bannerUrl: bannerInput })
      });
      if (res.ok) {
        const data = await res.json();
        setStats(prev => ({ ...prev, bannerUrl: data.bannerUrl }));
        setMessage("Banner updated successfully!");
      } else {
        setErrorMessage("Failed to update banner.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Error updating banner.");
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    try {
      const carouselImages = [
        newProduct.carouselImg1,
        newProduct.carouselImg2,
        newProduct.carouselImg3
      ].filter(img => img && img.trim() !== "");

      const carousel = carouselImages.length > 0 ? carouselImages : [newProduct.mainImg];

      const payload = {
        title: newProduct.title,
        description: newProduct.description,
        mainImg: newProduct.mainImg,
        carousel,
        price: parseFloat(newProduct.price),
        discount: parseFloat(newProduct.discount),
        category: newProduct.category,
        gender: newProduct.gender,
        sizes: Object.keys(newProduct.sizes).filter(k => newProduct.sizes[k])
      };

      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentUser?.token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setMessage("Product added successfully!");
        setNewProduct({
          title: "",
          description: "",
          mainImg: "",
          carouselImg1: "",
          carouselImg2: "",
          carouselImg3: "",
          price: "",
          discount: "0",
          category: "Fashion",
          gender: "Unisex",
          sizes: { S: false, M: false, L: false, XL: false }
        });
        await fetchStats();
        await fetchProducts();
      } else {
        const data = await res.json();
        setErrorMessage(data.message || "Failed to add product.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Error connecting to server to add product.");
    }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");
    try {
      const carouselImages = [
        editingProduct.carouselImg1,
        editingProduct.carouselImg2,
        editingProduct.carouselImg3
      ].filter(img => img && img.trim() !== "");

      const carousel = carouselImages.length > 0 ? carouselImages : [editingProduct.mainImg];

      const payload = {
        title: editingProduct.title,
        description: editingProduct.description,
        mainImg: editingProduct.mainImg,
        carousel,
        price: parseFloat(editingProduct.price),
        discount: parseFloat(editingProduct.discount),
        category: editingProduct.category,
        gender: editingProduct.gender,
        sizes: Object.keys(editingProduct.sizes).filter(k => editingProduct.sizes[k])
      };

      const res = await fetch(`http://localhost:5000/api/products/${editingProduct._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentUser?.token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setMessage("Product updated successfully!");
        setIsEditModalOpen(false);
        setEditingProduct(null);
        await fetchStats();
        await fetchProducts();
      } else {
        const data = await res.json();
        setErrorMessage(data.message || "Failed to update product.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Error connecting to server to update product.");
    }
  };

  const handleDeleteProduct = async (prodId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/${prodId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${currentUser?.token}`
        }
      });
      if (res.ok) {
        alert("Product deleted successfully!");
        await fetchStats();
        await fetchProducts();
      } else {
        alert("Failed to delete product.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    setOrderStatuses(prev => ({ ...prev, [orderId]: newStatus }));
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    setMessage("");
    setErrorMessage("");
    try {
      const res = await fetch(`http://localhost:5000/api/admin/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentUser?.token}`
        },
        body: JSON.stringify({ orderStatus: status })
      });
      if (res.ok) {
        setMessage("Order status updated successfully!");
        await fetchOrders();
      } else {
        const data = await res.json();
        setErrorMessage(data.message || "Failed to update order status.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Error updating order status.");
    }
  };

  const handleAdminCancelOrder = async (orderId) => {
    const reason = window.prompt("Enter cancellation reason:");
    if (reason === null) return;
    if (!reason.trim()) {
      alert("Please provide a reason for cancelling the order.");
      return;
    }
    setMessage("");
    setErrorMessage("");
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/cancel`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${currentUser?.token}`
        },
        body: JSON.stringify({ cancellationReason: reason })
      });
      if (res.ok) {
        setMessage("Order cancelled successfully!");
        await fetchOrders();
      } else {
        const data = await res.json();
        setErrorMessage(data.message || "Failed to cancel order.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Error cancelling order.");
    }
  };

  const getStatusBadgeStyles = (status) => {
    switch (status) {
      case "Pending":
        return { background: '#fef3c7', color: '#92400e' };
      case "Cancelled":
        return { background: '#fee2e2', color: '#b91c1c' };
      case "Delivered":
        return { background: '#d1fae5', color: '#065f46' };
      default: // In-transit
        return { background: '#e0f2fe', color: '#0369a1' };
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getAdminFilteredProducts = () => {
    let list = [...productsList];

    // Category filter
    if (adminSelectedCategories.length > 0) {
      list = list.filter(p => 
        adminSelectedCategories.some(cat => cat.toLowerCase() === p.category.toLowerCase())
      );
    }

    // Gender filter
    if (adminSelectedGenders.length > 0) {
      list = list.filter(p => 
        adminSelectedGenders.some(gen => gen.toLowerCase() === p.gender.toLowerCase())
      );
    }

    // Sorting
    if (adminSortBy === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (adminSortBy === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (adminSortBy === "discount") {
      list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    return list;
  };

  const handleAdminCategoryChange = (catName) => {
    if (adminSelectedCategories.includes(catName)) {
      setAdminSelectedCategories(adminSelectedCategories.filter(c => c !== catName));
    } else {
      setAdminSelectedCategories([...adminSelectedCategories, catName]);
    }
  };

  const handleAdminGenderChange = (genderName) => {
    if (adminSelectedGenders.includes(genderName)) {
      setAdminSelectedGenders(adminSelectedGenders.filter(g => g !== genderName));
    } else {
      setAdminSelectedGenders([...adminSelectedGenders, genderName]);
    }
  };

  if (!currentUser || currentUser.usertype !== "admin") return null;

  return (
    <div style={{
      backgroundColor: '#111827',
      color: '#ffffff',
      minHeight: '100vh',
      fontFamily: 'sans-serif'
    }}>
      
      {/* Admin Navbar Header */}
      <header style={{
        backgroundColor: '#1f2937',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #374151'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
            Shop<span style={{ color: '#febd69' }}>EZ</span> <span style={{ fontSize: '1rem', fontWeight: 'normal', opacity: 0.8 }}>(admin)</span>
          </h1>
        </div>
        
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <button onClick={() => setActiveTab("dashboard")} style={{ background: 'none', border: 'none', color: activeTab === 'dashboard' ? '#febd69' : '#fff', cursor: 'pointer', fontSize: '0.95rem' }}>Dashboard</button>
          <button onClick={() => setActiveTab("users")} style={{ background: 'none', border: 'none', color: activeTab === 'users' ? '#febd69' : '#fff', cursor: 'pointer', fontSize: '0.95rem' }}>Users</button>
          <button onClick={() => setActiveTab("orders")} style={{ background: 'none', border: 'none', color: activeTab === 'orders' ? '#febd69' : '#fff', cursor: 'pointer', fontSize: '0.95rem' }}>Orders</button>
          <button onClick={() => setActiveTab("products")} style={{ background: 'none', border: 'none', color: activeTab === 'products' ? '#febd69' : '#fff', cursor: 'pointer', fontSize: '0.95rem' }}>Products</button>
          <button onClick={() => setActiveTab("add_product")} style={{ background: 'none', border: 'none', color: activeTab === 'add_product' ? '#febd69' : '#fff', cursor: 'pointer', fontSize: '0.95rem' }}>New Product</button>
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.95rem', fontWeight: 'bold' }}>Logout</button>
        </nav>
      </header>

      {/* Main Admin Content Container */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        
        {/* Info Feedback Messages */}
        {message && (
          <div style={{ background: '#067d62', color: '#fff', padding: '1rem', borderRadius: '4px', marginBottom: '2rem', fontWeight: 'bold' }}>
            ✅ {message}
          </div>
        )}
        {errorMessage && (
          <div style={{ background: '#b12704', color: '#fff', padding: '1rem', borderRadius: '4px', marginBottom: '2rem', fontWeight: 'bold' }}>
            ⚠️ {errorMessage}
          </div>
        )}

        {/* Dashboard Tabs Rendering */}
        {activeTab === "dashboard" && (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 500, marginBottom: '2rem' }}>Admin Dashboard</h2>
            
            {/* Stats Metrics Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem',
              marginBottom: '4rem'
            }}>
              
              {/* Users Stat Card */}
              <div style={{ background: '#1f2937', padding: '2rem', borderRadius: '8px', border: '1px solid #374151', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Total users</h3>
                <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0 0 1rem 0', color: '#febd69' }}>{loading ? "..." : stats.totalUsers}</p>
                <button 
                  onClick={() => setActiveTab("users")}
                  style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1.5rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}
                >
                  View all
                </button>
              </div>

              {/* Products Stat Card */}
              <div style={{ background: '#1f2937', padding: '2rem', borderRadius: '8px', border: '1px solid #374151', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '0.5rem' }}>All Products</h3>
                <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0 0 1rem 0', color: '#febd69' }}>{loading ? "..." : stats.totalProducts}</p>
                <button 
                  onClick={() => setActiveTab("products")}
                  style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1.5rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}
                >
                  View all
                </button>
              </div>

              {/* Orders Stat Card */}
              <div style={{ background: '#1f2937', padding: '2rem', borderRadius: '8px', border: '1px solid #374151', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '0.5rem' }}>All Orders</h3>
                <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0 0 1rem 0', color: '#febd69' }}>{loading ? "..." : stats.totalOrders}</p>
                <button 
                  onClick={() => setActiveTab("orders")}
                  style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1.5rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}
                >
                  View all
                </button>
              </div>

              {/* Add Product Shortcut Card */}
              <div style={{ background: '#1f2937', padding: '2rem', borderRadius: '8px', border: '1px solid #374151', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Add Product</h3>
                <p style={{ fontSize: '1rem', fontStyle: 'italic', margin: '0 0 2rem 0', color: '#9ca3af', paddingTop: '0.7rem' }}>(new)</p>
                <button 
                  onClick={() => setActiveTab("add_product")}
                  style={{ background: '#febd69', border: 'none', color: '#111', padding: '0.5rem 1.5rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Add now
                </button>
              </div>

            </div>

            {/* Update Banner Section */}
            <div style={{ background: '#1f2937', padding: '2.5rem', borderRadius: '8px', border: '1px solid #374151', maxWidth: '600px' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 500 }}>Update banner</h3>
              <form onSubmit={handleUpdateBanner}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Banner url</label>
                  <input 
                    type="text" 
                    placeholder="Enter image URL for homepage promo banner..."
                    value={bannerInput}
                    onChange={(e) => setBannerInput(e.target.value)}
                    style={{
                      background: '#111827',
                      border: '1px solid #4b5563',
                      borderRadius: '4px',
                      padding: '0.8rem',
                      color: '#fff',
                      fontSize: '1rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>
                <button 
                  type="submit"
                  style={{
                    background: '#febd69',
                    color: '#111',
                    border: 'none',
                    padding: '0.8rem 2rem',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  Update
                </button>
              </form>
            </div>

          </div>
        )}

        {/* Users tab */}
        {activeTab === "users" && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 500 }}>Registered Users</h2>
              <button onClick={() => setActiveTab("dashboard")} style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
                &larr; Back to Dashboard
              </button>
            </div>
            
            <div style={{ overflowX: 'auto', background: '#1f2937', borderRadius: '8px', border: '1px solid #374151' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #374151', background: '#111827' }}>
                    <th style={{ padding: '1rem' }}>User ID</th>
                    <th style={{ padding: '1rem' }}>Username</th>
                    <th style={{ padding: '1rem' }}>Email</th>
                    <th style={{ padding: '1rem' }}>Role/Type</th>
                  </tr>
                </thead>
                <tbody>
                  {usersList.map(u => (
                    <tr key={u._id} style={{ borderBottom: '1px solid #374151' }}>
                      <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.85rem' }}>{u._id}</td>
                      <td style={{ padding: '1rem' }}>{u.username}</td>
                      <td style={{ padding: '1rem' }}>{u.email}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ 
                          display: 'inline-block',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                          fontWeight: 'bold',
                          background: u.usertype === 'admin' ? '#fef3c7' : '#e0f2fe',
                          color: u.usertype === 'admin' ? '#92400e' : '#0369a1'
                        }}>
                          {u.usertype}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {usersList.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders tab */}
        {activeTab === "orders" && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 500 }}>Customer Orders</h2>
              <button onClick={() => setActiveTab("dashboard")} style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
                &larr; Back to Dashboard
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {ordersList.map(o => (
                <div key={o._id} style={{
                  background: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1.5rem',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap'
                }}>
                  {/* Product Image on the left */}
                  <div style={{
                    width: '120px',
                    height: '120px',
                    background: '#ffffff',
                    padding: '0.5rem',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img 
                      src={o.mainImg} 
                      alt={o.title} 
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                    />
                  </div>

                  {/* Order information on the right */}
                  <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>{o.title}</h3>
                      <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'monospace' }}>OrderID: {o._id}</span>
                    </div>

                    <p style={{ fontSize: '0.9rem', color: '#9ca3af', margin: '0 0 0.5rem 0' }}>{o.description}</p>
                    
                    <div style={{ fontSize: '0.9rem', color: '#d1d5db', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '0.2rem' }}>
                      <span><strong>Size:</strong> {o.size || 'N/A'}</span>
                      <span><strong>Quantity:</strong> {o.quantity}</span>
                      <span><strong>Price:</strong> ₹{o.price}</span>
                      <span><strong>Payment method:</strong> {o.paymentMethod}</span>
                    </div>

                    <div style={{ fontSize: '0.85rem', color: '#9ca3af', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '0.2rem' }}>
                      <span><strong>UserId:</strong> <span style={{ fontFamily: 'monospace' }}>{o.userId}</span></span>
                      <span><strong>Name:</strong> {o.name}</span>
                      <span><strong>Email:</strong> {o.email}</span>
                      <span><strong>Mobile:</strong> {o.mobile}</span>
                    </div>

                    <div style={{ fontSize: '0.85rem', color: '#9ca3af', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '0.8rem' }}>
                      <span><strong>Ordered on:</strong> {new Date(o.orderDate).toLocaleDateString()}</span>
                      <span><strong>Address:</strong> {o.address}</span>
                      <span><strong>Pincode:</strong> {o.pincode}</span>
                    </div>

                    {o.orderStatus === 'Cancelled' && o.cancellationReason && (
                      <div style={{ 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        border: '1px solid rgba(239, 68, 68, 0.2)', 
                        borderRadius: '4px', 
                        padding: '0.5rem 1rem', 
                        marginBottom: '0.8rem', 
                        color: '#f87171', 
                        fontSize: '0.85rem' 
                      }}>
                        <strong>Cancellation Reason:</strong> {o.cancellationReason}
                      </div>
                    )}

                    {/* Order status and actions */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1.5rem',
                      flexWrap: 'wrap',
                      marginTop: '0.5rem',
                      borderTop: '1px solid #374151',
                      paddingTop: '0.8rem'
                    }}>
                      <span style={{ fontSize: '0.9rem', color: '#ffffff' }}>
                        <strong>Order status:</strong>{' '}
                        <span style={{
                          display: 'inline-block',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: 'bold',
                          ...getStatusBadgeStyles(o.orderStatus)
                        }}>
                          {o.orderStatus || 'Pending'}
                        </span>
                      </span>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Update order status</span>
                        <select 
                          value={orderStatuses[o._id] || o.orderStatus || "Pending"}
                          onChange={(e) => handleStatusChange(o._id, e.target.value)}
                          style={{
                            background: '#111827',
                            border: '1px solid #4b5563',
                            borderRadius: '4px',
                            color: '#ffffff',
                            padding: '0.3rem 0.6rem',
                            fontSize: '0.85rem',
                            outline: 'none'
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In-transit">In-transit</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>

                      <button 
                        onClick={() => handleUpdateOrderStatus(o._id, orderStatuses[o._id] || o.orderStatus)}
                        style={{
                          background: '#3b82f6',
                          color: '#ffffff',
                          border: 'none',
                          padding: '0.4rem 1.2rem',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '0.85rem'
                        }}
                      >
                        Update
                      </button>

                      {o.orderStatus !== 'Cancelled' && (
                        <button 
                          onClick={() => handleAdminCancelOrder(o._id)}
                          style={{
                            background: '#ef4444',
                            color: '#ffffff',
                            border: 'none',
                            padding: '0.4rem 1.2rem',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '0.85rem'
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {ordersList.length === 0 && (
                <div style={{ background: '#1f2937', padding: '3rem', borderRadius: '8px', border: '1px solid #374151', textAlign: 'center', color: '#9ca3af' }}>
                  No orders found.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Products tab */}
        {activeTab === "products" && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 500, margin: 0 }}>All Products Catalog</h2>
                <button 
                  onClick={() => setShowAdminFilters(!showAdminFilters)}
                  style={{
                    background: '#1f2937',
                    border: '1px solid #374151',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontWeight: 500,
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#374151'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1f2937'}
                >
                  {showAdminFilters ? "⚡ Hide Filters" : "⚡ Show Filters"}
                </button>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setActiveTab("add_product")} style={{ background: '#febd69', border: 'none', color: '#111', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                  + Add Product
                </button>
                <button onClick={() => setActiveTab("dashboard")} style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
                  &larr; Back to Dashboard
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              
              {/* Sidebar Filters */}
              <aside style={{ 
                width: showAdminFilters ? '250px' : '0px', 
                opacity: showAdminFilters ? 1 : 0,
                padding: showAdminFilters ? '1.5rem' : '1.5rem 0px',
                border: showAdminFilters ? '1px solid #374151' : '0px solid #374151',
                overflow: 'hidden',
                transition: 'width 0.3s ease, padding 0.3s ease, opacity 0.3s ease, border-width 0.3s ease',
                background: '#1f2937', 
                borderRadius: '8px',
                flexShrink: 0
              }}>
                <div style={{ width: '218px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', fontWeight: 600, color: '#ffffff' }}>Filters</h3>

                  {/* Sort By */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.6rem', color: '#9ca3af', fontWeight: 600 }}>Sort By</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff', cursor: 'pointer' }}>
                        <input 
                          type="radio" 
                          name="adminSortBy" 
                          checked={adminSortBy === "popular"} 
                          onChange={() => setAdminSortBy("popular")} 
                        />
                        Popularity
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff', cursor: 'pointer' }}>
                        <input 
                          type="radio" 
                          name="adminSortBy" 
                          checked={adminSortBy === "price_asc"} 
                          onChange={() => setAdminSortBy("price_asc")} 
                        />
                        Price (low to high)
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff', cursor: 'pointer' }}>
                        <input 
                          type="radio" 
                          name="adminSortBy" 
                          checked={adminSortBy === "price_desc"} 
                          onChange={() => setAdminSortBy("price_desc")} 
                        />
                        Price (high to low)
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff', cursor: 'pointer' }}>
                        <input 
                          type="radio" 
                          name="adminSortBy" 
                          checked={adminSortBy === "discount"} 
                          onChange={() => setAdminSortBy("discount")} 
                        />
                        Discount
                      </label>
                    </div>
                  </div>

                  {/* Categories */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.6rem', color: '#9ca3af', fontWeight: 600 }}>Categories</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {["mobiles", "Electronics", "Sports-Equipment", "Fashion", "Groceries"].map((cat) => (
                        <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff', cursor: 'pointer' }}>
                          <input 
                            type="checkbox" 
                            checked={adminSelectedCategories.includes(cat)} 
                            onChange={() => handleAdminCategoryChange(cat)} 
                          />
                          {cat}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Gender */}
                  <div>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.6rem', color: '#9ca3af', fontWeight: 600 }}>Gender</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {["Men", "Women", "Unisex"].map((gen) => (
                        <label key={gen} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff', cursor: 'pointer' }}>
                          <input 
                            type="checkbox" 
                            checked={adminSelectedGenders.includes(gen)} 
                            onChange={() => handleAdminGenderChange(gen)} 
                          />
                          {gen}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Products Catalog Grid */}
              <div style={{ flex: 1 }}>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', 
                  gap: '1.5rem' 
                }}>
                  {getAdminFilteredProducts().map((p) => {
                    const hasDiscount = p.discount > 0;
                    const originalPrice = hasDiscount 
                      ? Math.round(p.price / (1 - p.discount / 100))
                      : p.price;

                    return (
                      <div key={p._id} style={{
                        background: '#1f2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        padding: '1.2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}>
                        <div>
                          <img 
                            src={p.mainImg || "https://via.placeholder.com/250x200?text=No+Image"} 
                            alt={p.title} 
                            style={{ 
                              width: '100%', 
                              height: '180px', 
                              objectFit: 'contain', 
                              background: '#ffffff', 
                              borderRadius: '6px', 
                              marginBottom: '1rem',
                              padding: '0.2rem'
                            }}
                          />
                          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#ffffff', margin: '0 0 0.4rem 0' }}>{p.title}</h3>
                          <p style={{ 
                            fontSize: '0.85rem', 
                            color: '#9ca3af', 
                            display: '-webkit-box', 
                            WebkitLineClamp: '2', 
                            WebkitBoxOrient: 'vertical', 
                            overflow: 'hidden', 
                            height: '2.5rem', 
                            marginBottom: '0.8rem' 
                          }}>{p.description}</p>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.2rem' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#ffffff' }}>₹{p.price}</span>
                            {hasDiscount && (
                              <>
                                <span style={{ textDecoration: 'line-through', color: '#9ca3af', fontSize: '0.9rem' }}>₹{originalPrice}</span>
                                <span style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: 'bold' }}>({p.discount}% off)</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div>
                          <button 
                            onClick={() => {
                              // Initialize editing product structure with checkbox mappings
                              const sizeObj = { S: false, M: false, L: false, XL: false };
                              if (p.sizes && Array.isArray(p.sizes)) {
                                p.sizes.forEach(s => {
                                  if (sizeObj.hasOwnProperty(s)) sizeObj[s] = true;
                                });
                              }
                              setEditingProduct({
                                ...p,
                                carouselImg1: p.carousel && p.carousel[0] ? p.carousel[0] : "",
                                carouselImg2: p.carousel && p.carousel[1] ? p.carousel[1] : "",
                                carouselImg3: p.carousel && p.carousel[2] ? p.carousel[2] : "",
                                sizes: sizeObj
                              });
                              setIsEditModalOpen(true);
                            }}
                            style={{
                              background: '#febd69',
                              color: '#111111',
                              border: 'none',
                              padding: '0.6rem',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontWeight: 'bold',
                              width: '100%',
                              fontSize: '0.9rem',
                              marginBottom: '0.5rem'
                            }}
                          >
                            Update
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p._id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#f87171',
                              cursor: 'pointer',
                              fontSize: '0.85rem',
                              fontWeight: 'bold',
                              width: '100%',
                              textAlign: 'center'
                            }}
                          >
                            Delete Product
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {getAdminFilteredProducts().length === 0 && (
                  <div style={{ background: '#1f2937', padding: '4rem 2rem', borderRadius: '8px', border: '1px solid #374151', textAlign: 'center', color: '#9ca3af' }}>
                    No products match your selected filters.
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Add Product tab */}
        {activeTab === "add_product" && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 500 }}>Add New Product</h2>
              <button onClick={() => setActiveTab("dashboard")} style={{ background: 'none', border: '1px solid #febd69', color: '#febd69', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
                &larr; Back to Dashboard
              </button>
            </div>

            <div style={{ background: '#1f2937', padding: '2.5rem', borderRadius: '8px', border: '1px solid #374151', maxWidth: '700px' }}>
              <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                
                {/* Scrollable Container Wrapper matching reference image */}
                <div style={{ maxHeight: '450px', overflowY: 'auto', paddingRight: '0.8rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Product name</label>
                      <input 
                        type="text" 
                        placeholder="Product name"
                        value={newProduct.title} 
                        onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                        style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                        required 
                      />
                    </div>
                    <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Thumbnail Img url</label>
                      <input 
                        type="text" 
                        placeholder="Thumbnail Img url"
                        value={newProduct.mainImg} 
                        onChange={(e) => setNewProduct({ ...newProduct, mainImg: e.target.value })}
                        style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                        required 
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Price (₹)</label>
                      <input 
                        type="number" 
                        placeholder="Price"
                        value={newProduct.price} 
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                        required 
                      />
                    </div>
                    <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Discount (%)</label>
                      <input 
                        type="number" 
                        placeholder="Discount"
                        value={newProduct.discount} 
                        onChange={(e) => setNewProduct({ ...newProduct, discount: e.target.value })}
                        style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                        required 
                      />
                    </div>
                    <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Category</label>
                      <select 
                        value={newProduct.category} 
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                        style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                        required
                      >
                        <option value="Fashion">Fashion</option>
                        <option value="Electronics">Electronics</option>
                        <option value="mobiles">Mobiles</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Sports-Equipment">Sports Equipments</option>
                      </select>
                    </div>
                    <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Gender</label>
                      <select 
                        value={newProduct.gender} 
                        onChange={(e) => setNewProduct({ ...newProduct, gender: e.target.value })}
                        style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                        required
                      >
                        <option value="Unisex">Unisex</option>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Add-on Images (Carousel)</label>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <input 
                        type="text" 
                        placeholder="Add on img1 url"
                        value={newProduct.carouselImg1} 
                        onChange={(e) => setNewProduct({ ...newProduct, carouselImg1: e.target.value })}
                        style={{ flex: '1 1 180px', background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      />
                      <input 
                        type="text" 
                        placeholder="Add on img2 url"
                        value={newProduct.carouselImg2} 
                        onChange={(e) => setNewProduct({ ...newProduct, carouselImg2: e.target.value })}
                        style={{ flex: '1 1 180px', background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      />
                      <input 
                        type="text" 
                        placeholder="Add on img3 url"
                        value={newProduct.carouselImg3} 
                        onChange={(e) => setNewProduct({ ...newProduct, carouselImg3: e.target.value })}
                        style={{ flex: '1 1 180px', background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '1rem', color: '#ffffff', fontWeight: 'bold' }}>Available Size</label>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                      {['S', 'M', 'L', 'XL'].map((sz) => (
                        <label key={sz} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: '#fff', cursor: 'pointer' }}>
                          <input 
                            type="checkbox" 
                            checked={newProduct.sizes[sz] || false}
                            onChange={(e) => {
                              setNewProduct({
                                ...newProduct,
                                sizes: {
                                  ...newProduct.sizes,
                                  [sz]: e.target.checked
                                }
                              });
                            }}
                          />
                          {sz}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Product Description</label>
                    <textarea 
                      placeholder="Product Description"
                      value={newProduct.description} 
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      rows="4"
                      required 
                    />
                  </div>

                </div>

                <button 
                  type="submit" 
                  style={{
                    background: '#febd69',
                    color: '#111',
                    border: 'none',
                    padding: '0.9rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginTop: '1rem'
                  }}
                >
                  Add product
                </button>

              </form>
            </div>
          </div>
        )}

        {/* Edit Product Modal Overlay */}
        {isEditModalOpen && editingProduct && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '2rem'
          }}>
            <div style={{
              background: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              width: '100%',
              maxWidth: '650px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #374151', paddingBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0, color: '#ffffff' }}>Edit Product</h2>
                <button 
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setEditingProduct(null);
                  }}
                  style={{ background: 'none', border: 'none', color: '#9ca3af', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleUpdateProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Product Title</label>
                    <input 
                      type="text" 
                      value={editingProduct.title} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      required 
                    />
                  </div>
                  <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Main Image (Thumbnail) URL</label>
                    <input 
                      type="text" 
                      value={editingProduct.mainImg} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, mainImg: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      required 
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Price (₹)</label>
                    <input 
                      type="number" 
                      value={editingProduct.price} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      required 
                    />
                  </div>
                  <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Discount (%)</label>
                    <input 
                      type="number" 
                      value={editingProduct.discount} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, discount: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      required 
                    />
                  </div>
                  <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Category</label>
                    <select 
                      value={editingProduct.category} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      required
                    >
                      <option value="Fashion">Fashion</option>
                      <option value="Electronics">Electronics</option>
                      <option value="mobiles">Mobiles</option>
                      <option value="Groceries">Groceries</option>
                      <option value="Sports-Equipment">Sports Equipments</option>
                    </select>
                  </div>
                  <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Gender</label>
                    <select 
                      value={editingProduct.gender} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, gender: e.target.value })}
                      style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                      required
                    >
                      <option value="Unisex">Unisex</option>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Add-on Images (Carousel)</label>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <input 
                      type="text" 
                      placeholder="Add-on img1 url"
                      value={editingProduct.carouselImg1} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, carouselImg1: e.target.value })}
                      style={{ flex: '1 1 180px', background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                    />
                    <input 
                      type="text" 
                      placeholder="Add-on img2 url"
                      value={editingProduct.carouselImg2} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, carouselImg2: e.target.value })}
                      style={{ flex: '1 1 180px', background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                    />
                    <input 
                      type="text" 
                      placeholder="Add-on img3 url"
                      value={editingProduct.carouselImg3} 
                      onChange={(e) => setEditingProduct({ ...editingProduct, carouselImg3: e.target.value })}
                      style={{ flex: '1 1 180px', background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Available Size</label>
                  <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {['S', 'M', 'L', 'XL'].map((sz) => (
                      <label key={sz} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: '#fff', cursor: 'pointer' }}>
                        <input 
                          type="checkbox" 
                          checked={editingProduct.sizes[sz] || false}
                          onChange={(e) => {
                            setEditingProduct({
                              ...editingProduct,
                              sizes: {
                                ...editingProduct.sizes,
                                [sz]: e.target.checked
                              }
                            });
                          }}
                        />
                        {sz}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.9rem', color: '#9ca3af' }}>Description</label>
                  <textarea 
                    value={editingProduct.description} 
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    style={{ background: '#111827', border: '1px solid #4b5563', borderRadius: '4px', padding: '0.7rem', color: '#fff' }}
                    rows="4"
                    required 
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button 
                    type="submit" 
                    style={{
                      flex: 1,
                      background: '#febd69',
                      color: '#111',
                      border: 'none',
                      padding: '0.9rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Save Changes
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      setIsEditModalOpen(false);
                      setEditingProduct(null);
                    }}
                    style={{
                      flex: 1,
                      background: '#ef4444',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.9rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Admin;
