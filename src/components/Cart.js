import { useCart } from '../context/CartContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const C = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 },
  drawer: { position: 'fixed', top: 0, right: 0, width: '340px', height: '100vh', background: '#fdf6ec', zIndex: 201, display: 'flex', flexDirection: 'column', boxShadow: '-4px 0 24px rgba(0,0,0,0.2)' },
  header: { background: '#2d1a0e', color: '#e8c97a', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '18px', fontWeight: '700' },
  closeBtn: { background: 'none', border: 'none', color: '#e8c97a', fontSize: '22px', cursor: 'pointer' },
  body: { flex: 1, overflowY: 'auto', padding: '16px' },
  item: { display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', borderRadius: '10px', padding: '12px', marginBottom: '10px', boxShadow: '0 1px 6px rgba(0,0,0,0.07)' },
  name: { fontWeight: '600', color: '#2d1a0e', fontSize: '14px' },
  price: { color: '#7a5c3a', fontSize: '13px' },
  qtyRow: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' },
  qtyBtn: { background: '#5a3e28', color: '#fff', border: 'none', width: '24px', height: '24px', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' },
  removeBtn: { background: 'none', border: 'none', color: '#c0392b', cursor: 'pointer', fontSize: '18px' },
  footer: { padding: '20px 24px', borderTop: '1px solid #e8d5b7', background: '#fff' },
  total: { fontSize: '18px', fontWeight: '700', color: '#2d1a0e', marginBottom: '12px' },
  checkoutBtn: { width: '100%', background: '#5a8a3c', color: '#fff', border: 'none', padding: '12px', borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' },
  empty: { textAlign: 'center', color: '#a0856a', marginTop: '60px', fontSize: '15px' },
};

export default function Cart() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty, total } = useCart();
  const [showWarning, setShowWarning] = useState(false);
  const navigate = useNavigate();
  if (!cartOpen) return null;

  const goToOrder = () => { setCartOpen(false); navigate('/order'); };
  const handleClose = () => {
    if (cart.length > 0) { setShowWarning(true); return; }
    setCartOpen(false);
  };
  const confirmClose = () => { setShowWarning(false); setCartOpen(false); };

  return (
    <>
      <div style={C.overlay} onClick={handleClose} />
      <div style={C.drawer}>
        <div style={C.header}>
          🛒 Your Cart
          <button style={C.closeBtn} onClick={handleClose}>✕</button>
        </div>
        <div style={C.body}>
          {/* Warning banner */}
          {showWarning && (
            <div style={{ background: '#fff8e1', border: '1px solid #f0a500', borderRadius: '10px', padding: '14px', marginBottom: '12px' }}>
              <div style={{ fontWeight: '700', color: '#b7770d', fontSize: '14px', marginBottom: '6px' }}>⚠️ Order not completed!</div>
              <div style={{ color: '#7a5500', fontSize: '13px', marginBottom: '12px' }}>You have {cart.length} item(s) in your cart. Complete your order before leaving.</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={goToOrder} style={{ flex: 1, background: '#5a8a3c', color: '#fff', border: 'none', padding: '8px', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>Complete Order</button>
                <button onClick={confirmClose} style={{ flex: 1, background: '#e74c3c', color: '#fff', border: 'none', padding: '8px', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>Close Anyway</button>
              </div>
            </div>
          )}
          {cart.length === 0
            ? <p style={C.empty}>Your cart is empty 🌾<br />Add some millet goodness!</p>
            : cart.map(item => (
              <div key={item.id} style={C.item}>
                <span style={{ fontSize: '28px' }}>{item.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={C.name}>{item.name}</div>
                  <div style={C.price}>₹{item.price} each</div>
                  <div style={C.qtyRow}>
                    <button style={C.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span style={{ fontWeight: '600', color: '#2d1a0e' }}>{item.qty}</span>
                    <button style={C.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '700', color: '#5a8a3c' }}>₹{item.price * item.qty}</div>
                  <button style={C.removeBtn} onClick={() => removeFromCart(item.id)}>🗑</button>
                </div>
              </div>
            ))
          }
        </div>
        {cart.length > 0 && (
          <div style={C.footer}>
            <div style={C.total}>Total: ₹{total}</div>
            <button style={C.checkoutBtn} onClick={goToOrder}>Proceed to Order →</button>
          </div>
        )}
      </div>
    </>
  );
}
