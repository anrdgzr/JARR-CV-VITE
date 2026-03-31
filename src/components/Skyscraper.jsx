import { useState, useRef } from 'react';
import { Html, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const glassMaterial = new THREE.MeshStandardMaterial({
  color: '#87CEEB',
  transparent: true,
  opacity: 0.65,
  roughness: 0.1,
  metalness: 0.9,
});
const stoneMaterial = new THREE.MeshStandardMaterial({
  color: '#E8DCC4',
  roughness: 0.8,
  metalness: 0.1,
});

const frameMaterial = new THREE.MeshStandardMaterial({
  color: '#7A7F80',
  roughness: 0.5,
  metalness: 0.6,
});

const roofMaterial = new THREE.MeshStandardMaterial({
  color: '#9A9182',
  roughness: 0.9,
});

const Skyscraper = ({ title, setActiveSection, ...props }) => {
  const groupRef = useRef();
  const { nodes } = useGLTF('/skyscraper.glb');

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useFrame(({ camera }) => {
    if (groupRef.current) {
      const distance = camera.position.distanceTo(groupRef.current.position);
      setShowLabel(distance < 8); 
    }
  });

  return (
    <group 
      ref={groupRef}
      {...props} 
      dispose={null}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        e.stopPropagation();        
        document.exitPointerLock(); 
        
        setActiveSection(title); 
        console.log(`Trigger Zoom & show 2D UI for: ${title}`);
      }}
    >
      <group scale={hovered ? 0.0105 : 0.01}>
        
        {showLabel && (
          <Html position={[0, 900, 0]} center zIndexRange={[100, 0]}>
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.95)', 
              color: '#111',
              padding: '10px 20px', 
              borderRadius: '8px', 
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              whiteSpace: 'nowrap',
              border: '2px solid #4A90E2',
              cursor: 'pointer',
              fontFamily: 'sans-serif'
            }}>
              {title}
            </div>
          </Html>
        )}

        <group position={[1.242, 432.25, -4.717]}>
          <group position={[-1.242, -432.25, 4.717]}>
            <group position={[6.076, 85.044, 0]} rotation={[0, Math.PI / 2, 0]}>
              <mesh geometry={nodes.Rectangle.geometry} material={frameMaterial} position={[46.191, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_1.geometry} material={frameMaterial} position={[15.103, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_2.geometry} material={frameMaterial} position={[-19.225, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_3.geometry} material={frameMaterial} position={[-53.444, 248.215, 72]} scale={[0.2, 6, 1]} />
            </group>
            <group position={[-5.36, 85.044, -9.112]} rotation={[-Math.PI, 0.006, -Math.PI]}>
              <mesh geometry={nodes.Rectangle_4.geometry} material={frameMaterial} position={[46.191, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_5.geometry} material={frameMaterial} position={[15.103, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_6.geometry} material={frameMaterial} position={[-19.225, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_7.geometry} material={frameMaterial} position={[-53.444, 248.215, 72]} scale={[0.2, 6, 1]} />
            </group>
            <group position={[-3.592, 85.044, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <mesh geometry={nodes.Rectangle_8.geometry} material={frameMaterial} position={[46.191, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_9.geometry} material={frameMaterial} position={[15.103, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_10.geometry} material={frameMaterial} position={[-19.225, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_11.geometry} material={frameMaterial} position={[-53.444, 248.215, 72]} scale={[0.2, 6, 1]} />
            </group>
            <group position={[-15.809, 718.303, -1.365]} rotation={[0, Math.PI / 2, 0]}>
              <mesh geometry={nodes.Rectangle_12.geometry} material={frameMaterial} position={[-17.834, 3.145, 72]} scale={[0.2, 1, 1]} />
              <mesh geometry={nodes.Rectangle_13.geometry} material={frameMaterial} position={[15.103, 3.145, 72]} scale={[0.2, 1, 1]} />
            </group>
            <group position={[-1.365, 718.303, 15.809]} rotation={[-Math.PI, 0, -Math.PI]}>
              <mesh geometry={nodes.Rectangle_14.geometry} material={frameMaterial} position={[-17.834, 3.145, 72]} scale={[0.2, 1, 1]} />
              <mesh geometry={nodes.Rectangle_15.geometry} material={frameMaterial} position={[15.103, 3.145, 72]} scale={[0.2, 1, 1]} />
            </group>
            <group position={[22.795, 718.303, 1.365]} rotation={[0, -Math.PI / 2, 0]}>
              <mesh geometry={nodes.Rectangle_16.geometry} material={frameMaterial} position={[-17.834, 3.145, 72]} scale={[0.2, 1, 1]} />
              <mesh geometry={nodes.Rectangle_17.geometry} material={frameMaterial} position={[15.103, 3.145, 72]} scale={[0.2, 1, 1]} />
            </group>
            <group position={[0, 718.303, -19.279]}>
              <mesh geometry={nodes.Rectangle_18.geometry} material={frameMaterial} position={[-17.834, 3.145, 72]} scale={[0.2, 1, 1]} />
              <mesh geometry={nodes.Rectangle_19.geometry} material={frameMaterial} position={[15.103, 3.145, 72]} scale={[0.2, 1, 1]} />
            </group>
            <group position={[0, 85.044, 0]}>
              <mesh geometry={nodes.Rectangle_20.geometry} material={frameMaterial} position={[46.191, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_21.geometry} material={frameMaterial} position={[15.103, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_22.geometry} material={frameMaterial} position={[-19.225, 248.215, 72]} scale={[0.2, 6, 1]} />
              <mesh geometry={nodes.Rectangle_23.geometry} material={frameMaterial} position={[-53.444, 248.215, 72]} scale={[0.2, 6, 1]} />
            </group>
          </group>
          
          <mesh geometry={nodes.Top_1.geometry} material={roofMaterial} position={[-1.242, 284.75, 4.717]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.95, 1, 0.95]} />
          <mesh geometry={nodes.Top_2.geometry} material={roofMaterial} position={[-1.242, 336.77, 4.717]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.75, 0.75, 0.25]} />
          <mesh geometry={nodes.Antenna.geometry} material={roofMaterial} position={[-1.242, 382.25, 4.717]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.05, 0.05, 1]} />
          
          <mesh geometry={nodes.Main.geometry} material={stoneMaterial} position={[-1.242, -98.991, 4.717]} scale={[1, 5, 1]} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/skyscraper.glb');

export default Skyscraper;