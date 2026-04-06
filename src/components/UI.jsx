import React, { useEffect } from 'react';
import { CV_CONTENT } from '../CVContent';

const THEME = {
  surfaceDark: 'rgba(26, 38, 57, 0.95)',
  primaryTeal: '#4ECDC4',
  secondaryGold: '#E0AA3E',
  textLight: '#E8F1F2',
};

export default function UI({ activeSection, setActiveSection }) {
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeSection && e.key === 'Enter' ) {
        setActiveSection(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, setActiveSection]);

  if (!activeSection) return null;

  const data = CV_CONTENT[activeSection] || {
    subtitle: "Section Data Not Found",
    description: "Please check your cvContent.js keys.",
    stack: []
  };

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(10, 15, 25, 0.7)', backdropFilter: 'blur(12px)',
      zIndex: 100, display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif',
      opacity: 1, animation: 'fadeIn 0.2s ease-out'
    }}>
      
      <div style={{
        backgroundColor: THEME.surfaceDark, color: THEME.textLight, padding: '40px',
        borderRadius: '16px', width: '90%', maxWidth: '700px',
        border: `1px solid ${THEME.primaryTeal}`,
        boxShadow: `0 0 30px rgba(78, 205, 196, 0.15), inset 0 0 20px rgba(78, 205, 196, 0.05)`,
        position: 'relative'
      }}>
        
        <button 
          onClick={() => setActiveSection(null)}
          style={{
            position: 'absolute', top: '20px', right: '25px', background: 'transparent',
            border: 'none', fontSize: '1.8rem', cursor: 'pointer', color: THEME.primaryTeal, 
            fontWeight: 'bold', transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.2)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          ✕
        </button>

        <h1 style={{ 
          marginTop: 0, color: THEME.secondaryGold, fontSize: '2.2rem',
          textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' 
        }}>
          {activeSection}
        </h1>
        
        <h3 style={{ 
          color: THEME.primaryTeal, marginTop: 0, fontWeight: 'normal', 
          borderBottom: `1px solid rgba(78, 205, 196, 0.3)`, paddingBottom: '20px',
          letterSpacing: '1px'
        }}>
          {data.subtitle}
        </h3>
        
        <div style={{ 
          lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '30px', 
          marginTop: '20px', color: '#c0c8d0' 
        }}>
          <p>{data.description}</p>
        </div>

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
                  border: `1px solid rgba(78, 205, 196, 0.4)`,
                  color: THEME.primaryTeal,
                  padding: '6px 14px', borderRadius: '20px',
                  fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '0.5px'
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <button 
          onClick={() => setActiveSection(null)}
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
          Return to Hub
        </button>
      </div>

      <div style={{ 
        marginTop: '25px', color: 'rgba(232, 241, 242, 0.5)', 
        fontSize: '0.9rem', letterSpacing: '1px' 
      }}>
        Press <kbd style={{ 
          background: 'rgba(255,255,255,0.1)', padding: '4px 8px', 
          borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)' 
        }}>ENTER</kbd> to close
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