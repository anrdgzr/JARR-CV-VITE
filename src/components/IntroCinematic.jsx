import React, { useState, useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const IntroCinematic = ({ onComplete }) => {
    const { camera } = useThree();
    const [phase, setPhase] = useState('falling');
    const [blinkOpacity, setBlinkOpacity] = useState(0);

    const fallAudio = useRef(new Audio('/ambient-space.mp3'));
    const impactAudio = useRef(new Audio('/ambient-space.mp3'));

    useEffect(() => {
        camera.position.set(0, 150, 15);
        camera.rotation.order = 'YXZ';

        camera.rotation.set(-Math.PI / 2, 0, 0);

        fallAudio.current.volume = 0.5;
        const playPromise = fallAudio.current.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {});
        }
        
        return () => {
            fallAudio.current.pause();
            impactAudio.current.pause();
        };
    }, [camera]);

    useFrame((state, delta) => {
        if (phase === 'falling') {
            camera.position.y -= 250 * delta; 

            camera.rotation.set(-Math.PI / 2, 0, 0);

            if (camera.position.y <= 2) {
                camera.position.y = 2;
                setPhase('impact');
            }
        }

        if (phase === 'impact') {
            fallAudio.current.pause();
            impactAudio.current.volume = 0.8;
            
            const playPromise = impactAudio.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {});
            }
            
            setBlinkOpacity(1);
            setPhase('blinking');

            setTimeout(() => setBlinkOpacity(0.2), 300);
            setTimeout(() => setBlinkOpacity(1), 500);
            setTimeout(() => setBlinkOpacity(0), 1000);
            
            setTimeout(() => {
                setPhase('done');
                onComplete();
            }, 1500);
        }

        if (phase === 'blinking') {
            camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, 0, delta * 3);
        }
    });

    if (phase === 'done') return null;

    return (
        <Html fullscreen zIndexRange={[100, 0]}>
            <div style={{
                width: '100vw', height: '100vh',
                backgroundColor: 'black',
                opacity: blinkOpacity,
                transition: 'opacity 0.2s ease-in-out',
                pointerEvents: 'none'
            }} />
        </Html>
    );
}

export default IntroCinematic;