import './App.css'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

import { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { KeyboardControls, Loader } from '@react-three/drei';
import Scene from './components/Scene';
import UI from './components/UI';
import ControlsUI from './components/ControlsUI';

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'run', keys: ['Shift'] }, 
];

export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  const audioRef = useRef();

  const handleStartAudio = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play();
      audioRef.current.volume = 0.3;
    }
  };

  return (
    <div 
      style={{ width: '100vw', height: '100vh', position: 'relative' }}
      onPointerDown={handleStartAudio}
    >

      <UI activeSection={activeSection} setActiveSection={setActiveSection} />
      <audio ref={audioRef} src="/ambient-space.mp3" loop />
      <KeyboardControls map={keyboardMap}>
        <ControlsUI />

        <Canvas camera={{ position: [0, 2, 50], fov: 60 }}>
          <Scene setActiveSection={setActiveSection} />
          {/* <EffectComposer>
            <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
          </EffectComposer> */}
          <Loader />
        </Canvas>
      </KeyboardControls>
    </div>
  );
}