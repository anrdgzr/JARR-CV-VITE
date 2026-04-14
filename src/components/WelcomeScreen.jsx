import React from 'react';
import { THEME } from '../theme';

export default function WelcomeScreen({ onEnter }) {
    return (
        <div style={{
            position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: '#0a0f19',
            zIndex: 1000,
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            fontFamily: 'sans-serif', color: '#fff'
        }}>
        
            <h1 style={{ fontSize: '3.5rem', color: THEME.secondaryGold, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '4px' }}>
                Andrés Rodríguez
            </h1>
            <h2 style={{ fontSize: '1.2rem', color: THEME.primaryTeal, marginBottom: '40px', fontWeight: 'normal', letterSpacing: '2px' }}>
                Full-Stack & 3D Web Developer
            </h2>

            <div style={{ display: 'flex', gap: '20px' }}>
                <a 
                    href="/JARR_-_Full_Stack_Software_Engineer.pdf" 
                    download 
                    style={{
                        padding: '16px 32px', fontSize: '1.1rem', backgroundColor: 'transparent',
                        color: '#fff', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '8px', 
                        cursor: 'pointer', textDecoration: 'none', fontWeight: 'bold', transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                    onMouseOut={(e) => e.target.style.background = 'transparent'}
                >
                    Download PDF CV
                </a>

                <button 
                    onClick={onEnter}
                    style={{
                        padding: '16px 32px', fontSize: '1.1rem', backgroundColor: THEME.primaryTeal,
                        color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', 
                        fontWeight: 'bold', boxShadow: `0 0 20px rgba(78, 205, 196, 0.4)`, transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    Enter 3D Experience
                </button>
            </div>
        </div>
    );
}