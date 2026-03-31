import './App.css'

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { KeyboardControls } from '@react-three/drei';
import Scene from './components/Scene';
import UI from './components/UI';

export default function App() {
  const [activeSection, setActiveSection] = useState(null);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      
      <UI activeSection={activeSection} setActiveSection={setActiveSection} />

      <KeyboardControls
        map={[
          { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
          { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
          { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
          { name: 'right', keys: ['ArrowRight', 'KeyD'] },
        ]}
      >
        <Canvas camera={{ position: [0, 2, 10], fov: 60 }}>
          <Scene setActiveSection={setActiveSection} />
        </Canvas>
      </KeyboardControls>
    </div>
  );
}