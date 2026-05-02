import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { SITE } from '../siteConfig';

const C = {
  nav: { position: 'sticky', top: 0, zIndex: 100, background: 'rgba(15,10,5,0.92)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', padding: '0 48px', height: '72px', borderBottom: '1px solid rgba(200,150,10,0.15)' },
  logoCircle: { width: '40px', height: '40px', borderRadius: '50%', background: '#3a5c2e', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '800', fontSize: '16px', marginRight: '12px', flexShrink: 0 },
  brandWrap: { display: 'flex', flexDirection: 'column', marginRight: 'auto', textDecoration: 'none' },
  brandName: { color: '#fff', fontWeight: '800', fontSize: '15px', letterSpacing: '0.3px', lineHeight: '1.2' },
  tagline: { color: 'rgba(255,255,255,0.65)', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase' },
  links: { display: 'flex', alignItems: 'center', gap: '4px', marginRight: '24px' },
  link: { color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: '14px', padding: '6px 16px', borderRadius: '6px', fontWeight: '500' },
  orderBtn: { background: '#fff', color: '#1a2e1a', border: 'none', padding: '10px 24px', borderRadius: '50px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' },
  cartBtn: { position: 'relative', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', marginLeft: '10px', backdropFilter: 'blur(4px)' },
  badge: { position: 'absolute', top: '-6px', right: '-6px', background: '#c0392b', color: '#fff', borderRadius: '50%', width: '18px', height: '18px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
};

export default function Navbar() {
  const { cart, setCartOpen } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const scrollTo = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={C.nav}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', marginRight: 'auto' }}>
        <img
          src="/hero-bg.png"
          alt="Chirudhanyala Kitchen"
          style={{ height: '56px', width: '56px', borderRadius: '50%', objectFit: 'contain', objectPosition: 'center', marginRight: '10px', background: '#fff', padding: '2px', border: '2px solid rgba(200,150,10,0.4)' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={C.brandName}>{SITE.name}</span>
          <span style={C.tagline}>{SITE.tagline}</span>
        </div>
      </Link>
      <div style={C.links}>
        <button onClick={() => scrollTo('story')} style={{ ...C.link, background: 'none', border: 'none', cursor: 'pointer' }}>Story</button>
        <button onClick={() => scrollTo('products')} style={{ ...C.link, background: 'none', border: 'none', cursor: 'pointer' }}>Products</button>
        <button onClick={() => scrollTo('millets')} style={{ ...C.link, background: 'none', border: 'none', cursor: 'pointer' }}>Millets</button>
        <button onClick={() => scrollTo('promise')} style={{ ...C.link, background: 'none', border: 'none', cursor: 'pointer' }}>Promise</button>
        <button onClick={() => scrollTo('about')} style={{ ...C.link, background: 'none', border: 'none', cursor: 'pointer' }}>About</button>
        <button onClick={() => scrollTo('contact')} style={{ ...C.link, background: 'none', border: 'none', cursor: 'pointer' }}>Contact</button>
        <Link to="/order" style={C.link}>Order</Link>
        <Link to="/order-history" style={C.link}>History</Link>
      </div>
      <button style={C.orderBtn} onClick={() => navigate('/order')}>Order Now →</button>
      <button style={C.cartBtn} onClick={() => setCartOpen(true)}>
        🛒
        {count > 0 && <span style={C.badge}>{count}</span>}
      </button>
    </nav>
  );
}
