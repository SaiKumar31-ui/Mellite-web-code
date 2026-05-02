import { SITE } from '../siteConfig';

const values = [
  { icon: '🏡', title: 'Home Kitchen Roots', text: 'Every product is made in small batches with the same care as a home kitchen.' },
  { icon: '🌿', title: '100% Natural', text: 'Zero preservatives, zero artificial colours, zero compromise on quality.' },
  { icon: '👩‍🌾', title: 'Farmer Direct', text: 'We source directly from local Andhra farmers, supporting rural livelihoods.' },
  { icon: '🪨', title: 'Stone Milled', text: 'Cold-pressed stone milling keeps every nutrient intact.' },
];

export default function About() {
  return (
    <div style={{ fontFamily: "'Segoe UI',sans-serif", background: '#faf6f0', minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg,#1a2e1a 0%,#2d1a0e 100%)', padding: '80px 64px', textAlign: 'center' }}>
        <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>About Us</div>
        <h1 style={{ color: '#fff', fontSize: 'clamp(32px,5vw,56px)', fontWeight: '800', lineHeight: '1.15', margin: '0 0 20px' }}>
          The story behind<br /><span style={{ color: '#c8960a', fontStyle: 'italic' }}>{SITE.name}</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '17px', lineHeight: '1.8', maxWidth: '560px', margin: '0 auto' }}>
          Born in a traditional Andhra kitchen, rooted in the wisdom of nine sacred millets.
        </p>
      </section>

      {/* Story */}
      <section style={{ padding: '80px 64px', maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ color: '#5a3e28', fontSize: '17px', lineHeight: '1.9', marginBottom: '20px' }}>
          {SITE.name} started as a passion project — a desire to bring back the forgotten grains that nourished generations of Andhra families. What began in a small home kitchen has grown into a small-batch brand trusted by health-conscious families across the region.
        </p>
        <p style={{ color: '#5a3e28', fontSize: '17px', lineHeight: '1.9' }}>
          We believe real food needs no labels. No maida, no refined sugar, no preservatives — just honest ingredients, slow-roasted and crafted with love. Every laddu, murukku and millet mix carries the memory of grandmothers who knew that nourishment starts with the earth.
        </p>
      </section>

      {/* Values */}
      <section style={{ background: '#fff', padding: '60px 64px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ color: '#c8960a', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px', textAlign: 'center' }}>Our Values</div>
          <h2 style={{ color: '#2d1a0e', fontSize: 'clamp(24px,3vw,36px)', fontWeight: '800', textAlign: 'center', marginBottom: '48px' }}>What we stand for</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '24px' }}>
            {values.map(v => (
              <div key={v.title} style={{ background: '#fdf6ec', borderRadius: '16px', padding: '28px 24px', borderBottom: '3px solid #c8960a' }}>
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{v.icon}</div>
                <div style={{ color: '#2d1a0e', fontWeight: '700', fontSize: '15px', marginBottom: '8px' }}>{v.title}</div>
                <div style={{ color: '#7a5c3a', fontSize: '13px', lineHeight: '1.6' }}>{v.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
