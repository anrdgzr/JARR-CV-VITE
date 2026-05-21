import React, { useRef, useState, useMemo } from 'react'
import { useGLTF, Html, Center } from '@react-three/drei'
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from '../theme';

export default function DNA({ key, position, title, setActiveSection, idSection }) {
  const { nodes } = useGLTF('/dna.glb')

  const groupRef = useRef();
  const helixRef = useRef();

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  const materials = useMemo(() => {
    return {
      rails: new THREE.MeshPhysicalMaterial({
        color: THEME?.surfaceDark || '#1a2639',
        transmission: 0.8,
        opacity: 0.9,
        transparent: true,
        roughness: 0.1,
        metalness: 0.5,
      }),
      rungs: new THREE.MeshStandardMaterial({
        color: THEME?.primaryTeal || '#4ECDC4',
        emissive: THEME?.primaryTeal || '#4ECDC4',
        emissiveIntensity: 2.5,
        toneMapped: false,
      })
    };
  }, []);

  useFrame(({ camera, clock }, delta) => {
    if (groupRef.current) {
      const distance = camera.position.distanceTo(groupRef.current.position);
      setShowLabel(distance < 15);
    }

    if (helixRef.current) {
      const spinSpeed = hovered ? 1.5 : 0.5;
      helixRef.current.rotation.x += spinSpeed * delta;
      helixRef.current.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.2;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      dispose={null}
      scale={hovered ? 1.1 : 1}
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
      <mesh>
        <boxGeometry args={[4, 8, 40]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <group scale={1.5}>
        <Center>
          <group ref={helixRef}>
            <group scale={0.01}>
              <group position={[-8.8, -286.865, 4.769]} rotation={[Math.PI / 9, 0, 0]}>
                <mesh geometry={nodes.mesh_0_instance_1.geometry} material={materials.rails}>
                  <mesh geometry={nodes.mesh_1_instance_1.geometry} material={materials.rungs} position={[-0.202, 285.865, -0.769]} rotation={[-Math.PI, 0, -Math.PI / 2]} />
                </mesh>
                <mesh geometry={nodes.mesh_0_instance_2.geometry} material={materials.rails} rotation={[-Math.PI, 0, -Math.PI]}>
                  <mesh geometry={nodes.mesh_1_instance_2.geometry} material={materials.rungs} position={[-0.202, 285.865, -0.769]} rotation={[-Math.PI, 0, -Math.PI / 2]} />
                </mesh>
              </group>

              <mesh geometry={nodes.Helix.geometry} material={materials.rails} position={[-8.8, -286.865, 4.769]} rotation={[Math.PI / 9, 0, 0]}>
                <group position={[-0.202, 285.865, -0.769]} rotation={[-Math.PI, 0, -Math.PI / 2]}>
                  <mesh geometry={nodes.mesh_1_instance_3.geometry} material={materials.rungs} />
                  <mesh geometry={nodes.mesh_1_instance_4.geometry} material={materials.rungs} position={[-20, 0, 0]} rotation={[Math.PI / 9, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_5.geometry} material={materials.rungs} position={[-40, 0, 0]} rotation={[0.698, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_6.geometry} material={materials.rungs} position={[-60, 0, 0]} rotation={[Math.PI / 3, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_7.geometry} material={materials.rungs} position={[-80, 0, 0]} rotation={[1.396, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_8.geometry} material={materials.rungs} position={[-100, 0, 0]} rotation={[1.745, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_9.geometry} material={materials.rungs} position={[-120, 0, 0]} rotation={[2.094, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_10.geometry} material={materials.rungs} position={[-140, 0, 0]} rotation={[2.443, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_11.geometry} material={materials.rungs} position={[-160, 0, 0]} rotation={[2.793, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_12.geometry} material={materials.rungs} position={[-180, 0, 0]} rotation={[Math.PI, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_13.geometry} material={materials.rungs} position={[-200, 0, 0]} rotation={[-2.793, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_14.geometry} material={materials.rungs} position={[-220, 0, 0]} rotation={[-2.443, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_15.geometry} material={materials.rungs} position={[-240, 0, 0]} rotation={[-2.094, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_16.geometry} material={materials.rungs} position={[-260, 0, 0]} rotation={[-1.745, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_17.geometry} material={materials.rungs} position={[-280, 0, 0]} rotation={[-1.396, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_18.geometry} material={materials.rungs} position={[-300, 0, 0]} rotation={[-Math.PI / 3, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_19.geometry} material={materials.rungs} position={[-320, 0, 0]} rotation={[-0.698, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_20.geometry} material={materials.rungs} position={[-340, 0, 0]} rotation={[-Math.PI / 9, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_21.geometry} material={materials.rungs} position={[-360, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_22.geometry} material={materials.rungs} position={[-380, 0, 0]} rotation={[Math.PI / 9, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_23.geometry} material={materials.rungs} position={[-400, 0, 0]} rotation={[0.698, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_24.geometry} material={materials.rungs} position={[-420, 0, 0]} rotation={[Math.PI / 3, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_25.geometry} material={materials.rungs} position={[-440, 0, 0]} rotation={[1.396, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_26.geometry} material={materials.rungs} position={[-460, 0, 0]} rotation={[1.745, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_27.geometry} material={materials.rungs} position={[-480, 0, 0]} rotation={[2.094, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_28.geometry} material={materials.rungs} position={[-500, 0, 0]} rotation={[2.443, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_29.geometry} material={materials.rungs} position={[-520, 0, 0]} rotation={[2.793, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_30.geometry} material={materials.rungs} position={[-540, 0, 0]} rotation={[Math.PI, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_31.geometry} material={materials.rungs} position={[-560, 0, 0]} rotation={[-2.793, 0, 0]} />
                  <mesh geometry={nodes.mesh_1_instance_32.geometry} material={materials.rungs} position={[-580, 0, 0]} rotation={[-2.443, 0, 0]} />
                </group>
                <mesh geometry={nodes.Cylinder.geometry} material={materials.rails} position={[-0.202, 285.865, -0.769]} rotation={[-Math.PI, 0, -Math.PI / 2]} />
              </mesh>
            </group>
          </group>
        </Center>
      </group>

      {showLabel && (
        <Html position={[0, 4, 0]} center zIndexRange={[100, 0]}>
          <div style={{
            background: showLabel ? THEME.secondaryGold : THEME.surfaceDark,
            color: showLabel ? THEME.textDark : THEME.primaryTeal,
            border: `1px solid ${showLabel ? THEME.secondaryGold : THEME.primaryTeal}`,
            boxShadow: `0 0 15px ${showLabel ? 'rgba(224, 170, 62, 0.6)' : 'rgba(1, 2, 2, 0.4)'}`,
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

useGLTF.preload('/dna.glb')