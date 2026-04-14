import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Sparkles, Html } from '@react-three/drei';
import * as THREE from 'three';
import { THEME } from '../theme';

export default function DatabaseServer({ key, position, title, setActiveSection, idSection }) {
  const { nodes, materials } = useGLTF('/database.glb');
  
  const groupRef = useRef();
  const topBladeRef = useRef();
  const bottomBladeRef = useRef();

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  const activeSphereMat = useMemo(() => new THREE.MeshStandardMaterial({ 
    color: '#2ecc71', emissive: '#2ecc71', emissiveIntensity: 2, toneMapped: false 
  }), []);

  const vDir = useMemo(() => new THREE.Vector3(), []);
  const vPos = useMemo(() => new THREE.Vector3(), []);

  const INTERACT_DISTANCE = 20; 
  const FOV_STRICTNESS = 0.9;

  useFrame((state, delta) => {
    let isNear = false;
    let isLooking = false;

    if (groupRef.current) {
      const distance = state.camera.position.distanceTo(groupRef.current.position);
      isNear = distance < INTERACT_DISTANCE;

      state.camera.getWorldDirection(vDir);
      groupRef.current.getWorldPosition(vPos);
      
      vPos.sub(state.camera.position).normalize();
      const dotProduct = vDir.dot(vPos);

      isLooking = dotProduct >FOV_STRICTNESS;

      setShowLabel(isNear && isLooking); 
    }

    const topTargetY = (hovered && isNear && isLooking) ? 60 : 10;
    if (topBladeRef.current) {
      topBladeRef.current.position.y = THREE.MathUtils.lerp(topBladeRef.current.position.y, topTargetY, 8 * delta);
    }

    const bottomTargetY = (hovered && isNear && isLooking) ? -60 : -10;
    if (bottomBladeRef.current) {
      bottomBladeRef.current.position.y = THREE.MathUtils.lerp(bottomBladeRef.current.position.y, bottomTargetY, 8 * delta);
    }
  });

  return (
    <group 
      ref={groupRef} 
      position={position} 
      scale={3}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      onPointerDown={(e) => {
        e.stopPropagation();
        
        const distance = e.camera.position.distanceTo(groupRef.current.position);
        if (distance > INTERACT_DISTANCE) return; 

        e.camera.getWorldDirection(vDir);
        groupRef.current.getWorldPosition(vPos);
        vPos.sub(e.camera.position).normalize();
        
        if (vDir.dot(vPos) <FOV_STRICTNESS) return;

        document.exitPointerLock(); 
        setActiveSection(idSection); 
      }}
    >
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.5, 3.5, 1.5]} />
        <meshBasicMaterial transparent opacity={0} color="red" depthWrite={false} />
      </mesh>  

      <group position={[0, 0.5, 0]}>
        <group scale={0.01}>
          <group position={[0, 65, 0]}>
            <group ref={topBladeRef} position={[0, 30, 0]}>
              <mesh geometry={nodes.Rectangle_1.geometry} material={nodes.Rectangle_1.material} position={[0, -20, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} />
            </group>

            <group ref={bottomBladeRef} position={[0, -30, 0]}>
              <mesh geometry={nodes.Sphere.geometry} material={showLabel ? activeSphereMat : nodes.Sphere.material} position={[-50, 0, 100]} rotation={[0, 0, -Math.PI / 2]} />
              <mesh geometry={nodes.Rectangle_1.geometry} material={nodes.Rectangle_1.material} position={[0, -20, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} />
            </group>
            
            <mesh geometry={nodes.Rectangle.geometry} material={nodes.Rectangle.material} position={[0, -20, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} />
          </group>
        </group>

        <Sparkles 
          count={350}       
          scale={[6, 12, 6]}
          color="#4ECDC4"  
          size={4}          
          speed={0.4}               
          opacity={0.8}
          noise={0.1}               
          position={[0, 0.4, 0]}   
        />
      </group>

      {showLabel && (
        <Html position={[0, 3.0, 0]} center zIndexRange={[100, 0]}>
          <div style={{ 
            background: showLabel ? THEME.secondaryGold : THEME.surfaceDark, 
            color: showLabel ? THEME.textDark : THEME.primaryTeal,
            border: `1px solid ${showLabel ? THEME.secondaryGold : THEME.primaryTeal}`,
            boxShadow: `0 0 15px ${showLabel ? 'rgba(224, 170, 62, 0.6)' : 'rgba(78, 205, 196, 0.4)'}`,              
            padding: '10px 20px',
            borderRadius: '8px', 
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            fontFamily: 'inter',
            textTransform: "uppercase",
            letterSpacing: '1px',
            transition: 'all 0.2s ease-in-out'
          }}>
            {title}
          </div>
        </Html>
      )}
    </group>
  );
}

useGLTF.preload('/database.glb');