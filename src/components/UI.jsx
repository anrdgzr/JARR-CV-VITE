import { useEffect, useState } from 'react';
import { CV_CONTENT } from '../CVContent';
import TerminalUI from './TerminalUI';

const THEME = {
  surfaceDark: 'rgba(26, 38, 57, 0.95)',
  primaryTeal: '#4ECDC4',
  secondaryGold: '#E0AA3E',
  textLight: '#E8F1F2',
};

export default function UI({ activeSection, setActiveSection, language }) {

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!activeSection) return null;

  const handleClose = () => {
    setActiveSection(null);
    if (!isMobile && activeSection === 'infrastructure') {
      const canvas = document.querySelector('canvas');
      if (canvas) canvas.requestPointerLock();
    }
  };

  const data = CV_CONTENT[language]?.[activeSection] || {
    subtitle: language === 'es' ? "Sección no encontrada" : "Section Data Not Found",
    description: "Please check your cvContent.js keys.",
    stack: []
  };

  if (activeSection === 'infrastructure' && !isMobile) {
    return <TerminalUI data={data} onClose={handleClose} />;
  }

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(10, 15, 25, 0.7)', backdropFilter: 'blur(12px)',
      zIndex: 100, display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif',
      opacity: 1, animation: 'fadeIn 0.2s ease-out'
    }}>

      <div style={{
        backgroundColor: THEME.surfaceDark, color: THEME.textLight,
        padding: isMobile ? '20px' : '40px',
        width: '85vw',
        maxWidth: '700px',
        maxHeight: '80vh',
        borderRadius: '16px', border: `1px solid ${THEME.primaryTeal}`,
        boxShadow: `0 0 30px rgba(78, 205, 196, 0.15)`,
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0, marginBottom: '15px' }}>
          <div>
            <h1 style={{
              marginTop: 0, color: THEME.secondaryGold, fontSize: isMobile ? '1.8rem' : '2.2rem',
              textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px'
            }}>
              {data.title}
            </h1>
            <h3 style={{
              color: THEME.primaryTeal, marginTop: 0, fontWeight: 'normal',
              borderBottom: `1px solid rgba(78, 205, 196, 0.3)`, paddingBottom: '15px',
              letterSpacing: '1px', fontSize: isMobile ? '1rem' : '1.17em'
            }}>
              {data.subtitle}
            </h3>
          </div>
          <button
            onClick={handleClose}
            style={{
              background: 'transparent', border: 'none', fontSize: '1.8rem',
              cursor: 'pointer', color: THEME.primaryTeal, fontWeight: 'bold',
              transition: 'transform 0.2s', padding: '0 0 10px 15px'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.2)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            ✕
          </button>
        </div>
        <div style={{ overflowY: 'auto', paddingRight: '10px', flexGrow: 1, minHeight: 0 }}>
          <div style={{ lineHeight: '1.7', fontSize: isMobile ? '0.95rem' : '1.05rem', marginBottom: '25px', marginTop: '10px', color: '#c0c8d0' }}>
            <p style={{ margin: 0 }}>{data.overview}</p>
          </div>

          {data.projects && data.projects.length > 0 && (
            <div style={{ marginBottom: '30px' }}>
              <div style={{ fontSize: '0.9rem', color: THEME.secondaryGold, textTransform: 'uppercase', marginBottom: '12px', fontWeight: 'bold', letterSpacing: '1px' }}>
                {language === 'es' ? 'Proyectos Destacados' : 'Featured Projects'}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {data.projects.map((proj, idx) => (
                  <div key={idx} style={{
                    background: 'rgba(255,255,255,0.03)', padding: '16px',
                    borderRadius: '8px', borderLeft: `3px solid ${THEME.primaryTeal}`
                  }}>
                    <h4 style={{ margin: '0 0 6px 0', color: THEME.textLight, fontSize: '1.1rem' }}>
                      {proj.name}
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.95rem', color: '#a0a8b0', lineHeight: '1.5' }}>
                      {proj.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.stack && data.stack.length > 0 && (
            <div style={{ marginBottom: '40px' }}>
              <div style={{
                fontSize: '0.9rem', color: THEME.primaryTeal,
                textTransform: 'uppercase', marginBottom: '12px', fontWeight: 'bold'
              }}>
                Tech Stack & Tools
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {data.stack.map((tech, index) => (
                  <span key={index} style={{
                    background: 'rgba(78, 205, 196, 0.1)',
                    border: `1px solid rgba(78, 205, 196, 0.4)`, color: THEME.primaryTeal,
                    padding: '6px 14px', borderRadius: '20px',
                    fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '0.5px'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(data.education || data.languages) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginBottom: '40px' }}>
              {data.education && (
                <div style={{ flex: 1, minWidth: '250px' }}>
                  <div style={{ fontSize: '0.9rem', color: THEME.secondaryGold, textTransform: 'uppercase', marginBottom: '12px', fontWeight: 'bold' }}>
                    {language === 'es' ? 'Educación y Logros' : 'Education & Badges'}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {data.education.map((edu, idx) => (
                      <div key={idx} style={{ color: THEME.textLight, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: THEME.primaryTeal }}></span> {edu}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.languages && (
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '0.9rem', color: THEME.secondaryGold, textTransform: 'uppercase', marginBottom: '12px', fontWeight: 'bold' }}>
                    {language === 'es' ? 'Idiomas' : 'Languages'}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {data.languages.map((lang, idx) => (
                      <div key={idx} style={{ color: THEME.textLight, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: THEME.primaryTeal }}></span> {lang}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <div
          style={{
            flexShrink: 0,
            paddingTop: '20px',
            marginTop: '10px',
            borderTop: '1px solid rgba(255,255,255,0.08)'
          }}
        >
          <button
            onClick={handleClose}
            style={{
              padding: '16px 24px', fontSize: '1rem', backgroundColor: 'transparent',
              color: THEME.secondaryGold, border: `2px solid ${THEME.secondaryGold}`,
              borderRadius: '8px', cursor: 'pointer', letterSpacing: '1px',
              fontWeight: 'bold', width: '100%', transition: 'all 0.2s', textTransform: 'uppercase'
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = THEME.secondaryGold;
              e.target.style.color = '#111';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = THEME.secondaryGold;
            }}
          >
            {language === 'es' ? 'Volver al Inicio' : 'Return to Hub'}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}