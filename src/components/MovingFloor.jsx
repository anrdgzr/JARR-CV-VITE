import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const SPACING = 2.4;
const GRID_SIZE = 9;
const FALLOFF_RADIUS = 7;

const NEON_ORANGE = new THREE.Color('#FF6B35');
const NEON_TEAL = new THREE.Color('#4ECDC4');
const BASE_EMISSIVE = new THREE.Color('#1a2639');

function Tile({ xOffset, zOffset, buildings }) {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame(({ camera }) => {
    if (!meshRef.current || !materialRef.current) return;

    const playerX = camera.position.x;
    const playerZ = camera.position.z;
    const centerGridX = Math.round(playerX / SPACING) * SPACING;
    const centerGridZ = Math.round(playerZ / SPACING) * SPACING;

    const tileWorldX = centerGridX + xOffset * SPACING;
    const tileWorldZ = centerGridZ + zOffset * SPACING;
    
    meshRef.current.position.x = tileWorldX;
    meshRef.current.position.z = tileWorldZ;

    let isInsideBuilding = false;
    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const distToBuilding = Math.hypot(tileWorldX - b.position[0], tileWorldZ - b.position[2]);
      if (distToBuilding < b.radius) {
        isInsideBuilding = true;
        break;
      }
    }

    const worldHash = Math.abs(Math.round(tileWorldX * 12.5 + tileWorldZ * 8.3)) % 10;
    const isOrange = worldHash > 7; 
    const isTeal = worldHash < 2;   
    const myNeonColor = isOrange ? NEON_ORANGE : (isTeal ? NEON_TEAL : NEON_TEAL);

    const dx = tileWorldX - playerX;
    const dz = tileWorldZ - playerZ;
    const distance = Math.sqrt(dx * dx + dz * dz);

    const lookDir = new THREE.Vector3();
    camera.getWorldDirection(lookDir);
    lookDir.y = 0; 
    lookDir.normalize();

    const tileDir = new THREE.Vector3(dx, 0, dz).normalize();
    const dotProduct = lookDir.dot(tileDir);
    
    const isHighlighted = dotProduct > 0.75 && distance > 1.5 && distance < FALLOFF_RADIUS;

    let targetY = -0.5;
    
    if (isInsideBuilding || distance > FALLOFF_RADIUS) {
        targetY = -10; 
    } else if (isHighlighted) {
        targetY = 0.2;
    }

    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.1);

    const targetOpacity = (distance > FALLOFF_RADIUS || isInsideBuilding) ? 0 : 0.85;
    materialRef.current.opacity = THREE.MathUtils.lerp(materialRef.current.opacity, targetOpacity, 0.1);
    
    const targetEmissive = (isHighlighted && (isOrange || isTeal)) ? myNeonColor : BASE_EMISSIVE;
    materialRef.current.emissive.lerp(targetEmissive, 0.1);
    materialRef.current.emissiveIntensity = isHighlighted ? 2.5 : 0.5;
  });

  return (
    <RoundedBox ref={meshRef} args={[1.7, 0.1, 1.7]} radius={0.1} smoothness={4}>
      <meshPhysicalMaterial
        ref={materialRef}
        color="#8fa3c2"
        roughness={0.15}
        metalness={0.6}
        transmission={0.4}
        transparent={true}
      />
    </RoundedBox>
  );
}

export default function MovingFloor({ buildings = [] }) {
  const tiles = useMemo(() => {
    const arr = [];
    const half = Math.floor(GRID_SIZE / 2);
    
    for (let x = -half; x <= half; x++) {
      for (let z = -half; z <= half; z++) {
        arr.push(<Tile key={`${x}-${z}`} xOffset={x} zOffset={z} buildings={buildings} />);
      }
    }
    return arr;
  }, [buildings]);

  return <group>{tiles}</group>;
}