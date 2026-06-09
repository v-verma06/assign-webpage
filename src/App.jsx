import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

// --- SUBTLE CREATIVE ANIMATIONS (INJECTED CSS) ---
const InjectAnimations = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

    :root {
      --font-sans: 'Plus Jakarta Sans', sans-serif;
      --bg-white: #ffffff;
      --bg-mint: #dbebe1;
      --text-dark: #111111;
      --text-muted: #555555;
      --hl-yellow: #fcd34d;
      --hl-pink: #fbcfe8;
      --hl-green: #d1fae5;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--font-sans);
      background-color: var(--bg-white);
      color: var(--text-dark);
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    /* Scroll Animation Target Classes */
    .fade-in-section {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .fade-in-section.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Floating Keyframes for Scatter Avatars */
    @keyframes float1 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-8px) rotate(2deg); } }
    @keyframes float2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-12px) rotate(-3deg); } }
    @keyframes float3 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }

    .f-1 { animation: float1 5s ease-in-out infinite; }
    .f-2 { animation: float2 6s ease-in-out infinite 0.5s; }
    .f-3 { animation: float3 4s ease-in-out infinite 1s; }
  `}</style>
);

// --- SCROLL MONITOR HOOK FOR ANIMATIONS ---
function useScrollInit() {
  useEffect(() => {
    const observers = [];
    const targets = document.querySelectorAll('.fade-in-section');
    
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    targets.forEach(t => {
      obs.observe(t);
      observers.push(t);
    });

    return () => observers.forEach(t => obs.unobserve(t));
  }, []);
}

// --- PRESENTATIONAL REUSABLE COMPONENTS ---

// 1. Dual Feature Block (Tomorrow / Progress layouts)
function FeatureBlock({ title, text, image, isReversed, highlightWord, highlightType }) {
  const [hovered, setHovered] = useState(false);

  const formatTitle = () => {
    if (!highlightWord) return title;
    const parts = title.split(highlightWord);
    const highlightStyles = {
      yellow: { borderBottom: '3px dashed var(--hl-yellow)', paddingBottom: '2px', display: 'inline-block' },
      green: { backgroundColor: 'var(--hl-green)', borderRadius: '24px', padding: '2px 14px', display: 'inline-block' },
      darkUnderline: { borderBottom: '3px solid var(--text-dark)', paddingBottom: '2px', display: 'inline-block' }
    };

    return (
      <>
        {parts[0]}
        <span style={highlightStyles[highlightType]}>{highlightWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className="fade-in-section" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '4rem',
      marginBottom: '8rem',
      flexDirection: isReversed ? 'row-reverse' : 'row',
      flexWrap: 'wrap'
    }}>
      <div style={{ flex: '1', minWidth: '320px', maxWidth: '500px' }}>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.5rem', letterSpacing: '-1px' }}>
          {formatTitle()}
        </h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '2rem', fontSize: '1rem' }}>{text}</p>
        <a href="#explore" style={{ 
          fontSize: '0.95rem', 
          fontWeight: 700, 
          borderBottom: '1px solid var(--text-dark)', 
          paddingBottom: '4px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          Read more <span style={{ fontSize: '0.8rem' }}>──→</span>
        </a>
      </div>

      <div style={{ flex: '1', display: 'flex', justifyContent: 'center', minWidth: '320px', position: 'relative' }}>
        {/* Abstract Corner Visual Accents from Figma */}
        <div style={{
          position: 'absolute',
          width: '0',
          height: '0',
          borderLeft: '25px solid transparent',
          borderRight: '25px solid transparent',
          borderBottom: '45px solid #f87171',
          top: isReversed ? 'auto' : '-20px',
          bottom: isReversed ? '-20px' : 'auto',
          left: isReversed ? '40px' : 'auto',
          right: isReversed ? 'auto' : '40px',
          transform: 'rotate(15deg)'
        }} />
        
        <div 
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            overflow: 'hidden',
            transform: hovered ? 'scale(1.03)' : 'scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.08)'
          }}
        >
          <img src={image} alt="Layout illustration" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </div>
  );
}

// 2. Capabilities Table Component Rows
function OfferingRow({ category, label }) {
  const [active, setActive] = useState(false);

  return (
    <div 
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '2.5rem 0',
        borderBottom: '1px solid #e5e7eb',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: active ? 'translateX(10px)' : 'none'
      }}
    >
      <div style={{ width: '220px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>{category}</div>
      <div style={{ flex: 1, fontSize: '1.8rem', fontWeight: 500, letterSpacing: '-0.5px', color: active ? '#059669' : 'var(--text-dark)' }}>
        {label}
      </div>
      <div style={{
        transform: active ? 'rotate(-45deg)' : 'none',
        transition: 'transform 0.3s ease',
        color: active ? '#059669' : 'var(--text-dark)'
      }}>
        <ArrowRight size={28} strokeWidth={1.2} />
      </div>
    </div>
  );
}

// --- MAIN MASTER APP ENTRY CONTAINER ---
export default function App() {
  useScrollInit();
  const [mobileMenu, setMobileMenu] = useState(false);

  // Hardcoded High-Quality Unsplash placeholders mapping to matching aesthetics of profiles in your Figma screenshots
  const profiles = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80", // Woman hiker
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80", // Man striped shirt
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80", // Smiling man close-up
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80", // Glasses professional
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80", // Suit portrait
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80"  // Beanie designer
  ];

  return (
    <>
      <InjectAnimations />

      {/* FIXED APPLICATION NAVBAR */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, width: '100%',
        backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)',
        zIndex: 2000, borderBottom: '1px solid rgba(0,0,0,0.04)'
      }}>
        <div style={{
          maxWidth: 'var(--max-width)', margin: '0 auto', padding: '1.25rem 2rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div style={{ fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.5px' }}>Elementum</div>
          
          {/* Desktop Nav Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }} className="desktop-nav">
            <a href="#home" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Home</a>
            <a href="#studio" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Studio</a>
            <a href="#stories" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Stories</a>
            <a href="#contact" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Contact</a>
            <button style={{
              backgroundColor: 'var(--text-dark)', color: 'white', border: 'none',
              padding: '0.6rem 1.5rem', borderRadius: '24px', fontWeight: 600, cursor: 'pointer'
            }}>Brief</button>
          </div>

          {/* Toggle Action for Mobile Viewports */}
          <button onClick={() => setMobileMenu(!mobileMenu)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }} className="burger-btn">
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* HERO HERO CONTAINER ACCENTS */}
      <section style={{ paddingTop: '10rem', width: '100%', position: 'relative' }}>
        
        {/* Dynamic Abstract Vectors matching Figma Frame Elements */}
        <div style={{ position: 'absolute', left: '4%', top: '15rem', zIndex: 1 }} className="f-1">
          <svg width="60" height="120" viewBox="0 0 60 120" fill="none">
            <path d="M10 10C30 40 50 20 30 70C10 120 40 100 50 110" stroke="#f87171" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{
          position: 'absolute', right: '8%', top: '22rem', width: '45px', height: '90px',
          backgroundColor: '#9333ea', borderRadius: '0 90px 90px 0', transform: 'rotate(-25deg)'
        }} />

        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative', padding: '2rem', zIndex: 5 }}>
          <h1 style={{ fontSize: '4.2rem', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-2.5px', marginBottom: '2.5rem' }}>
            The <span style={{ borderBottom: '4px solid var(--hl-yellow)', paddingBottom: '2px' }}>thinkers</span> and doers were <span style={{ backgroundColor: 'var(--hl-pink)', borderRadius: '40px', padding: '0 18px', display: 'inline-block' }}>changing</span> the <span style={{ backgroundColor: 'var(--hl-green)', borderRadius: '12px', padding: '0 12px', display: 'inline-block' }}>status</span> Quo with
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '620px', margin: '0 auto 6rem auto' }}>
            We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
          </p>

          {/* EXACT SCATTERED AVATAR ENGINE FROM YOUR FIGMA SCREENSHOT */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem', marginTop: '3rem' }}>
            {profiles.map((url, i) => (
              <div key={i} className={`f-${(i % 3) + 1}`} style={{
                width: i === 0 || i === 3 ? '110px' : '90px',
                height: i === 0 || i === 3 ? '110px' : '90px',
                borderRadius: '50%', overflow: 'hidden',
                border: '3px solid white', boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
              }}>
                <img src={url} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DUAL CARD SPLIT ALTERNATING FEATURES */}
      <section style={{ maxWidth: 'var(--max-width)', margin: '8rem auto 0 auto', padding: '0 2rem' }}>
        <FeatureBlock 
          title="Tomorrow should be better than today"
          text="We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe."
          image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80"
          isReversed={false}
          highlightWord="today"
          highlightType="green"
        />
        <FeatureBlock 
          title="See how we can help you progress"
          text="We add a layer of fearless insights and action that allows changemakers to accelerate their progress in areas such as brand, design, digital communications and social research."
          image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
          isReversed={true}
          highlightWord="See"
          highlightType="green"
        />
      </section>

      {/* SERVICES ARCHITECTURE SECTION */}
      <section style={{ maxWidth: 'var(--max-width)', margin: '10rem auto', padding: '0 2rem' }} className="fade-in-section">
        <h2 style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '4rem', letterSpacing: '-1.5px' }}>
          What we <span style={{ backgroundColor: 'var(--hl-green)', borderRadius: '40px', padding: '0 20px' }}>can offer</span> you!
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <OfferingRow category="Office of multiple interest content" label="Collaborative & partnership" />
          <OfferingRow category="The hanger US Air force digital experimental" label="We talk about our weight" />
          <OfferingRow category="Delta faucet content, social, digital" label="Piloting digital confidence" />
        </div>
      </section>

      {/* CUSTOMER INSIGHT TESTIMONIAL DISPLAY CONTAINER */}
      <section style={{ maxWidth: 'var(--max-width)', margin: '12rem auto', padding: '0 2rem' }} className="fade-in-section">
        <div style={{ textAllign: 'center', marginBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 700, letterSpacing: '-1px' }}>
            What <span style={{ backgroundColor: 'var(--hl-green)', borderRadius: '24px', padding: '0 12px' }}>our customer</span> says <span style={{ borderBottom: '3px solid var(--hl-yellow)' }}>About Us</span>
          </h2>
        </div>
        
        <div style={{
          backgroundColor: '#f4fbf7', padding: '4.5rem', borderRadius: '32px',
          maxWidth: '850px', margin: '0 auto', position: 'relative',
          border: '1px solid rgba(0,0,0,0.03)'
        }}>
          <span style={{ position: 'absolute', top: '1.5rem', left: '2rem', fontSize: '6rem', color: '#cbd5e1', fontFamily: 'serif', lineHeight: 1 }}>“</span>
          <p style={{ fontSize: '1.25rem', lineHeight: 1.7, color: 'var(--text-dark)', position: 'relative', zIndex: 2, textAlign: 'center' }}>
            Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
          </p>
          <span style={{ position: 'absolute', bottom: '-2rem', right: '2rem', fontSize: '6rem', color: '#cbd5e1', fontFamily: 'serif', lineHeight: 1 }}>”</span>
        </div>
      </section>

      {/* PRESET INTEGRATED PREMIUM MINT NEWSLETTER FOOTER */}
      <footer style={{ backgroundColor: 'var(--bg-mint)', borderRadius: '48px 48px 0 0', padding: '6rem 4rem 3rem 4rem', position: 'relative' }}>
        
        {/* Curved Accents on Header Footer boundary */}
        <div style={{ position: 'absolute', top: '-25px', left: '45%', transform: 'rotate(180deg)' }}>
          <svg width="40" height="80" viewBox="0 0 60 120" fill="none">
            <path d="M10 10C30 40 50 20 30 70" stroke="#f87171" strokeWidth="2"/>
          </svg>
        </div>

        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 6rem auto' }}>
          <h2 style={{ fontSize: '3.6rem', fontWeight: 700, marginBottom: '1rem', letterSpacing: '-2px' }}>Subscribe to our newsletter</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '2.5rem' }}>To make your stay special and even more memorable</p>
          
          <button style={{
            backgroundColor: 'var(--text-dark)', color: 'white', border: 'none',
            padding: '1.1rem 3rem', borderRadius: '30px', fontWeight: 700, fontSize: '1rem',
            cursor: 'pointer', boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
          }}>
            Subscribe Now
          </button>
        </div>

        {/* METICULOUS FOOTER LINKS COLUMN SCHEMA */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '3rem', borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '4rem', maxWidth: 'var(--max-width)', margin: '0 auto'
        }}>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem' }}>Company</h4>
            {['Home', 'Studio', 'Service', 'Blog'].map(link => <p key={link} style={{ color: 'var(--text-muted)', marginBottom: '0.8rem', fontSize: '0.95rem' }}>{link}</p>)}
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem' }}>Terms & Policies</h4>
            {['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'].map(link => <p key={link} style={{ color: 'var(--text-muted)', marginBottom: '0.8rem', fontSize: '0.95rem' }}>{link}</p>)}
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem' }}>Follow Us</h4>
            {['Instagram', 'LinkedIn', 'Youtube', 'Twitter'].map(link => <p key={link} style={{ color: 'var(--text-muted)', marginBottom: '0.8rem', fontSize: '0.95rem' }}>{link}</p>)}
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem' }}>Terms & Policies</h4>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.8rem', fontSize: '0.95rem', lineHeight: 1.4 }}>1498w Fluton ste, STE<br/>2D Chicgo, IL 63867.</p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.8rem', fontSize: '0.95rem' }}>(123) 456789000</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>info@elementum.com</p>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          ©2023 Elementum. All rights reserved
        </div>
      </footer>

      {/* CSS Viewport Injections for full responsiveness adjustments */}
      <style>{`
        @media (max-width: 820px) {
          h1 { font-size: 2.8rem !important; }
          footer { padding: 4rem 1.5rem 2rem 1.5rem !important; }
          .desktop-nav { display: none !important; }
          .burger-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}