import { useState, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { SITE, CONTACT, FOOTER } from '../siteConfig';

const allProducts = [
  { id: 1, name: 'Ragi Laddu', category: 'Snacks', price: 180, emoji: '🟤', desc: 'Traditional finger millet sweet balls' },
  { id: 2, name: 'Jowar Murukku', category: 'Snacks', price: 120, emoji: '🌀', desc: 'Crispy sorghum spirals, lightly spiced' },
  { id: 3, name: 'Bajra Chikki', category: 'Snacks', price: 100, emoji: '🍫', desc: 'Pearl millet jaggery brittle' },
  { id: 4, name: 'Foxtail Millet Idli Mix', category: 'Ready Mixes', price: 220, emoji: '🫙', desc: 'Just add water, steam and serve' },
  { id: 5, name: 'Kodo Millet Dosa Mix', category: 'Ready Mixes', price: 200, emoji: '🥞', desc: 'Crispy dosas in minutes' },
  { id: 6, name: 'Little Millet Upma Mix', category: 'Ready Mixes', price: 190, emoji: '🍲', desc: 'Wholesome breakfast in a pack' },
  { id: 7, name: 'Organic Foxtail Millet', category: 'Organic Grains', price: 150, emoji: '🌾', desc: '500g - Stone-milled, unpolished' },
  { id: 8, name: 'Organic Barnyard Millet', category: 'Organic Grains', price: 160, emoji: '🌿', desc: '500g - Rich in iron and fibre' },
  { id: 9, name: 'Organic Proso Millet', category: 'Organic Grains', price: 140, emoji: '🫘', desc: '500g - High protein grain' },
];

const millets = [
  { name: 'Foxtail Millet', telugu: 'కొర్రలు', benefit: 'Controls blood sugar', emoji: '🌾' },
  { name: 'Finger Millet', telugu: 'రాగులు', benefit: 'Calcium powerhouse', emoji: '🟤' },
  { name: 'Pearl Millet', telugu: 'సజ్జలు', benefit: 'Boosts immunity', emoji: '💛' },
  { name: 'Sorghum', telugu: 'జొన్నలు', benefit: 'Heart healthy grain', emoji: '🌿' },
  { name: 'Kodo Millet', telugu: 'అరికెలు', benefit: 'Aids digestion', emoji: '🫙' },
  { name: 'Little Millet', telugu: 'సామలు', benefit: 'Weight management', emoji: '🌱' },
  { name: 'Barnyard Millet', telugu: 'ఊదలు', benefit: 'Rich in iron', emoji: '🍃' },
  { name: 'Browntop Millet', telugu: 'అండుకొర్రలు', benefit: 'Detox & cleanse', emoji: '🟫' },
  { name: 'Proso Millet', telugu: 'వరిగలు', benefit: 'High protein', emoji: '🫘' },
];

const grainBgs = [
  'linear-gradient(145deg,#7a4e28,#4a2e10)',
  'linear-gradient(145deg,#6b5a30,#3e3010)',
  'linear-gradient(145deg,#8a6030,#5a3a10)',
  'linear-gradient(145deg,#5a3e20,#2e1a08)',
  'linear-gradient(145deg,#9a7040,#6a4820)',
  'linear-gradient(145deg,#7a5a28,#4a3010)',
  'linear-gradient(145deg,#6a4a20,#3a2808)',
  'linear-gradient(145deg,#8a6838,#5a4018)',
  'linear-gradient(145deg,#7a5030,#4a2e10)',
];

const arrowBtn = {
  position: 'absolute', top: '50%', transform: 'translateY(-50%)',
  zIndex: 10, background: 'rgba(200,150,10,0.92)', border: 'none',
  borderRadius: '50%', width: '48px', height: '48px', fontSize: '22px',
  color: '#1a0f00', cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
  fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center',
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('All');
  const [contactOpen, setContactOpen] = useState(true);
  const { addToCart, cart } = useCart();
  const milletsRef = useRef(null);
  const categories = ['All', 'Snacks', 'Ready Mixes', 'Organic Grains'];
  const filtered = activeTab === 'All' ? allProducts : allProducts.filter(p => p.category === activeTab);
  const inCart = (id) => cart.some(i => i.id === id);

  const scrollMillets = (dir) => {
    if (milletsRef.current) milletsRef.current.scrollBy({ left: dir * 440, behavior: 'smooth' });
  };

  return (
    <div style={{ fontFamily: "'Georgia','Times New Roman',serif", background: '#faf6f0' }}>

      {/* ── HERO ── */}
      <section style={{
        position: 'relative', minHeight: '100vh', overflow: 'hidden',
        display: 'flex', alignItems: 'center',
        backgroundImage: 'url(/logo.png)',
        backgroundSize: 'cover', backgroundPosition: 'right center',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right,rgba(5,2,0,0.92) 0%,rgba(5,2,0,0.75) 40%,rgba(5,2,0,0.15) 70%,transparent 100%)', zIndex: 0 }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '80px 64px', maxWidth: '640px' }}>
          <div style={{ color: 'rgba(232,200,120,0.9)', fontSize: '28px', fontWeight: '400', marginBottom: '16px', letterSpacing: '1px', fontFamily: "'Noto Sans Telugu',sans-serif" }}>చిరుధాన్యాల రుచులు</div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(44px,6vw,76px)', fontWeight: '800', lineHeight: '1.05', margin: '0 0 8px', letterSpacing: '-1px' }}>The taste of</h1>
          <h1 style={{ color: '#c8960a', fontSize: 'clamp(44px,6vw,76px)', fontWeight: '800', lineHeight: '1.05', margin: '0 0 8px', letterSpacing: '-1px', fontStyle: 'italic' }}>ancient grains,</h1>
          <h1 style={{ color: '#fff', fontSize: 'clamp(44px,6vw,76px)', fontWeight: '800', lineHeight: '1.05', margin: '0 0 32px', letterSpacing: '-1px' }}>
            crafted for <span style={{ color: '#c8960a', fontStyle: 'italic' }}>today.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '17px', lineHeight: '1.7', maxWidth: '460px', marginBottom: '48px', fontFamily: "'Segoe UI',sans-serif" }}>
            Slow-roasted, jaggery-sweetened, never refined. A small-batch millet kitchen reviving the wisdom of nine sacred grains — one cookie, laddu and morning mix at a time.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="#products" style={{ background: '#c8960a', color: '#1a0f00', padding: '14px 32px', borderRadius: '50px', fontWeight: '700', fontSize: '15px', textDecoration: 'none', fontFamily: "'Segoe UI',sans-serif", boxShadow: '0 4px 20px rgba(200,150,10,0.4)' }}>Explore the menu →</a>
            <a href="#story" style={{ background: 'transparent', color: '#fff', padding: '14px 32px', borderRadius: '50px', fontWeight: '600', fontSize: '15px', textDecoration: 'none', border: '2px solid rgba(255,255,255,0.5)', fontFamily: "'Segoe UI',sans-serif" }}>Our story</a>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section id="story" style={{ position: 'relative', padding: '100px 64px', backgroundImage: 'url(/story-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center top', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,10,2,0.72)', zIndex: 0 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: "'Segoe UI',sans-serif", marginBottom: '16px' }}>Our Story</div>
            <h2 style={{ color: '#fff', fontSize: 'clamp(32px,4vw,48px)', fontWeight: '800', lineHeight: '1.15', marginBottom: '24px' }}>
              A small-batch kitchen<br />rooted in <span style={{ color: '#c8960a', fontStyle: 'italic' }}>Andhra tradition</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', lineHeight: '1.8', marginBottom: '20px', fontFamily: "'Segoe UI',sans-serif" }}>
              Born in a traditional Andhra kitchen, every product we make carries the memory of grandmothers who knew that real nourishment comes from the earth — unprocessed, unhurried, and honest.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', lineHeight: '1.8', fontFamily: "'Segoe UI',sans-serif" }}>
              We source directly from local farmers, stone-mill our grains, and sweeten only with jaggery. No shortcuts. No preservatives. Just nine sacred millets, crafted with love.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[
              { icon: '🏡', title: 'Home Kitchen Roots', text: 'Small batches, authentic taste' },
              { icon: '🌿', title: '100% Natural', text: 'Zero preservatives, zero compromise' },
              { icon: '👩🌾', title: 'Farmer Direct', text: 'Supporting Andhra agriculture' },
              { icon: '🪨', title: 'Stone Milled', text: 'Cold-pressed, nutrients intact' },
            ].map(c => (
              <div key={c.title} style={{ background: 'rgba(10,5,0,0.75)', backdropFilter: 'blur(6px)', borderRadius: '16px', padding: '28px 24px', boxShadow: '0 2px 16px rgba(0,0,0,0.3)', borderBottom: '3px solid #c8960a' }}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>{c.icon}</div>
                <div style={{ color: '#fff', fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>{c.title}</div>
                <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', fontFamily: "'Segoe UI',sans-serif" }}>{c.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" style={{ position: 'relative', padding: '100px 64px', backgroundImage: 'url(/products-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,3,0,0.68)', zIndex: 0 }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: "'Segoe UI',sans-serif", marginBottom: '12px' }}>Our Products</div>
          <h2 style={{ color: '#fff', fontSize: 'clamp(32px,4vw,48px)', fontWeight: '800', marginBottom: '40px', lineHeight: '1.15' }}>Millet goodness<br />in every pack</h2>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveTab(cat)} style={{ padding: '9px 22px', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '14px', fontFamily: "'Segoe UI',sans-serif", background: activeTab === cat ? '#1a2e1a' : '#fff', color: activeTab === cat ? '#c8960a' : '#5a4030', boxShadow: '0 1px 6px rgba(0,0,0,0.08)' }}>{cat}</button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: '24px' }}>
            {filtered.map(p => (
              <div key={p.id} style={{ background: '#fff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(90,60,20,0.1)' }}>
                <div style={{ background: 'linear-gradient(135deg,#e8d8b8,#d4c090)', height: '170px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '72px' }}>{p.emoji}</div>
                <div style={{ padding: '22px' }}>
                  <div style={{ color: '#1a0f00', fontWeight: '700', fontSize: '17px', marginBottom: '6px' }}>{p.name}</div>
                  <div style={{ color: '#8a6030', fontSize: '13px', marginBottom: '18px', lineHeight: '1.5', fontFamily: "'Segoe UI',sans-serif" }}>{p.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#3a6e20', fontWeight: '800', fontSize: '22px' }}>₹{p.price}</span>
                    <button onClick={() => addToCart(p)} style={{ background: inCart(p.id) ? '#3a6e20' : '#1a2e1a', color: inCart(p.id) ? '#fff' : '#c8960a', border: 'none', padding: '9px 18px', borderRadius: '10px', cursor: 'pointer', fontWeight: '700', fontSize: '13px', fontFamily: "'Segoe UI',sans-serif" }}>
                      {inCart(p.id) ? '✓ Added' : '+ Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MILLETS INFO ── */}
      <section id="millets" style={{ background: '#0f0a05' }}>
        {/* Photo banner */}
        <div style={{ position: 'relative', width: '100%', height: '340px', overflow: 'hidden' }}>
          <img src="/millets-bowl.png" alt="Millet bowls" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 45%', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right,rgba(5,2,0,0.78) 0%,rgba(5,2,0,0.4) 60%,transparent 100%)', display: 'flex', alignItems: 'center', padding: '0 64px' }}>
            <div>
              <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: "'Segoe UI',sans-serif", marginBottom: '12px' }}>Why Millets?</div>
              <h2 style={{ color: '#fff', fontSize: 'clamp(28px,4vw,48px)', fontWeight: '800', lineHeight: '1.15', margin: '0 0 12px' }}>
                Nine sacred grains,<br /><span style={{ color: '#c8960a', fontStyle: 'italic' }}>infinite benefits</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', maxWidth: '420px', lineHeight: '1.7', margin: 0, fontFamily: "'Segoe UI',sans-serif" }}>
                Known as "Chirudhanyalu" in Telugu - ancient superfoods nourishing Andhra families for generations.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll strip with arrows */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => scrollMillets(-1)} style={{ ...arrowBtn, left: '12px' }}>←</button>
          <button onClick={() => scrollMillets(1)} style={{ ...arrowBtn, right: '12px' }}>→</button>
          <div ref={milletsRef} id="millets-scroll" style={{ overflowX: 'auto', overflowY: 'hidden', scrollbarWidth: 'thin', scrollbarColor: '#c8960a #1a0a00', scrollBehavior: 'smooth' }}>
            <div style={{ display: 'flex', width: 'max-content' }}>
              {millets.map((m, i) => (
                <div key={m.name} style={{ flexShrink: 0, width: '220px', overflow: 'hidden' }}>
                  <div style={{ height: '260px', background: grainBgs[i], position: 'relative', overflow: 'hidden' }}>
                    {Array.from({ length: 120 }).map((_, j) => (
                      <div key={j} style={{ position: 'absolute', width: `${2 + (j % 4)}px`, height: `${2 + (j % 4)}px`, borderRadius: '50%', background: ['#e8c878','#c8a050','#d4b060','#a07838','#f0d890','#b89040','#dcc068','#906828'][j % 8], top: `${(j * 13) % 95}%`, left: `${(j * 17) % 95}%`, opacity: 0.6 + (j % 3) * 0.12 }} />
                    ))}
                    <div style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '200px', borderRadius: '50%', border: '10px solid rgba(120,70,20,0.55)', pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))', zIndex: 2 }}>{m.emoji}</div>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '80px', background: 'linear-gradient(to top,rgba(15,8,2,0.7),transparent)', zIndex: 3 }} />
                  </div>
                  <div style={{ background: '#1a0f00', padding: '14px 16px 18px', textAlign: 'center' }}>
                    <div style={{ color: '#fff', fontWeight: '700', fontSize: '14px', marginBottom: '3px', fontFamily: "'Segoe UI',sans-serif" }}>{m.name}</div>
                    <div style={{ color: '#c8960a', fontSize: '16px', fontWeight: '600', marginBottom: '8px', fontFamily: "'Noto Sans Telugu',sans-serif" }}>{m.telugu}</div>
                    <span style={{ color: '#c8b898', fontSize: '11px', background: 'rgba(200,150,10,0.12)', border: '1px solid rgba(200,150,10,0.3)', padding: '3px 10px', borderRadius: '12px', display: 'inline-block', fontFamily: "'Segoe UI',sans-serif" }}>{m.benefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROMISE ── */}
      <section id="promise" style={{ background: 'linear-gradient(135deg,#1a2e1a 0%,#2d1a0e 100%)', padding: '100px 64px', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: "'Segoe UI',sans-serif", marginBottom: '16px' }}>Our Promise</div>
          <h2 style={{ color: '#fff', fontSize: 'clamp(32px,4vw,52px)', fontWeight: '800', lineHeight: '1.15', marginBottom: '24px' }}>
            Real food.<br /><span style={{ color: '#c8960a', fontStyle: 'italic' }}>Real ingredients.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '17px', lineHeight: '1.8', marginBottom: '48px', fontFamily: "'Segoe UI',sans-serif" }}>
            Every product leaves our kitchen with a simple guarantee — if your grandmother wouldn't recognise the ingredients, we don't use them.
          </p>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {['No Maida','No Refined Sugar','No Preservatives','No Artificial Colour'].map(tag => (
              <span key={tag} style={{ background: 'rgba(200,150,10,0.15)', border: '1px solid rgba(200,150,10,0.4)', color: '#c8960a', padding: '8px 20px', borderRadius: '50px', fontSize: '14px', fontWeight: '600', fontFamily: "'Segoe UI',sans-serif" }}>✓ {tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#0f0a05', color: '#6a5040', textAlign: 'center', padding: '48px 20px', fontFamily: "'Segoe UI',sans-serif" }}>
        <img src="/logo.png" alt="logo" style={{ width: '100px', height: '100px', objectFit: 'contain', marginBottom: '12px' }} />
        <div style={{ color: '#c8960a', fontSize: '22px', fontWeight: '800', marginBottom: '6px', fontFamily: 'Georgia,serif' }}>{SITE.name}</div>
        <div style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '24px' }}>{SITE.tagline}</div>
        <hr style={{ borderColor: '#2a1a0a', margin: '0 auto 24px', maxWidth: '200px' }} />
        <div style={{ fontSize: '13px', marginBottom: '8px' }}>Established {FOOTER.established} · {CONTACT.address}</div>
        <div style={{ fontSize: '13px', marginBottom: '4px' }}>📱 {CONTACT.phone} · ✉️ {CONTACT.email}</div>
        <div style={{ fontSize: '13px', marginBottom: '20px' }}>💳 {FOOTER.payment} · 🕐 {CONTACT.hours}</div>
        <div style={{ fontSize: '12px', color: '#3a2a1a' }}>© {FOOTER.established} {SITE.name}. All rights reserved.</div>
      </footer>

      {/* ── FLOATING CONTACT ── */}
      {contactOpen ? (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: '#1a2e1a', color: '#faf6f0', borderRadius: '16px', padding: '20px 24px', boxShadow: '0 8px 32px rgba(0,0,0,0.35)', zIndex: 99, minWidth: '240px', border: '1px solid #2a4a2a', fontFamily: "'Segoe UI',sans-serif" }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ color: '#c8960a', fontWeight: '700', fontSize: '14px', letterSpacing: '1px' }}>📞 Contact Us</div>
            <button onClick={() => setContactOpen(false)} style={{ background: 'none', border: 'none', color: '#6a8060', cursor: 'pointer', fontSize: '16px' }}>✕</button>
          </div>
          {[['📍', CONTACT.address], ['📱', CONTACT.phone], ['✉️', CONTACT.email], ['🕐', CONTACT.hours]].map(([icon, text]) => (
            <div key={text} style={{ display: 'flex', gap: '8px', marginBottom: '8px', fontSize: '13px', color: '#c8b898' }}>
              <span>{icon}</span><span>{text}</span>
            </div>
          ))}
        </div>
      ) : (
        <button onClick={() => setContactOpen(true)} style={{ position: 'fixed', bottom: '24px', right: '24px', background: '#1a2e1a', color: '#c8960a', border: '2px solid #2a4a2a', borderRadius: '50%', width: '52px', height: '52px', fontSize: '22px', cursor: 'pointer', zIndex: 99, boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>📞</button>
      )}
    </div>
  );
}
