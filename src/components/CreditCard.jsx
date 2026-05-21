import React, { useRef, useState } from 'react'
import { useGLTF, Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from '../theme';

const createCardMaterials = () => {
  const baseCardMat = new THREE.MeshStandardMaterial({
    color: THEME.secondaryGold,
    roughness: 0.1,
    metalness: 0.8,
  });

  const neonTextMat = new THREE.MeshStandardMaterial({
    color: THEME.primaryTeal,
    emissive: THEME.primaryTeal,
    emissiveIntensity: 2.5,
    toneMapped: false,
  });

  const goldChipMat = new THREE.MeshStandardMaterial({
    color: THEME.textDark,
    metalness: 1,
    roughness: 0.2,
  });

  return { baseCardMat, neonTextMat, goldChipMat };
};

const { baseCardMat, neonTextMat, goldChipMat } = createCardMaterials();

const CreditCard = ({ key, position, title, setActiveSection, idSection }) => {
  const groupRef = useRef();
  const rotationGroupRef = useRef();

  const { nodes } = useGLTF('/ccard2.glb')

  const [hovered, setHover] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useFrame(({ camera, clock }, delta) => {
    if (groupRef.current) {
      const distance = camera.position.distanceTo(groupRef.current.position);
      setShowLabel(distance < 15);
    }

    if (rotationGroupRef.current) {
      rotationGroupRef.current.rotation.y = clock.elapsedTime * 0.5;
    }
  });

  const TILT_ANGLE = Math.PI / 4;

  return (
    <group
      ref={groupRef}
      position={position}
      scale={hovered ? 1.1 : 1}
      dispose={null}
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
        <boxGeometry args={[6, 8, 6]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {showLabel && (
        <Html position={[0, 6, 0]} center zIndexRange={[100, 0]}>
          <div style={{
            background: showLabel ? THEME.secondaryGold : THEME.surfaceDark,
            color: showLabel ? THEME.textDark : THEME.primaryTeal,
            border: `1px solid ${showLabel ? THEME.secondaryGold : THEME.primaryTeal}`,
            boxShadow: `0 0 15px ${showLabel ? 'rgba(224, 170, 62, 0.6)' : 'rgba(78, 205, 196, 0.4)'}`, padding: '10px 20px',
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

      <group rotation={[0, 0, TILT_ANGLE]}>
        <group ref={rotationGroupRef} scale={0.01}>
          <group position={[0, 0, 10]}>

            <group material={baseCardMat}>
              <mesh geometry={nodes.d.geometry} position={[-124, 0, 0]} />
              <mesh geometry={nodes.Bank.geometry} position={[4, 0, 0]} />
              <mesh geometry={nodes.Platinum.geometry} position={[408, -265, -1]} />
            </group>
          </group>

          <group material={goldChipMat} position={[-321, 55, 1.5]}>
            <group position={[-63, 47, 0]}>
              <mesh geometry={nodes.Shape_0_6.geometry} position={[49.685, -9.067, 0]} />
            </group>
          </group>

          <group material={neonTextMat}>
            <mesh geometry={nodes.Black_Ring_1.geometry} position={[-1.245, 0.615, 5]} />
            <mesh geometry={nodes.Black_Ring_2.geometry} position={[-1.245, 0.615, 5]} />

            <group position={[398.755, 110.615, -1.5]} material={neonTextMat}>
              <mesh geometry={nodes.Shape_0.geometry} position={[45.292, -1.16, 0]} />
              <mesh geometry={nodes.Shape_1.geometry} position={[30.926, -9.927, 0]} />
              <mesh geometry={nodes.Shape_2.geometry} position={[16.518, -17.413, 0]} />
              <mesh geometry={nodes.Shape_3.geometry} position={[0.779, -25.948, 0]} />
            </group>

            <group position={[0, 0, -1]}>
              <group position={[0, 288, 0]}>
                <mesh geometry={nodes.Right_Text.geometry} rotation={[-Math.PI, 0, -Math.PI]} />
                <mesh geometry={nodes.Left_Text.geometry} rotation={[-Math.PI, 0, -Math.PI]} />
                <mesh geometry={nodes.Center_Text.geometry} rotation={[-Math.PI, 0, -Math.PI]} />
              </group>
              <group position={[369, -15, 0]}>
                <mesh geometry={nodes.Card_Divider_1.geometry} position={[-82, 142, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
                <mesh geometry={nodes.Card_Divider_2.geometry} position={[-82, 66, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
                <mesh geometry={nodes.Card_Divider_3.geometry} position={[-82, -13, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
              </group>
              <group position={[380, -208, 0]}>
                <mesh geometry={nodes.Ex_Date.geometry} position={[75, 0, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
                <mesh geometry={nodes.Date.geometry} position={[-56, 0, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
              </group>
              <group position={[393, -256, 0]}>
                <mesh geometry={nodes.Sec_Code.geometry} position={[46, 0, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
                <mesh geometry={nodes.No.geometry} position={[-56, 0, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
              </group>
              <group position={[40, 88, 1]}>
                <mesh geometry={nodes.Shape_0_5.geometry} rotation={[-Math.PI, 0, -Math.PI]} />
              </group>
              <mesh geometry={nodes.Magnetic_Stripe.geometry} position={[0, 228, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
              <mesh geometry={nodes.Card_No.geometry} position={[380, -22, 0]} rotation={[Math.PI, 0, -Math.PI]} />
              <mesh geometry={nodes.Eagle.geometry} position={[220, 136, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
              <mesh geometry={nodes.Name_Surname.geometry} position={[58, -138, 0]} rotation={[-Math.PI, 0, -Math.PI]} />
              <mesh geometry={nodes.Right_Side_Vertical_Text.geometry} position={[-478, 0, 0]} rotation={[-Math.PI, 0, -Math.PI / 2]} />
            </group>
          </group>

          {/* <mesh geometry={nodes.BG.geometry} material={baseCardMat} /> */}
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/ccard2.glb')

export default CreditCard;