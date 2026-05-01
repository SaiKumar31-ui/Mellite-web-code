import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const S = {
  page: { background: '#faf6f0', minHeight: '100vh', padding: '48px 20px', fontFamily: "'Segoe UI',sans-serif" },
  wrap: { maxWidth: '900px', margin: '0 auto' },
  topRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' },
  heading: { color: '#2d1a0e', fontSize: '32px', fontWeight: '800' },
  badge: { background: '#5a3e28', color: '#e8c97a', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '700' },
  empty: { textAlign: 'center', padding: '80px 20px', color: '#a0856a' },
  emptyIcon: { fontSize: '64px', marginBottom: '16px' },
  emptyText: { fontSize: '20px', fontWeight: '700', color: '#5a3e28', marginBottom: '8px' },
  shopBtn: { display: 'inline-block', marginTop: '20px', background: '#5a3e28', color: '#e8c97a', padding: '12px 28px', borderRadius: '10px', border: 'none', fontWeight: '700', fontSize: '15px', cursor: 'pointer' },
  card: { background: '#fff', borderRadius: '16px', padding: '24px 28px', marginBottom: '20px', boxShadow: '0 4px 20px rgba(45,26,14,0.09)', border: '1px solid #f0e0c8' },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f0e0c8' },
  orderName: { color: '#2d1a0e', fontWeight: '800', fontSize: '18px' },
  statusBadge: { background: '#e8f5e9', color: '#2e7d32', padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', border: '1px solid #a5d6a7' },
  infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '12px', marginBottom: '16px' },
  infoBox: { background: '#fdf6ec', borderRadius: '10px', padding: '12px 14px' },
  infoLabel: { color: '#a0856a', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' },
  infoVal: { color: '#2d1a0e', fontWeight: '600', fontSize: '14px' },
  itemsTitle: { color: '#5a3e28', fontWeight: '700', fontSize: '13px', marginBottom: '10px', letterSpacing: '0.5px' },
  itemRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#fdf6ec', borderRadius: '8px', marginBottom: '6px', fontSize: '14px' },
  itemName: { color: '#2d1a0e', fontWeight: '600' },
  itemQty: { color: '#7a5c3a', fontSize: '13px' },
  itemPrice: { color: '#3a6e20', fontWeight: '700' },
  totalRow: { display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', borderTop: '1px solid #f0e0c8', marginTop: '8px' },
  totalLabel: { color: '#5a3e28', fontWeight: '700', fontSize: '15px' },
  totalVal: { color: '#2d1a0e', fontWeight: '800', fontSize: '18px' },
};

export default function OrderHistory() {
  const { orders } = useCart();
  const navigate = useNavigate();

  return (
    <div style={S.page}>
      <div style={S.wrap}>
        <div style={S.topRow}>
          <div>
            <h1 style={S.heading}>Order History 📋</h1>
            <p style={{ color: '#7a5c3a', marginTop: '4px', fontSize: '14px' }}>All your placed orders in one place</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <span style={S.badge}>{orders.length} Order{orders.length !== 1 ? 's' : ''}</span>
            <button onClick={() => navigate('/')} style={{ background: '#f0e8d8', color: '#5a3e28', border: 'none', padding: '8px 18px', borderRadius: '10px', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>Back to Home</button>
            <button onClick={() => navigate('/order')} style={{ background: '#5a3e28', color: '#e8c97a', border: 'none', padding: '8px 18px', borderRadius: '10px', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>+ New Order</button>
          </div>
        </div>

        {orders.length === 0 ? (
          <div style={S.empty}>
            <div style={S.emptyIcon}>📦</div>
            <div style={S.emptyText}>No orders yet!</div>
            <div style={{ color: '#a0856a', fontSize: '15px' }}>Place your first order to see it here.</div>
            <button style={S.shopBtn} onClick={() => navigate('/')}>Shop Now</button>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} style={S.card}>
              {/* Card Header */}
              <div style={S.cardTop}>
                <div>
                  <div style={S.orderName}>#{order.orderName}</div>
                  <div style={{ color: '#a0856a', fontSize: '12px', marginTop: '2px' }}>Placed on {order.date}</div>
                </div>
                <span style={S.statusBadge}>✓ {order.status}</span>
              </div>

              {/* Info Grid */}
              <div style={S.infoGrid}>
                <div style={S.infoBox}>
                  <div style={S.infoLabel}>Customer Name</div>
                  <div style={S.infoVal}>👤 {order.name}</div>
                </div>
                <div style={S.infoBox}>
                  <div style={S.infoLabel}>Mobile Number</div>
                  <div style={S.infoVal}>📱 {order.phone}</div>
                </div>
                <div style={S.infoBox}>
                  <div style={S.infoLabel}>Email</div>
                  <div style={S.infoVal}>✉️ {order.email}</div>
                </div>
                <div style={S.infoBox}>
                  <div style={S.infoLabel}>Order Date</div>
                  <div style={S.infoVal}>📅 {order.date}</div>
                </div>
                <div style={{ ...S.infoBox, gridColumn: 'span 2' }}>
                  <div style={S.infoLabel}>Delivery Address</div>
                  <div style={S.infoVal}>📍 {order.address}</div>
                </div>
                {order.notes && (
                  <div style={{ ...S.infoBox, gridColumn: 'span 2' }}>
                    <div style={S.infoLabel}>Special Notes</div>
                    <div style={S.infoVal}>📝 {order.notes}</div>
                  </div>
                )}
              </div>

              {/* Items */}
              <div style={S.itemsTitle}>🛒 ORDERED ITEMS</div>
              {order.items.map(item => (
                <div key={item.id} style={S.itemRow}>
                  <span style={{ fontSize: '20px' }}>{item.emoji}</span>
                  <span style={{ ...S.itemName, flex: 1, marginLeft: '10px' }}>{item.name}</span>
                  <span style={S.itemQty}>x{item.qty}</span>
                  <span style={{ ...S.itemPrice, marginLeft: '16px' }}>₹{item.price * item.qty}</span>
                </div>
              ))}
              <div style={S.totalRow}>
                <span style={S.totalLabel}>Order Total</span>
                <span style={S.totalVal}>₹{order.total}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
