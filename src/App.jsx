import React, { useState } from 'react';
import RigAnatomy3D from './components/RigAnatomy3D';
import { RIG_PARTS } from './data/rigParts';
import {
  Phone,
  MapPin,
  Droplets,
  Tractor,
  Compass,
  MessageCircle,
  Instagram,
  Volume2,
  VolumeX,
  ChevronRight,
  Cpu,
  ShieldCheck,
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
  const [isMuted, setIsMuted] = useState(true);

  const selectedPart = RIG_PARTS.find((p) => p.id === selectedPartId) || RIG_PARTS[0];

  return (
    <div className="blueprint-grid" style={{ minHeight: '100vh', position: 'relative' }}>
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
            maxWidth: 1320,
            margin: '0 auto',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <a
            href="#top"
            style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#fff' }}
          >
            <img
              src="/assets/logo.jpg"
              alt="SN Borewells Logo"
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #f5b942',
              }}
            />
            <div>
              <div className="font-display" style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.06em', color: '#f5b942' }}>
                SN BOREWELLS
              </div>
              <div className="font-mono" style={{ fontSize: 11, color: '#94a3b8' }}>
                COIMBATORE • SINCE 1986
              </div>
            </div>
          </a>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            <a href="#anatomy" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
              3D Rig Anatomy
            </a>
            <a href="#operations" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
              Field Video & Gallery
            </a>
            <a href="#services" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
              Services
            </a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 15px',
                borderRadius: 999,
                background: 'rgba(37, 211, 102, 0.16)',
                border: '1px solid rgba(37, 211, 102, 0.5)',
                color: '#4ade80',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 15px',
                borderRadius: 999,
                background: 'rgba(225, 48, 108, 0.16)',
                border: '1px solid rgba(225, 48, 108, 0.5)',
                color: '#f472b6',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <Instagram size={16} />
              Instagram
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section with Background Video */}
      <section
        id="top"
        style={{
          position: 'relative',
          minHeight: '86vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(245, 185, 66, 0.18)',
        }}
      >
        <video
          src="/assets/video.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.34,
            filter: 'contrast(1.1) saturate(1.15)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(6,8,13,0.72) 0%, rgba(6,8,13,0.55) 45%, rgba(6,8,13,0.98) 100%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 1320,
            margin: '0 auto',
            padding: '64px 24px',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 40,
            alignItems: 'center',
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(245, 185, 66, 0.12)',
                border: '1px solid rgba(245, 185, 66, 0.35)',
                color: '#f5b942',
                fontSize: 12,
                marginBottom: 20,
              }}
            >
              <MapPin size={14} />
              COIMBATORE, TAMIL NADU • WELL WATER DRILLING SERVICE
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.3rem, 4.8vw, 4.1rem)',
                lineHeight: 1.08,
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: 18,
              }}
            >
              DEEP DRILLING. <br />
              <span style={{ color: '#f5b942' }}>RELIABLE WATER</span> SOLUTIONS.
            </h1>

            <p style={{ fontSize: 17, lineHeight: 1.7, color: '#cbd5e1', maxWidth: 560, marginBottom: 28 }}>
              Trusted since 1986 for high-pressure DTH borewell drilling, scientific water divining, and
              farm &amp; residential water solutions across Coimbatore. Explore our interactive 3D skeleton rig
              anatomy below.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 28 }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="glow-gold"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 24px',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #25d366 0%, #16a34a 100%)',
                  color: '#041208',
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                <MessageCircle size={19} />
                Chat on WhatsApp for Free Quote
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 24px',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, rgba(225,48,108,0.22) 0%, rgba(131,58,180,0.22) 100%)',
                  border: '1px solid rgba(225, 48, 108, 0.55)',
                  color: '#f9a8d4',
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                <Instagram size={19} />
                @sn_borewells
              </a>

              <a
                href="#anatomy"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '14px 22px',
                  borderRadius: 12,
                  background: 'rgba(56, 189, 248, 0.12)',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  color: '#38bdf8',
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                Explore 3D Rig Anatomy
                <ChevronRight size={18} />
              </a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
              <a
                href="tel:6369126241"
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#f5b942',
                  textDecoration: 'none',
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                <Phone size={16} /> 6369126241
              </a>
              <span style={{ color: '#475569' }}>|</span>
              <a
                href="tel:8220192908"
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#f5b942',
                  textDecoration: 'none',
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                <Phone size={16} /> 8220192908
              </a>
            </div>
          </div>

          {/* Right Hero Emblem Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              className="glass-panel"
              style={{
                padding: 24,
                borderRadius: 24,
                maxWidth: 380,
                width: '100%',
                textAlign: 'center',
                position: 'relative',
              }}
            >
              <img
                src="/assets/logo.jpg"
                alt="SN Borewells Emblem"
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #f5b942',
                  marginBottom: 16,
                  boxShadow: '0 0 40px rgba(245, 185, 66, 0.25)',
                }}
              />
              <div className="font-display" style={{ fontSize: 22, fontWeight: 700, color: '#f5b942' }}>
                SN BOREWELLS
              </div>
              <div className="font-mono" style={{ fontSize: 12, color: '#94a3b8', marginTop: 4, marginBottom: 16 }}>
                EST. 1986 • COIMBATORE
              </div>
              <button
                onClick={() => setIsMuted((m) => !m)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(148, 163, 184, 0.3)',
                  color: '#e2e8f0',
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {isMuted ? 'Unmute Background Rig Video' : 'Mute Background Rig Video'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Skeleton Rig Anatomy Section */}
      <section id="anatomy" style={{ maxWidth: 1320, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ marginBottom: 32 }}>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: '#38bdf8',
              fontSize: 12,
              letterSpacing: '0.08em',
              marginBottom: 10,
            }}
          >
            <Cpu size={15} />
            INTERACTIVE 3D SKELETON ANATOMY
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.7rem)', color: '#fff' }}>
            Borewell Machine <span style={{ color: '#f5b942' }}>3D Skeleton UI</span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: 680, marginTop: 8, lineHeight: 1.6 }}>
            Inspect every subsystem of our heavy-duty DTH borewell rig. Drag to orbit in 3D, slide the
            Exploded View control, or click any glowing skeleton component to view its engineering specs.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {/* 3D Canvas */}
          <div
            className="glass-panel"
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              minHeight: 540,
              gridColumn: 'span 1',
            }}
          >
            <RigAnatomy3D selectedPartId={selectedPartId} onSelectPart={setSelectedPartId} />
          </div>

          {/* Anatomy Inspector HUD */}
          <div
            className="glass-panel"
            style={{
              borderRadius: 20,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: 11, color: '#94a3b8', marginBottom: 10 }}>
                SELECT RIG SUBSYSTEM ({RIG_PARTS.length} MODULES)
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                {RIG_PARTS.map((part) => {
                  const active = part.id === selectedPartId;
                  return (
                    <button
                      key={part.id}
                      onClick={() => setSelectedPartId(part.id)}
                      style={{
                        padding: '7px 12px',
                        borderRadius: 8,
                        border: `1px solid ${active ? part.color : 'rgba(148,163,184,0.22)'}`,
                        background: active ? `${part.color}22` : 'rgba(15, 23, 42, 0.55)',
                        color: active ? '#fff' : '#94a3b8',
                        fontSize: 12,
                        fontWeight: active ? 600 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {part.name.split(' ')[0]} {part.name.split(' ')[1] || ''}
                    </button>
                  );
                })}
              </div>

              {/* Selected Part Details */}
              <div
                style={{
                  padding: 20,
                  borderRadius: 16,
                  background: 'rgba(6, 8, 13, 0.65)',
                  border: `1px solid ${selectedPart.color}55`,
                }}
              >
                <div className="font-mono" style={{ fontSize: 12, color: selectedPart.color, marginBottom: 6 }}>
                  {selectedPart.code}
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 10 }}>
                  {selectedPart.name}
                </h3>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: '#cbd5e1', marginBottom: 18 }}>
                  {selectedPart.description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                  {selectedPart.specs.map((spec) => (
                    <div
                      key={spec.label}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 10,
                        background: 'rgba(15, 23, 42, 0.8)',
                        border: '1px solid rgba(148, 163, 184, 0.15)',
                      }}
                    >
                      <div className="font-mono" style={{ fontSize: 10, color: '#94a3b8', marginBottom: 4 }}>
                        {spec.label}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingTop: 14,
                borderTop: '1px solid rgba(148, 163, 184, 0.15)',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94a3b8', fontSize: 13 }}>
                <ShieldCheck size={16} color="#25d366" />
                Need this rig at your site?
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '9px 16px',
                  borderRadius: 10,
                  background: '#25d366',
                  color: '#041208',
                  fontWeight: 700,
                  fontSize: 13,
                  textDecoration: 'none',
                }}
              >
                <MessageCircle size={15} />
                Book Site Inspection
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Field Video & Photo Gallery */}
      <section id="operations" style={{ maxWidth: 1320, margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{ marginBottom: 32 }}>
          <div className="font-mono" style={{ color: '#f5b942', fontSize: 12, letterSpacing: '0.08em', marginBottom: 8 }}>
            LIVE FIELD OPERATIONS
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', color: '#fff' }}>
            In Action Across <span style={{ color: '#38bdf8' }}>Coimbatore</span>
          </h2>
        </div>

        {/* Dedicated Cinema Video */}
        <div
          className="glass-panel"
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            marginBottom: 28,
            padding: 16,
          }}
        >
          <video
            src="/assets/video.mp4"
            controls
            playsInline
            style={{
              width: '100%',
              maxHeight: 520,
              borderRadius: 14,
              objectFit: 'cover',
              background: '#000',
            }}
          />
        </div>

        {/* 3-Card Photo Gallery */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 20,
          }}
        >
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.src}
              className="glass-panel"
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                transition: 'transform 0.3s ease',
              }}
            >
              <div style={{ height: 240, overflow: 'hidden' }}>
                <img
                  src={item.src}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: 18 }}>
                <div className="font-mono" style={{ fontSize: 11, color: '#f5b942', marginBottom: 6 }}>
                  {item.tag}
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ maxWidth: 1320, margin: '0 auto', padding: '20px 24px 80px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          {[
            {
              icon: <Tractor size={26} color="#f5b942" />,
              title: 'Borewell Drilling',
              desc: 'High-capacity 4.5", 6.5", and 8" DTH drilling for deep hard-rock aquifers in Coimbatore.',
            },
            {
              icon: <Compass size={26} color="#38bdf8" />,
              title: 'Water Diviner',
              desc: 'Accurate groundwater point selection before drilling to maximize water yield.',
            },
            {
              icon: <Droplets size={26} color="#4ade80" />,
              title: 'Farm & Residential',
              desc: 'Complete borewell + casing solutions tailored for agricultural lands, homes, and apartments.',
            },
          ].map((svc) => (
            <div key={svc.title} className="glass-panel" style={{ padding: 26, borderRadius: 18 }}>
              <div style={{ marginBottom: 14 }}>{svc.icon}</div>
              <h3 style={{ fontSize: 19, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{svc.title}</h3>
              <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.6 }}>{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(245, 185, 66, 0.18)',
          background: 'rgba(6, 8, 13, 0.95)',
          padding: '36px 24px',
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 700, color: '#f5b942' }}>
              SN BOREWELLS • COIMBATORE
            </div>
            <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>
              Call: 6369126241 | 8220192908 • Since 1986
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 18px',
                borderRadius: 10,
                background: '#25d366',
                color: '#041208',
                fontWeight: 700,
                fontSize: 13,
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={16} />
              Open WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 18px',
                borderRadius: 10,
                background: 'rgba(225, 48, 108, 0.2)',
                border: '1px solid rgba(225, 48, 108, 0.5)',
                color: '#f9a8d4',
                fontWeight: 600,
                fontSize: 13,
                textDecoration: 'none',
              }}
            >
              <Instagram size={16} />
              Open Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
