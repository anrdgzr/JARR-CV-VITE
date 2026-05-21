import React, { useMemo, useRef, useState } from 'react'
import { useGLTF, Html, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from '../theme';

const createGlobeMaterials = () => {
  // const oceanMat = new THREE.MeshPhysicalMaterial({
  //   color: THEME?.surfaceDark || '#0bcf69',
  //   transparent: true,
  //   opacity: 0.85,
  //   roughness: 0.1,
  //   metalness: 0.5,
  //   transmission: 0.5,
  // });

  const oceanMat = new THREE.MeshStandardMaterial({
    color: THEME?.surfaceDark || '#1a2639',
    transparent: true,
    opacity: 0.85,
    roughness: 0.1,
    metalness: 0.8,
  });

  const landMat = new THREE.MeshStandardMaterial({
    color: THEME?.primaryTeal || '#4ECDC4',
    emissive: THEME?.primaryTeal || '#4ECDC4',
    emissiveIntensity: 1.5,
    toneMapped: false,
  });

  return { oceanMat, landMat };
};

const { oceanMat, landMat } = createGlobeMaterials();

export default function Earth({ key, position, title, setActiveSection, idSection }) {
  const { nodes } = useGLTF('/earth.glb')

  const groupRef = useRef();
  const globeRef = useRef();

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [isNear, setIsNear] = useState(false);

  const vDir = useMemo(() => new THREE.Vector3(), []);
  const vPos = useMemo(() => new THREE.Vector3(), []);

  const INTERACT_DISTANCE = 15;
  const FOV_STRICTNESS = 0.95;

  useFrame(({ camera }, delta) => {
    let currentlyNear = false;
    let isLooking = false;

    if (groupRef.current) {
      const distance = camera.position.distanceTo(groupRef.current.position);
      currentlyNear = distance < INTERACT_DISTANCE;
      setIsNear(currentlyNear);

      camera.getWorldDirection(vDir);
      groupRef.current.getWorldPosition(vPos);
      vPos.sub(camera.position).normalize();

      const dotProduct = vDir.dot(vPos);
      isLooking = dotProduct > FOV_STRICTNESS;

      setShowLabel(currentlyNear && isLooking);
    }

    if (globeRef.current) {
      const targetSpeed = isNear ? 0.8 : 0.1;
      globeRef.current.rotation.y += targetSpeed * delta;
      globeRef.current.position.y = Math.sin(Date.now() / 1000) * 0.2;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      dispose={null}
      scale={hovered ? 2.1 : 2}
      onPointerOver={(e) => {
        e.stopPropagation();
        const distance = e.camera.position.distanceTo(groupRef.current.position);
        if (distance > INTERACT_DISTANCE) return;
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      onPointerDown={(e) => {
        e.stopPropagation();
        if (e.pointerType === 'touch') {
          setActiveSection(idSection);
          return;
        }
        const distance = e.camera.position.distanceTo(groupRef.current.position);
        if (distance > INTERACT_DISTANCE) return;

        if (e.pointerType !== 'touch') {
          e.camera.getWorldDirection(vDir);
          groupRef.current.getWorldPosition(vPos);
          vPos.sub(e.camera.position).normalize();
          if (vDir.dot(vPos) < FOV_STRICTNESS) return;
        }

        if (e.pointerType === 'mouse') document.exitPointerLock();

        setActiveSection(idSection);
      }}
    >
      <mesh>
        <sphereGeometry args={[2, 2, 2]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <Sparkles
        count={100}
        scale={[12, 2, 12]}
        color={THEME?.secondaryGold || "#E0AA3E"}
        size={2}
        speed={0.2}
        opacity={0.6}
        position={[0, 0, 0]}
      />

      <group ref={globeRef}>
        <group scale={0.01}>
          <group rotation={[Math.PI / 8, 0, 0]} scale={1.5}>
            <group position={[0, 0, 0]} rotation={[-Math.PI, 0, 0]} scale={50}>

              <group position={[0.1, -0.384, 0.039]}>
                <mesh geometry={nodes.Shape_11.geometry} material={landMat} position={[0.481, -0.003, -0.599]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_4.geometry} material={landMat} position={[0.481, -0.003, -0.599]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_3.geometry} material={landMat} position={[0.481, -0.003, -0.599]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_2.geometry} material={landMat} position={[-0.438, -0.003, -1.031]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_6.geometry} material={landMat} position={[-0.1, 0.179, 0.904]} scale={0.002} />
                <mesh geometry={nodes.Shape_5.geometry} material={landMat} position={[-0.1, -0.391, 0.904]} scale={0.002} />
                <mesh geometry={nodes.Shape_8.geometry} material={landMat} position={[-0.438, -0.003, -1.031]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_10.geometry} material={landMat} position={[-0.438, -0.003, -1.031]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_9.geometry} material={landMat} position={[-0.438, -0.003, -1.031]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape_7.geometry} material={landMat} position={[-0.438, -0.003, -1.031]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
                <mesh geometry={nodes.Shape.geometry} material={landMat} position={[-0.438, -0.003, -1.031]} rotation={[-Math.PI, 0, -Math.PI]} scale={0.002} />
              </group>

              <mesh geometry={nodes.base.geometry} material={oceanMat} />

              <mesh geometry={nodes.Merged_Geometry_2.geometry} material={landMat} position={[-0.016, 0.005, -0.001]} rotation={[Math.PI, 0, 0]} scale={0.002} />
              <mesh geometry={nodes.Merged_Geometry.geometry} material={landMat} position={[-0.016, 0.005, -0.001]} rotation={[Math.PI, 0, 0]} scale={0.002} />
            </group>
          </group>
        </group>
      </group>

      {showLabel && (
        <Html position={[0, 2, 0]} center zIndexRange={[100, 0]}>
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
  )
}

useGLTF.preload('/earth.glb')