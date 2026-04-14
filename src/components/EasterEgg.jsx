import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export default function EasterEgg({ onFound }) {
    const eggRef = useRef();
    const [found, setFound] = useState(false);
    const [showUI, setShowUI] = useState(false);

    useFrame((state) => {
        if (eggRef.current && !found) {
            eggRef.current.position.y = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.2;
            eggRef.current.rotation.y += 0.02;
            eggRef.current.rotation.x += 0.01;
        }
    });

    const handleClick = (e) => {
        e.stopPropagation();
        if (!found) {
            setFound(true);
            setShowUI(true);
            onFound();

            const link = document.createElement('a');
            link.href = '/José_Andrés_Rodríguez_Ruiz_-_Junior_Full-Stack_Developer.pdf';
            link.download = 'José_Andrés_Rodríguez_Ruiz_-_Junior_Full-Stack_Developer.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => setShowUI(false), 5000);
        }
    };

    return (
        <group position={[-17.6, 0, 26]}>
        
            <mesh ref={eggRef} onClick={handleClick} scale={found ? 0 : 1}>
                <sphereGeometry args={[0.2, 32, 32]} />
                <meshStandardMaterial 
                color="#FFD700" 
                emissive="#FFD700" 
                emissiveIntensity={2} 
                />
            </mesh>

            {!found && (
                <>
                    <pointLight color="#FFD700" intensity={2} distance={5} />
                    <Sparkles count={30} scale={1.5} size={3} speed={0.6} color="#FFD700" />
                </>
            )}

            {showUI && (
                <Html fullscreen zIndexRange={[100, 0]}>
                    <div style={{
                        position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
                        background: 'rgba(255, 255, 255, 0.95)', padding: '20px 40px',
                        borderRadius: '12px', border: `2px solid #FFD700`,
                        boxShadow: '0 10px 40px rgba(255, 215, 0, 0.6)', textAlign: 'center',
                        fontFamily: 'sans-serif', color: '#111', animation: 'slideDown 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    }}>
                        <h2 style={{ margin: '0 0 10px 0', color: '#FF8C00', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            Secret Found!
                        </h2>
                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.1rem' }}>
                            Daylight Mode Unlocked!
                        </p>
                        <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#555' }}>
                            Downloading PDF Resume...
                        </p>
                        <style>{`
                        @keyframes slideDown {
                            from { transform: translate(-50%, -40px); opacity: 0; }
                            to { transform: translate(-50%, 0); opacity: 1; }
                        }
                        `}</style>
                    </div>
                </Html>
            )}
        </group>
    );
}