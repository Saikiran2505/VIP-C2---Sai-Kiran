import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [activeImg, setActiveImg] = useState("");
  const [addToCartSuccess, setAddToCartSuccess] = useState("");

  // Review Form States
  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  const [reviewForm, setReviewForm] = useState({
    name: currentUser ? currentUser.username : "",
    rating: "5",
    comment: ""
  });
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [reviewError, setReviewError] = useState("");

  const fetchProduct = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch product details");
      const data = await res.json();
      setProduct(data);
      setActiveImg(data.mainImg || "");
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!currentUser) {
      alert("Please sign in to add items to your cart.");
      navigate("/login");
      return;
    }
    setAddingToCart(true);
    setAddToCartSuccess("");
    try {
      const userId = currentUser._id;

      const payload = {
        userId,
        title: product.title,
        description: product.description,
        mainImg: product.mainImg,
        size: product.sizes?.[0] || 'Default',
        quantity: 1,
        price: product.price,
        discount: product.discount
      };

      const res = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setAddToCartSuccess("Added to cart successfully!");
        setTimeout(() => setAddToCartSuccess(""), 4000);
      } else {
        const data = await res.json();
        alert(data.message || "Could not add to cart");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewSuccess("");
    setReviewError("");

    if (!reviewForm.name.trim() || !reviewForm.comment.trim()) {
      setReviewError("Please fill out all fields.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: reviewForm.name,
          rating: Number(reviewForm.rating),
          comment: reviewForm.comment
        })
      });

      if (res.ok) {
        const updatedProduct = await res.json();
        setProduct(updatedProduct);
        setReviewSuccess("Review submitted successfully!");
        setReviewForm({
          name: currentUser ? currentUser.username : "",
          rating: "5",
          comment: ""
        });
      } else {
        const data = await res.json();
        setReviewError(data.message || "Failed to submit review.");
      }
    } catch (err) {
      console.error(err);
      setReviewError("Error connecting to server. Try again.");
    }
  };

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#febd69' : '#ccc', fontSize: '1.1rem', marginRight: '0.1rem' }}>
          ★
        </span>
      );
    }
    return stars;
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading product details...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;
  if (!product) return <div style={{ padding: '2rem' }}>Product not found</div>;

  const hasDiscount = product.discount > 0;
  const originalPrice = hasDiscount 
    ? Math.round(product.price / (1 - product.discount / 100))
    : product.price;

  return (
    <div style={{ padding: '2rem', maxWidth: '1100px', margin: '0 auto', backgroundColor: 'var(--bg-color)', minHeight: 'calc(100vh - 120px)' }}>
      <Link to="/products" style={{ textDecoration: 'none', color: 'var(--text-light)', marginBottom: '2rem', display: 'inline-block', fontWeight: 500 }}>
        &larr; Back to Catalog
      </Link>
      
      {/* Product info split */}
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', marginTop: '1rem', background: 'var(--white)', padding: '2rem', borderRadius: '8px', boxShadow: 'var(--box-shadow)', marginBottom: '3rem' }}>
        
        {/* Left: main image and carousel */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '1.2rem', alignItems: 'center' }}>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#fcfcfc', border: '1px solid #f0f0f0', borderRadius: '8px', padding: '1rem' }}>
            <img 
              src={activeImg || "https://via.placeholder.com/500x500?text=No+Image"} 
              alt={product.title} 
              style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', borderRadius: '8px', transition: 'all 0.3s ease' }}
            />
          </div>
          {product.carousel && product.carousel.length > 0 && (
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {product.carousel.map((imgUrl, idx) => {
                const isActive = activeImg === imgUrl;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(imgUrl)}
                    style={{
                      width: '75px',
                      height: '75px',
                      padding: '2px',
                      border: isActive ? '2px solid #e77600' : '1px solid var(--border-color)',
                      borderRadius: '6px',
                      background: 'var(--white)',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 0 6px rgba(231, 118, 0, 0.35)' : 'none',
                      transition: 'all 0.2s ease',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.border = '1px solid #777';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.border = '1px solid var(--border-color)';
                        e.currentTarget.style.transform = 'scale(1)';
                      }
                    }}
                  >
                    <img 
                      src={imgUrl} 
                      alt={`${product.title} view ${idx + 1}`} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
        
        {/* Right: details details */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontWeight: 500 }}>{product.title}</h1>
          <p style={{ color: 'var(--text-light)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', fontWeight: 600 }}>
            {product.category}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', margin: '0.8rem 0' }}>
            {renderStars(Math.round(product.reviews?.reduce((acc, r) => acc + r.rating, 0) / (product.reviews?.length || 1) || 5))}
            <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginLeft: '0.5rem' }}>
              ({product.reviews?.length || 0} reviews)
            </span>
          </div>
          
          {/* Indian Rupee Strikethrough Price details */}
          <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
            <span style={{ fontSize: '2.2rem', fontWeight: 'bold' }}>₹{product.price}</span>
            {hasDiscount && (
              <>
                <span style={{ textDecoration: 'line-through', color: '#777', fontSize: '1.4rem' }}>₹{originalPrice}</span>
                <span style={{ color: '#b12704', background: '#fee2e2', padding: '0.3rem 0.8rem', borderRadius: '4px', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  {product.discount}% OFF
                </span>
              </>
            )}
          </div>
          
          <h3 style={{ margin: '1.5rem 0 0.5rem 0', fontSize: '1.25rem', fontWeight: 600 }}>Description</h3>
          <p style={{ lineHeight: '1.6', color: '#333', fontSize: '1.05rem', marginBottom: '2rem' }}>{product.description}</p>
          
          <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
            {addToCartSuccess && (
              <div style={{ background: '#ebf6f0', color: '#067d62', padding: '0.8rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.95rem', fontWeight: 500 }}>
                ✅ {addToCartSuccess}
              </div>
            )}
            <button 
              onClick={handleAddToCart}
              disabled={addingToCart}
              className="btn-primary"
              style={{ 
                width: '100%', 
                padding: '1.1rem', 
                fontSize: '1.15rem',
                borderRadius: '4px',
                border: 'none'
              }}
            >
              {addingToCart ? "Adding to Cart..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews section split */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
        
        {/* Left: existing reviews list */}
        <div style={{ flex: '1 1 500px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '2rem' }}>Customer Reviews</h2>
          
          {product.reviews && product.reviews.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {product.reviews.map((rev) => (
                <div 
                  key={rev._id} 
                  className="card"
                  style={{
                    background: 'var(--white)',
                    padding: '1.2rem',
                    borderRadius: '8px',
                    boxShadow: 'var(--box-shadow)',
                    border: '1px solid #f0f0f0'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>{rev.name}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                      {new Date(rev.createdAt || Date.now()).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div style={{ marginBottom: '0.6rem' }}>
                    {renderStars(rev.rating)}
                  </div>
                  
                  <p style={{ color: '#333', lineHeight: '1.5', margin: 0, fontSize: '0.95rem' }}>
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-light)', fontSize: '1.05rem', background: 'var(--white)', padding: '2rem', borderRadius: '8px', boxShadow: 'var(--box-shadow)', textAlign: 'center' }}>
              No reviews yet. Be the first to review this product!
            </p>
          )}
        </div>

        {/* Right: add review form */}
        <div style={{ flex: '1 1 400px', background: 'var(--white)', padding: '2rem', borderRadius: '8px', boxShadow: 'var(--box-shadow)', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 500, marginBottom: '1.5rem' }}>Write a Customer Review</h2>

          {currentUser ? (
            <>
              {reviewSuccess && (
                <div style={{ background: '#ebf6f0', color: '#067d62', padding: '0.8rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 500 }}>
                  ✅ {reviewSuccess}
                </div>
              )}
              {reviewError && (
                <div style={{ background: '#fdf2f2', color: '#b12704', padding: '0.8rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 500 }}>
                  ⚠️ {reviewError}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.3rem' }}>Your Name</label>
                  <input 
                    type="text"
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      borderRadius: '4px',
                      border: '1px solid #ccc',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.3rem' }}>Rating</label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      borderRadius: '4px',
                      border: '1px solid #ccc',
                      fontSize: '0.95rem',
                      outline: 'none',
                      background: 'white'
                    }}
                    required
                  >
                    <option value="5">5 ★★★★★ (Excellent)</option>
                    <option value="4">4 ★★★★☆ (Very Good)</option>
                    <option value="3">3 ★★★☆☆ (Good)</option>
                    <option value="2">2 ★★☆☆☆ (Fair)</option>
                    <option value="1">1 ★☆☆☆☆ (Poor)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.3rem' }}>Comment</label>
                  <textarea 
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    placeholder="Share your thoughts about this product..."
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      borderRadius: '4px',
                      border: '1px solid #ccc',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    padding: '0.8rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    borderRadius: '4px',
                    border: 'none',
                    marginTop: '0.5rem'
                  }}
                >
                  Submit Review
                </button>

              </form>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', marginBottom: '1.2rem' }}>
                You must be signed in to write a review.
              </p>
              <Link to="/login" className="btn-secondary" style={{ display: 'inline-block', width: '100%', textAlign: 'center', textDecoration: 'none' }}>
                Sign In to Review
              </Link>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default ProductDetails;
