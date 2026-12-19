import React, { useState } from 'react';
import RigAnatomyBackground from './components/RigAnatomyBackground';
import RigAnatomy3D from './components/RigAnatomy3D';
import { RIG_PARTS } from './data/rigParts';
import {
  MapPin,
  Droplets,
  Tractor,
  Compass,
  MessageCircle,
  Instagram,
  ChevronRight,
  Cpu,
  ShieldCheck,
  Send,
  CheckCircle2,
} from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/916369126241';
const INSTAGRAM_URL = 'https://www.instagram.com/sn_borewells?hvrq=Z2VwbW03eGZnNGk3';

const GALLERY_ITEMS = [
  {
    src: '/assets/borewell-01.jpg',
    title: 'High-Pressure DTH Rig Deployment',
    tag: 'COIMBATORE • FARM',
  },
  {
    src: '/assets/borewell-02.jpg',
    title: 'Deep Aquifer Percussion Drilling',
    tag: '1,200+ FT • HARD ROCK',
  },
  {
    src: '/assets/borewell-03.png',
    title: 'Precision Casing & Well Completion',
    tag: 'RESIDENTIAL & AGRI',
  },
];

export default function App() {
  const [selectedPartId, setSelectedPartId] = useState('mast');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const selectedPart = RIG_PARTS.find((p) => p.id === selectedPartId) || RIG_PARTS[0];

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* 300-Frame Continuous Scroll Background */}
      <RigAnatomyBackground />

      {/* Foreground Content (Left & Right Spaces, Open Center) */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Top Navigation */}
        <header
          className="glass-panel"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            borderLeft: 'none',
            borderRight: 'none',
            borderTop: 'none',
          }}
        >
          <div
            style={{
              maxWidth: 1440,
              margin: '0 auto',
              padding: '10px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <a
              href="#top"
              style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#0f172a' }}
            >
              <img
                src="/assets/logo.jpg"
                alt="SN Borewells Logo"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #d97706',
                }}
              />
              <div>
                <div className="font-display" style={{ fontSize: 17, fontWeight: 700, letterSpacing: '0.06em', color: '#b45309' }}>
                  SN BOREWELLS
                </div>
                <div className="font-mono" style={{ fontSize: 11, color: '#64748b' }}>
                  COIMBATORE • SINCE 1986
                </div>
              </div>
            </a>

            <nav className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
              <a href="#anatomy" style={{ color: '#334155', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
                Rig Anatomy
              </a>
              <a href="#operations" style={{ color: '#334155', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
                Operations
              </a>
              <a href="#services" style={{ color: '#334155', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
                Services
              </a>
              <a href="#contact" style={{ color: '#334155', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
                Contact
              </a>
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: 'rgba(22, 163, 74, 0.12)',
                  border: '1px solid rgba(22, 163, 74, 0.35)',
                  color: '#15803d',
                  textDecoration: 'none',
                }}
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Follow on Instagram"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: 'rgba(219, 39, 119, 0.10)',
                  border: '1px solid rgba(219, 39, 119, 0.32)',
                  color: '#be185d',
                  textDecoration: 'none',
                }}
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section: Left & Right Cards, Open Center */}
        <section
          id="top"
          className="split-row"
        >
          {/* Left Hero Card */}
          <div
            className="glass-panel side-card"
            style={{
              borderRadius: 22,
              padding: 26,
            }}
          >
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 12px',
                borderRadius: 999,
                background: 'rgba(2, 132, 199, 0.12)',
                border: '1px solid rgba(2, 132, 199, 0.35)',
                color: '#0369a1',
                fontSize: 11,
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              <Cpu size={14} />
              HARD-ROCK BOREWELL ENGINEERING
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                lineHeight: 1.15,
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: 14,
              }}
            >
              Deep Aquifer Drilling,{' '}
              <span style={{ color: '#b45309' }}>Engineered for Generations.</span>
            </h1>

            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#334155', marginBottom: 22 }}>
              Serving Coimbatore and Tamil Nadu since 1986 with high-pressure DTH rigs, geological
              survey precision, and end-to-end casing &amp; submersible completion.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="#anatomy"
                className="glow-gold"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 20px',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #b45309, #d97706)',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: 13.5,
                }}
              >
                Explore Rig Anatomy
                <ChevronRight size={16} />
              </a>

              <a
                href="#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 18px',
                  borderRadius: 12,
                  background: 'rgba(255, 255, 255, 0.92)',
                  border: '1px solid rgba(15, 23, 42, 0.15)',
                  color: '#0f172a',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: 13.5,
                }}
              >
                <MapPin size={15} color="#b45309" />
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Quick Stats Card */}
          <div
            className="glass-panel side-card"
            style={{
              maxWidth: 340,
              borderRadius: 20,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div className="font-mono" style={{ fontSize: 11, color: '#0284c7', fontWeight: 700 }}>
              SCROLL TO ANIMATE RIG
            </div>
            <div style={{ fontSize: 14, color: '#334155', lineHeight: 1.55 }}>
              Scroll down to smoothly scrub through our 300-frame borewell drilling sequence in the
              center background.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(255,255,255,0.75)' }}>
                <div className="font-mono" style={{ fontSize: 16, fontWeight: 700, color: '#b45309' }}>1,500+ ft</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>Max Depth</div>
              </div>
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(255,255,255,0.75)' }}>
                <div className="font-mono" style={{ fontSize: 16, fontWeight: 700, color: '#b45309' }}>1,100 CFM</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>DTH Air</div>
              </div>
            </div>
          </div>
        </section>

        {/* Rig Anatomy Section: Left (3D Skeleton) & Right (System Selector) */}
        <section
          id="anatomy"
          className="split-row"
        >
          {/* Left: 3D Borewell Machine Skeleton */}
          <div
            className="glass-panel side-card"
            style={{
              borderRadius: 20,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: 11, color: '#b45309', fontWeight: 600 }}>
                3D RIG ANATOMY
              </div>
              <h2 className="font-display" style={{ fontSize: 22, color: '#0f172a', marginTop: 4 }}>
                {selectedPart.name}
              </h2>
            </div>

            <div
              style={{
                position: 'relative',
                borderRadius: 14,
                overflow: 'hidden',
                minHeight: 300,
                background: '#0b1120',
              }}
            >
              <RigAnatomy3D
                selectedPartId={selectedPartId}
                onSelectPart={setSelectedPartId}
              />
            </div>

            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#475569' }}>
              {selectedPart.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {selectedPart.specs.map((spec) => (
                <div
                  key={spec.label}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: 'rgba(255, 255, 255, 0.85)',
                    border: '1px solid rgba(15, 23, 42, 0.08)',
                  }}
                >
                  <div style={{ fontSize: 10, color: '#64748b' }}>{spec.label}</div>
                  <div className="font-mono" style={{ fontSize: 12, fontWeight: 600, color: '#b45309' }}>
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 8-System Selector */}
          <div
            className="glass-panel"
            style={{
              maxWidth: 380,
              width: '100%',
              borderRadius: 20,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div className="font-mono" style={{ fontSize: 11, color: '#b45309', fontWeight: 700, marginBottom: 4 }}>
              SELECT MACHINE SYSTEM
            </div>
            {RIG_PARTS.map((part) => {
              const isSelected = part.id === selectedPart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: isSelected
                      ? '1px solid rgba(180, 83, 9, 0.45)'
                      : '1px solid rgba(15, 23, 42, 0.08)',
                    background: isSelected
                      ? 'rgba(217, 119, 6, 0.12)'
                      : 'rgba(255, 255, 255, 0.72)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: 10, color: isSelected ? '#b45309' : '#64748b', fontWeight: 600 }}>
                      {part.code}
                    </div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0f172a' }}>
                      {part.name}
                    </div>
                  </div>
                  <ChevronRight size={15} color={isSelected ? '#b45309' : '#94a3b8'} />
                </button>
              );
            })}
          </div>
        </section>

        {/* Field Operations: Alternating Left & Right */}
        <section
          id="operations"
          style={{
            maxWidth: 1440,
            margin: '0 auto',
            padding: '40px 24px 120px',
            display: 'flex',
            flexDirection: 'column',
            gap: 48,
          }}
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.src}
              className="glass-panel"
              style={{
                maxWidth: 380,
                width: '100%',
                borderRadius: 18,
                overflow: 'hidden',
                alignSelf: idx % 2 === 0 ? 'flex-start' : 'flex-end',
              }}
            >
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                <img
                  src={item.src}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: 14 }}>
                <div className="font-mono" style={{ fontSize: 11, color: '#b45309', fontWeight: 600, marginBottom: 4 }}>
                  {item.tag}
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>{item.title}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Services: Left & Right Columns */}
        <section
          id="services"
          style={{
            maxWidth: 1440,
            margin: '0 auto',
            padding: '40px 24px 120px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 32,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 380, width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                icon: <Droplets size={20} color="#b45309" />,
                title: 'Residential & Commercial Borewells',
                desc: 'Clean, high-yield 4.5" and 6.5" borewells with heavy-gauge PVC/MS casing.',
              },
              {
                icon: <Tractor size={20} color="#b45309" />,
                title: 'Agricultural & Farm Drilling',
                desc: 'Deep hard-rock aquifer drilling up to 1,500+ ft for reliable irrigation.',
              },
            ].map((srv) => (
              <div key={srv.title} className="glass-panel" style={{ borderRadius: 16, padding: 18 }}>
                <div style={{ marginBottom: 10 }}>{srv.icon}</div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>{srv.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.55, color: '#475569' }}>{srv.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: 380, width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              {
                icon: <Compass size={20} color="#b45309" />,
                title: 'Geological & Point Survey',
                desc: 'Scientific groundwater point selection before rig mobilization.',
              },
              {
                icon: <ShieldCheck size={20} color="#b45309" />,
                title: 'Flushing & Well Rehabilitation',
                desc: 'High-pressure air compressor flushing to restore existing borewell yield.',
              },
            ].map((srv) => (
              <div key={srv.title} className="glass-panel" style={{ borderRadius: 16, padding: 18 }}>
                <div style={{ marginBottom: 10 }}>{srv.icon}</div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>{srv.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.55, color: '#475569' }}>{srv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Page Section: Google Map Left, Form Right */}
        <section
          id="contact"
          className="split-row"
          style={{ alignItems: 'stretch' }}
        >
          {/* Left: Google Map */}
          <div
            className="glass-panel"
            style={{
              maxWidth: 440,
              width: '100%',
              borderRadius: 20,
              overflow: 'hidden',
              minHeight: 380,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <iframe
              title="SN Borewells Location"
              src="https://maps.google.com/maps?q=Coimbatore,Tamil%20Nadu&t=&z=12&ie=UTF8&iwloc=&output=embed"
              style={{ width: '100%', height: '100%', minHeight: 380, border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right: Contact Form */}
          <div
            className="glass-panel"
            style={{
              maxWidth: 440,
              width: '100%',
              borderRadius: 20,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div className="font-mono" style={{ fontSize: 11, color: '#b45309', fontWeight: 700, marginBottom: 6 }}>
              CONTACT &amp; INQUIRY
            </div>
            <h2 className="font-display" style={{ fontSize: 22, color: '#0f172a', marginBottom: 16 }}>
              Book a Borewell Rig
            </h2>

            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: '24px 12px' }}>
                <CheckCircle2 size={42} color="#16a34a" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
                  Inquiry Received
                </h3>
                <p style={{ fontSize: 13.5, color: '#475569', marginBottom: 18 }}>
                  Thank you for contacting SN Borewells. Our team will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 10,
                    border: '1px solid rgba(180, 83, 9, 0.35)',
                    background: 'rgba(217, 119, 6, 0.1)',
                    color: '#b45309',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: 10,
                    border: '1px solid rgba(15, 23, 42, 0.15)',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: '#0f172a',
                    fontSize: 14,
                    outline: 'none',
                  }}
                />
                <input
                  type="text"
                  required
                  placeholder="Email or Phone"
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: 10,
                    border: '1px solid rgba(15, 23, 42, 0.15)',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: '#0f172a',
                    fontSize: 14,
                    outline: 'none',
                  }}
                />
                <select
                  defaultValue="residential"
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: 10,
                    border: '1px solid rgba(15, 23, 42, 0.15)',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: '#0f172a',
                    fontSize: 14,
                    outline: 'none',
                  }}
                >
                  <option value="residential">Residential / Commercial Borewell</option>
                  <option value="agricultural">Agricultural / Farm Drilling</option>
                  <option value="survey">Geological Point Survey</option>
                  <option value="flushing">Flushing &amp; Rehabilitation</option>
                </select>
                <textarea
                  rows={3}
                  required
                  placeholder="Location, approximate depth, or site details..."
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: 10,
                    border: '1px solid rgba(15, 23, 42, 0.15)',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: '#0f172a',
                    fontSize: 14,
                    resize: 'vertical',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    marginTop: 4,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '13px 20px',
                    borderRadius: 12,
                    border: 'none',
                    background: 'linear-gradient(135deg, #b45309, #d97706)',
                    color: '#ffffff',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Send size={16} />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer
          className="glass-panel"
          style={{
            borderLeft: 'none',
            borderRight: 'none',
            borderBottom: 'none',
            padding: '20px 24px',
          }}
        >
          <div
            style={{
              maxWidth: 1440,
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              fontSize: 13,
              color: '#475569',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={15} color="#b45309" />
              <span>SN Borewells • Coimbatore, Tamil Nadu</span>
            </div>
            <div>© {new Date().getFullYear()} SN Borewells. All rights reserved.</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
