import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';

const direction = new THREE.Vector3();
const frontVector = new THREE.Vector3();
const sideVector = new THREE.Vector3();
const speed = 5;

export default function Player() {
    const [, getKeys] = useKeyboardControls();

    useFrame((state, delta) => {
        const { forward, backward, left, right } = getKeys();

        frontVector.set(0, 0, Number(backward) - Number(forward));
        sideVector.set(Number(left) - Number(right), 0, 0);

        direction
            .subVectors(frontVector, sideVector)
            .normalize()
            .multiplyScalar(speed * delta)
            .applyEuler(state.camera.rotation);

        state.camera.position.x += direction.x;
        state.camera.position.z += direction.z;

        state.camera.position.y = 2;
    });

  return null;
}