import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import SplineLoader from '@splinetool/loader';

export default function MovingFloor() {
  const floorRef = useRef();

  const spline = useLoader(SplineLoader, 'https://prod.spline.design/D52GOWSQ3v587vy9/scene.splinecode');

  useFrame(({ camera }) => {
    if (floorRef.current) {
      floorRef.current.position.x = camera.position.x;
      floorRef.current.position.z = camera.position.z;
    }
  });

  return (
    <group ref={floorRef} position={[0, -0.1, 0]}>
      {/* {spline && <primitive object={spline.scene} />} */}
      <primitive object={spline} />
    </group>
  );
}