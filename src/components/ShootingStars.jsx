import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Star = ({ delay }) => {
    const groupRef = useRef();
    const materialRef = useRef();

    const state = useRef({
        active: false,
        progress: 0,
        start: new THREE.Vector3(),
        end: new THREE.Vector3(),
        timer: delay, 
    });

    useFrame((_, delta) => {
        if (!state.current.active) {
            state.current.timer -= delta;
            
            if (state.current.timer <= 0) {
                state.current.active = true;
                state.current.progress = 0;

                const startPhi = Math.random() * Math.PI * 0.4; 
                const startTheta = Math.random() * Math.PI * 2;
                state.current.start.setFromSphericalCoords(250, startPhi, startTheta);

                const endPhi = Math.random() * Math.PI * 0.4;
                const endTheta = startTheta + Math.PI + (Math.random() - 0.5); 
                state.current.end.setFromSphericalCoords(250, endPhi, endTheta);

                groupRef.current.position.copy(state.current.start);
                groupRef.current.lookAt(state.current.end);

                state.current.timer = 45 + Math.random() * 30;
            }
        } else {
            state.current.progress += delta * 0.4;

            if (state.current.progress >= 1) {
                state.current.active = false;
                materialRef.current.opacity = 0;
            } else {
                groupRef.current.position.lerpVectors(state.current.start, state.current.end, state.current.progress);
                materialRef.current.opacity = Math.sin(state.current.progress * Math.PI);
            }
        }
    });

    return (
        <group ref={groupRef} position={[0, -1000, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.05, 40, 4]} />
                <meshBasicMaterial 
                    ref={materialRef} 
                    color="#ffffff" 
                    transparent 
                    opacity={0} 
                    depthWrite={false}
                />
            </mesh>
        </group>
    );
};

export default function ShootingStars() {
    return (
        <group>
            <Star delay={5} />
            <Star delay={10} />
            <Star delay={20} />
        </group>
    );
}