import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function MobileLookControls({ activeSection }) {
    const { camera } = useThree();
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');

    useFrame(() => {
        if (activeSection) return;
        if (window.innerWidth > 768) return;

        if (window.cameraLookDelta && (window.cameraLookDelta.movementX !== 0 || window.cameraLookDelta.movementY !== 0)) {
            euler.setFromQuaternion(camera.quaternion);

            euler.y -= window.cameraLookDelta.movementX * 0.005;
            euler.x -= window.cameraLookDelta.movementY * 0.005;

            euler.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.x));

            camera.quaternion.setFromEuler(euler);

            window.cameraLookDelta.movementX = 0;
            window.cameraLookDelta.movementY = 0;
        }
    });

    return null;
}