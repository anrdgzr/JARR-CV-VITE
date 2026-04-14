import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';

const direction = new THREE.Vector3();
const frontVector = new THREE.Vector3();
const sideVector = new THREE.Vector3();

const WALK_SPEED = 5;
const RUN_SPEED = 10;

export default function Player({ buildings = [], activeSection }) {
    const [, getKeys] = useKeyboardControls();

    useFrame((state, delta) => {
        if (activeSection) return;
        // const { forward, backward, left, right, run } = getKeys();

        const keys = getKeys();
        
        const mc = window.mobileControls || { forward: false, backward: false, left: false, right: false, run: false };

        const forward = keys.forward || mc.forward;
        const backward = keys.backward || mc.backward;
        const left = keys.left || mc.left;
        const right = keys.right || mc.right;
        const run = keys.run || mc.run;

        const currentSpeed = run ? RUN_SPEED : WALK_SPEED;

        frontVector.set(0, 0, Number(backward) - Number(forward));
        sideVector.set(Number(left) - Number(right), 0, 0);

        direction
            .subVectors(frontVector, sideVector)
            .normalize()
            .multiplyScalar(currentSpeed * delta)
            .applyEuler(state.camera.rotation);

        const nextX = state.camera.position.x + direction.x;
        const nextZ = state.camera.position.z + direction.z;

        let canMoveX = true;
        let canMoveZ = true;
        const playerRadius = 1.0;

        for (const b of buildings) {
            const bX = b.position[0];
            const bZ = b.position[2];
            const bRadius = b.radius || 4;

            const distNextX = Math.hypot(nextX - bX, state.camera.position.z - bZ);
            if (distNextX < (bRadius + playerRadius)) canMoveX = false;

            const distNextZ = Math.hypot(state.camera.position.x - bX, nextZ - bZ);
            if (distNextZ < (bRadius + playerRadius)) canMoveZ = false;
        }

        if (canMoveX) state.camera.position.x = nextX;
        if (canMoveZ) state.camera.position.z = nextZ;

        // state.camera.position.y = 2;
        
        const isMoving = (forward || backward || left || right) && (canMoveX || canMoveZ);

        if (isMoving) {
            const bobSpeed = run ? 15 : 10; 
            const bobHeight = run ? 0.3 : 0.15;
            
            state.camera.position.y = 2 + Math.sin(state.clock.elapsedTime * bobSpeed) * bobHeight;
        } else {
            state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2, 0.1);
        }
    });

  return null;
}