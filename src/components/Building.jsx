import { useState, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

export default function Building({ position, title, color, setActiveSection }) {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useFrame(({ camera }) => {
    if (meshRef.current) {
      const distance = camera.position.distanceTo(meshRef.current.position);
      setShowLabel(distance < 6);
    }
  });

  return (
    <mesh
      position={position}
      ref={meshRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        e.stopPropagation();        
        document.exitPointerLock(); 
        if (setActiveSection) setActiveSection(title); 
        console.log(`Trigger Zoom & show 2D UI for: ${title}`);
      }}
    >
      <boxGeometry args={[3, 5, 3]} />
      <meshStandardMaterial color={hovered ? '#f0f0f0' : color} />
      
      {showLabel && (
        <Html position={[0, 3.5, 0]} center zIndexRange={[100, 0]}>
          <div style={{ 
            background: 'white', 
            color: '#111',
            padding: '8px 16px', 
            borderRadius: '8px', 
            fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            whiteSpace: 'nowrap',
            transition: 'opacity 0.3s ease'
          }}>
            {title}
          </div>
        </Html>
      )}
    </mesh>
  );
}