import React, { useRef, useState, useMemo } from 'react'
import { useGLTF, Html, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from '../theme';

export default function Crystal({ key, position, title, setActiveSection, idSection }) {
  const { nodes } = useGLTF('/crystal.glb')

  const groupRef = useRef();
  const crystalRef = useRef();

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [intensity, setIntensity] = useState(0);

  const materials = useMemo(() => {
    return {
      core: new THREE.MeshStandardMaterial({
        color: THEME?.primaryTeal || '#4ECDC4',
        emissive: THEME?.primaryTeal || '#4ECDC4',
        emissiveIntensity: 2.5,
        transparent: true,
        opacity: 0,
        toneMapped: false,
      }),
      glass: new THREE.MeshStandardMaterial({
        color: THEME?.primaryTeal || '#4ECDC4',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    };
  }, []);

  useFrame(({ camera, clock }, delta) => {
    if (groupRef.current) {
      const distance = camera.position.distanceTo(groupRef.current.position);
      setShowLabel(distance < 15);

      let newIntensity = THREE.MathUtils.clamp(1 - ((distance - 15) / 20), 0, 1);
      setIntensity(newIntensity);

      materials.core.opacity = newIntensity;
      materials.glass.opacity = newIntensity * 0.4;

      if (crystalRef.current) {
        crystalRef.current.rotation.y += 0.5 * delta;
        crystalRef.current.position.y = Math.sin(clock.elapsedTime) * 10;
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      dispose={null}
      scale={hovered ? 0.1 : 0.09}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onPointerDown={(e) => {
        e.stopPropagation();

        if (e.pointerType === 'touch') {
          setActiveSection(idSection);
          return;
        }

        const distance = e.camera.position.distanceTo(groupRef.current.position);
        if (distance > 15) return;
        document.exitPointerLock();
        setActiveSection(idSection);
      }}
    >

      <Sparkles
        count={10000}
        scale={140 + ((1 - intensity) * 8)}
        color={THEME?.primaryTeal || '#4ECDC4'}
        size={2 + (intensity * 4)}
        speed={0.2 + ((1 - intensity) * 2)}
        opacity={0.6 + (intensity * 0.4)}
        noise={0.1 + ((1 - intensity) * 2)}
      />

      <group scale={0.1}>
        <group scale={5}>
          <group ref={crystalRef} position={[0, 48.772, 2.501]}>
            <group position={[0, -48.77, -2.5]}>

              <group position={[-48.051, -81.375, 4.51]} rotation={[0, 0, 0.078]}>
                <mesh geometry={nodes.Cube_Mini_Core_3.geometry} material={materials.core} position={[-0.542, -7.477, 0.557]} rotation={[-0.079, -0.057, -0.072]} scale={[0.083, 0.123, 0.087]} />
                <mesh geometry={nodes.Cube_Mini_3.geometry} material={materials.glass} position={[-1.143, -15.77, 1.175]} rotation={[-0.079, -0.057, -0.072]} scale={[0.083, 0.123, 0.087]} />
              </group>

              <group position={[51.728, -31.18, -11.82]}>
                <mesh geometry={nodes.Cube_Mini_Core_2.geometry} material={materials.core} position={[1.034, -4.629, 0.652]} rotation={[-0.119, -0.093, 0.219]} scale={[0.057, 0.081, 0.054]} />
                <mesh geometry={nodes.Cube_Mini_2.geometry} material={materials.glass} position={[2.258, -10.108, 1.424]} rotation={[-0.119, -0.093, 0.219]} scale={[0.057, 0.081, 0.054]} />
              </group>

              <group position={[-18.286, -24.887, 63.254]}>
                <mesh geometry={nodes.Cube_Mini_Core_1.geometry} material={materials.core} position={[-1.065, -3.191, -0.657]} rotation={[0.183, -0.061, -0.317]} scale={[0.057, 0.06, 0.054]} />
                <mesh geometry={nodes.Cube_Mini_1.geometry} material={materials.glass} position={[-2.381, -7.136, -1.469]} rotation={[0.183, -0.061, -0.317]} scale={[0.057, 0.06, 0.054]} />
              </group>

              <group position={[0, 65.109, 0]}>
                <mesh geometry={nodes.Cube_Core.geometry} material={materials.core} position={[0, 7.421, 0]} scale={[0.255, 0.273, 0.246]} />
                <mesh geometry={nodes.Cube_Glass.geometry} material={materials.glass} position={[0, 24.437, -0.001]} scale={[0.255, 0.273, 0.246]} />
              </group>

            </group>
          </group>
        </group>
      </group>

      {showLabel && (
        <Html position={[0, 40, 0]} center zIndexRange={[100, 0]}>
          <div style={{
            background: showLabel ? THEME.secondaryGold : THEME.surfaceDark,
            color: showLabel ? THEME.textDark : THEME.primaryTeal,
            border: `1px solid ${showLabel ? THEME.secondaryGold : THEME.primaryTeal}`,
            boxShadow: `0 0 15px ${showLabel ? 'rgba(224, 170, 62, 0.6)' : 'rgba(78, 205, 196, 0.4)'}`,
            padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', whiteSpace: 'nowrap',
            cursor: 'pointer', fontFamily: 'inter', textTransform: "uppercase", letterSpacing: '1px',
            transition: 'all 0.2s ease-in-out'
          }}>
            {title}
          </div>
        </Html>
      )}
    </group>
  )
}

useGLTF.preload('/crystal.glb')