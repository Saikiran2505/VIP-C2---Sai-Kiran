import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [bannerUrl, setBannerUrl] = useState("https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80"); // Default

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/banner");
        if (res.ok) {
          const data = await res.json();
          if (data.bannerUrl) {
            setBannerUrl(data.bannerUrl);
          }
        }
      } catch (err) {
        console.error("Failed to load banner: ", err);
      }
    };
    fetchBanner();
  }, []);

  const categories = [
    {
      name: "Fashion",
      queryName: "Fashion",
      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80"
    },
    {
      name: "Electronics",
      queryName: "Electronics",
      img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80"
    },
    {
      name: "Mobiles",
      queryName: "mobiles",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80"
    },
    {
      name: "Groceries",
      queryName: "Groceries",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80"
    },
    {
      name: "Sports Equipments",
      queryName: "Sports-Equipment",
      img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&q=80"
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      {/* Banner Section */}
      <div style={{ width: '100%', overflow: 'hidden', position: 'relative' }}>
        <img 
          src={bannerUrl} 
          alt="Super Sale Banner" 
          style={{ width: '100%', height: '350px', objectFit: 'cover', display: 'block' }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 60%, rgba(243,243,243,1) 100%)'
        }} />
      </div>

      {/* Categories Grid Container */}
      <div style={{ maxWidth: '1200px', margin: '-50px auto 0', padding: '0 2rem 4rem', position: 'relative', zIndex: 5 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1.5rem',
          justifyContent: 'center'
        }}>
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={`/products?category=${cat.queryName}`}
              style={{ textDecoration: 'none' }}
            >
              <div 
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '1.2rem',
                  borderRadius: '12px',
                  background: 'var(--white)',
                  boxShadow: 'var(--box-shadow)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = 'var(--box-shadow-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--box-shadow)';
                }}
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  style={{ width: '130px', height: '130px', objectFit: 'cover', borderRadius: '50%', marginBottom: '1rem', border: '3px solid #eee' }}
                />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Welcome Section */}
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 500, marginBottom: '0.8rem' }}>Welcome to ShopEZ</h2>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Discover top deals in Electronics, Fashion, Mobiles, and Sports equipment. Fast delivery, easy returns.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link 
              to="/products"
              style={{
                display: 'inline-block',
                background: '#e77600',
                color: '#fff',
                padding: '0.8rem 2rem',
                borderRadius: '24px',
                fontWeight: 'bold',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              Explore Catalog &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
