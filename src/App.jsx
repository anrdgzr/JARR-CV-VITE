import './App.css'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { KeyboardControls, Loader, PointerLockControls } from '@react-three/drei';
import Scene from './components/Scene';
import UI from './components/UI';
import ControlsUI from './components/ControlsUI';
import WelcomeScreen from './components/WelcomeScreen';
import IntroCinematic from './components/IntroCinematic';
import MobileTouchOverlay from './components/MobileTouchOverlay';

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'run', keys: ['Shift'] },
];

window.mobileControls = { forward: false, backward: false, left: false, right: false, run: false };

export default function App() {
  const [gameState, setGameState] = useState('welcome');
  const [activeSection, setActiveSection] = useState(null);
  const [language, setLanguage] = useState('en');
  const [isMobile, setIsMobile] = useState(false);

  const ambientAudio = useRef(new Audio('/ambient-space.mp3'));

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const startIntro = () => {
    setGameState('intro');
  };

  const startGameplay = () => {
    setGameState('playing');
    ambientAudio.current.loop = true;
    ambientAudio.current.volume = 0.3;

    const playPromise = ambientAudio.current.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => { });
    }
  };

  return (
    <KeyboardControls map={!activeSection ? keyboardMap : []}>
      <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>

        {gameState === 'welcome' && <WelcomeScreen onEnter={startIntro} />}

        {gameState === 'playing' && (
          <>
            <ControlsUI language={language} setLanguage={setLanguage} />
            <UI activeSection={activeSection} setActiveSection={setActiveSection} language={language} />
            {isMobile && !activeSection && <MobileTouchOverlay />}
          </>
        )}

        {(gameState === 'intro' || gameState === 'playing') && (
          <Canvas camera={{ position: [0, 2, 15], fov: 60 }}>
            {gameState === 'intro' && <IntroCinematic onComplete={startGameplay} />}
            <Scene language={language} setActiveSection={setActiveSection} />
            <Loader />
            {gameState === 'playing' && <PointerLockControls makeDefault />}
          </Canvas>
        )}

      </div>
    </KeyboardControls>
  );
}