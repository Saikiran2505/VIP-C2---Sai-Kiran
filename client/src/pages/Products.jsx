import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Router Search Parameters
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";
  const urlCategory = searchParams.get("category") || "";

  // Local Filter States
  const [sortBy, setSortBy] = useState("popular");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);
  const [showFilters, setShowFilters] = useState(true);

  // Initialize filters based on URL category
  useEffect(() => {
    if (urlCategory) {
      // Find matching category (case-insensitive)
      const standardCats = ["mobiles", "Electronics", "Sports-Equipment", "Fashion", "Groceries"];
      const match = standardCats.find(c => c.toLowerCase() === urlCategory.toLowerCase());
      if (match) {
        setSelectedCategories([match]);
      } else {
        setSelectedCategories([urlCategory]);
      }
    } else {
      setSelectedCategories([]);
    }
  }, [urlCategory]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter handlers
  const handleCategoryChange = (catName) => {
    if (selectedCategories.includes(catName)) {
      setSelectedCategories(selectedCategories.filter(c => c !== catName));
    } else {
      setSelectedCategories([...selectedCategories, catName]);
    }
    // Remove url category if user manually toggles
    if (urlCategory) {
      searchParams.delete("category");
      setSearchParams(searchParams);
    }
  };

  const handleGenderChange = (genderName) => {
    if (selectedGenders.includes(genderName)) {
      setSelectedGenders(selectedGenders.filter(g => g !== genderName));
    } else {
      setSelectedGenders([...selectedGenders, genderName]);
    }
  };

  // Perform Filtering & Sorting
  const getFilteredProducts = () => {
    let list = [...products];

    // 1. Search filter
    if (urlSearch.trim()) {
      const q = urlSearch.toLowerCase().trim();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    // 2. Category filter
    if (selectedCategories.length > 0) {
      list = list.filter(p => 
        selectedCategories.some(cat => cat.toLowerCase() === p.category.toLowerCase())
      );
    }

    // 3. Gender filter
    if (selectedGenders.length > 0) {
      list = list.filter(p => 
        selectedGenders.some(gen => gen.toLowerCase() === p.gender.toLowerCase())
      );
    }

    // 4. Sorting
    if (sortBy === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount") {
      list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    return list;
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading products...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;

  const filteredList = getFilteredProducts();

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 120px)', backgroundColor: 'var(--bg-color)' }}>
      
      {/* Sidebar Filters */}
      {/* Sidebar Filters */}
      <aside style={{ 
        width: showFilters ? '280px' : '0px', 
        opacity: showFilters ? 1 : 0,
        padding: showFilters ? '2rem 1.5rem' : '2rem 0px',
        borderRight: showFilters ? '1px solid var(--border-color)' : '0px solid var(--border-color)',
        overflow: 'hidden',
        transition: 'width 0.3s ease, padding 0.3s ease, opacity 0.3s ease, border-width 0.3s ease',
        background: 'var(--white)', 
        flexShrink: 0
      }}>
        <div style={{ width: '250px' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', fontWeight: 600 }}>Filters</h2>

          {/* Sort By Section */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-light)', fontWeight: 600 }}>Sort By</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="sortBy" 
                  checked={sortBy === "popular"} 
                  onChange={() => setSortBy("popular")} 
                />
                Popular
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="sortBy" 
                  checked={sortBy === "price_asc"} 
                  onChange={() => setSortBy("price_asc")} 
                />
                Price (low to high)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="sortBy" 
                  checked={sortBy === "price_desc"} 
                  onChange={() => setSortBy("price_desc")} 
                />
                Price (high to low)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="sortBy" 
                  checked={sortBy === "discount"} 
                  onChange={() => setSortBy("discount")} 
                />
                Discount
              </label>
            </div>
          </div>

          {/* Categories Section */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-light)', fontWeight: 600 }}>Categories</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {["mobiles", "Electronics", "Sports-Equipment", "Fashion", "Groceries"].map((cat) => (
                <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.some(c => c.toLowerCase() === cat.toLowerCase())} 
                    onChange={() => handleCategoryChange(cat)} 
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Gender Section */}
          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.8rem', color: 'var(--text-light)', fontWeight: 600 }}>Gender</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {["Men", "Women", "Unisex"].map((gen) => (
                <label key={gen} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedGenders.includes(gen)} 
                    onChange={() => handleGenderChange(gen)} 
                  />
                  {gen}
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 500, margin: 0 }}>
              {urlSearch ? `Search Results for "${urlSearch}"` : "All Products"}
            </h1>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              style={{
                background: 'var(--white)',
                border: '1px solid var(--border-color)',
                padding: '0.5rem 1.2rem',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                fontWeight: 500,
                color: 'var(--text-main)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9f9f9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--white)'}
            >
              {showFilters ? "⚡ Hide Filters" : "⚡ Show Filters"}
            </button>
          </div>
          <span style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>
            Showing {filteredList.length} products
          </span>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '2rem'
        }}>
          {filteredList.map((product) => {
            const hasDiscount = product.discount > 0;
            const originalPrice = hasDiscount 
              ? Math.round(product.price / (1 - product.discount / 100))
              : product.price;

            return (
              <div 
                key={product._id} 
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '1.2rem',
                  borderRadius: '8px',
                  background: 'var(--white)',
                  boxShadow: 'var(--box-shadow)',
                  position: 'relative'
                }}
              >
                <img 
                  src={product.mainImg || "https://via.placeholder.com/250x200?text=No+Image"} 
                  alt={product.title} 
                  style={{ width: '100%', height: '220px', objectFit: 'contain', borderRadius: '4px', marginBottom: '1rem' }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.4rem 0', fontWeight: 500 }}>{product.title}</h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginBottom: '0.8rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.description}
                  </p>
                  
                  {/* Strikethrough Pricing Layout */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: 'auto', marginBottom: '1.2rem' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>₹{product.price}</span>
                    {hasDiscount && (
                      <>
                        <span style={{ textDecoration: 'line-through', color: '#777', fontSize: '0.9rem' }}>₹{originalPrice}</span>
                        <span style={{ color: '#b12704', fontSize: '0.85rem', fontWeight: 'bold' }}>({product.discount}% off)</span>
                      </>
                    )}
                  </div>

                  <Link 
                    to={`/products/${product._id}`} 
                    className="btn-primary"
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      textDecoration: 'none',
                      padding: '0.7rem',
                      borderRadius: '4px',
                      fontSize: '0.95rem'
                    }}
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filteredList.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--white)', borderRadius: '8px', boxShadow: 'var(--box-shadow)', marginTop: '2rem' }}>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>No products match your selected filters.</p>
          </div>
        )}
      </main>

    </div>
  );
};

export default Products;
