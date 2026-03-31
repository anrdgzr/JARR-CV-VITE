import Player from './Player';
import Building from './Building';
import Skyscraper from './Skyscraper';
import MovingFloor from './MovingFloor';
import { PointerLockControls, Stars } from '@react-three/drei';
import { Suspense } from 'react';

export default function Scene({ setActiveSection }) {
  return (
    <>
        {/* Space lighting */}
        <ambientLight intensity={0.3} color="#ffffff" />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow color="#c2e0ff" />
        
        {/* Space Environment */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <PointerLockControls />
        <Player />

        <Suspense fallback={null}>
           <MovingFloor />
        </Suspense>

        <Skyscraper
            position={[6, 0, 0]}
            title="Frontend Architecture" 
            setActiveSection={setActiveSection}
        />

        <Building 
            position={[-6, 2.5, 0]} 
            title="Siemens PLC Integration (Java/Python)" 
            color="#4A90E2" 
            setActiveSection={setActiveSection}
        />
        
    </>
  );
}