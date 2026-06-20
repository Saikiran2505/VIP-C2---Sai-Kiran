const Footer = () => {
    return (
      <footer style={{ 
        background: 'var(--primary-color)', 
        color: 'var(--white)', 
        padding: '3rem 2rem 1.5rem', 
        marginTop: 'auto' 
      }}>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'space-between', 
          maxWidth: '1200px', 
          margin: '0 auto',
          gap: '2rem'
        }}>
          <div style={{ flex: '1 1 200px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--white)', fontSize: '1.1rem' }}>Get to Know Us</h3>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>About ShopEZ</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Careers</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Press Releases</a></li>
            </ul>
          </div>
  
          <div style={{ flex: '1 1 200px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--white)', fontSize: '1.1rem' }}>Connect with Us</h3>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Facebook</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Twitter</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Instagram</a></li>
            </ul>
          </div>
  
          <div style={{ flex: '1 1 200px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--white)', fontSize: '1.1rem' }}>Let Us Help You</h3>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Your Account</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Returns Centre</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>100% Purchase Protection</a></li>
              <li><a href="#" style={{ color: '#ccc', fontSize: '0.9rem' }}>Help</a></li>
            </ul>
          </div>
        </div>
  
        <div style={{ 
          textAlign: 'center', 
          marginTop: '3rem', 
          paddingTop: '1.5rem', 
          borderTop: '1px solid #3a4553',
          color: '#ccc',
          fontSize: '0.85rem'
        }}>
          &copy; {new Date().getFullYear()} ShopEZ. All rights reserved.
        </div>
      </footer>
    );
  };
  
  export default Footer;
