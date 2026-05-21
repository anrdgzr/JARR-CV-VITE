import { useState, useRef, useMemo } from 'react';
import { Html, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from '../theme';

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

const Skyscraper = ({ key, position, title, setActiveSection, idSection }) => {
  const groupRef = useRef();
  const { nodes } = useGLTF('/skyscraper.glb');

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  const vDir = useMemo(() => new THREE.Vector3(), []);
  const vPos = useMemo(() => new THREE.Vector3(), []);

  const INTERACT_DISTANCE = 15;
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

      isLooking = dotProduct > FOV_STRICTNESS;

      setShowLabel(isNear && isLooking);
    }

    const target = (hovered && isNear && isLooking) ? 0.15 : 0.1;
    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, target, 8 * delta);
    }

  });

  return (
    <group
      ref={groupRef}
      position={position}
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

        e.camera.getWorldDirection(vDir);
        groupRef.current.getWorldPosition(vPos);
        vPos.sub(e.camera.position).normalize();

        if (vDir.dot(vPos) < FOV_STRICTNESS) return;

        document.exitPointerLock();
        setActiveSection(idSection);
      }}
    >
      {showLabel && (
        <Html position={[0, 10, 0]} center zIndexRange={[100, 0]}>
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

      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[4, 10.5, 4]} />
        <meshBasicMaterial transparent opacity={0} color="red" depthWrite={false} />
      </mesh>

      <group scale={hovered ? 0.011 : 0.01}>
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