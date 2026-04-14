import Player from './Player';

import { Stars } from '@react-three/drei';
import { Suspense, useMemo, useState } from 'react';

import MovingFloor from './MovingFloor';

import Skyscraper from './Skyscraper';
import DatabaseServer from './DatabaseServer';
import CreditCard from './CreditCard';
import Earth from './Earth';
import Crystal from './Crystal';
import DNA from './Dna';
import ShootingStars from './ShootingStars';
import MobileLookControls from './MobileLookControls';
import UI from './UI';
import EasterEgg from './EasterEgg';

export default function Scene({ setActiveSection, activeSection, language }) {
  const cvData = useMemo(() => [
    { 
      id: 'aboutMe', 
      type: 'crystal', 
      position: [0, 4, 0],
      title: 'About Me', 
      radius: 4 
    },
    { 
      id: 'database', 
      type: 'database', 
      position: [0, 0, -30],
      title: 'Data Analysis & Databases', 
      radius: 4
    },
    { 
      id: 'infrastructure', 
      type: 'infra', 
      position: [28.5, 3, -9.3],
      title: 'Infrastructure & Servers', 
      radius: 4 
    },
    { 
      id: 'ccard', 
      type: 'ecommerce', 
      position: [17.6, 5, 24.3],
      title: 'E-Commerce', 
      radius: 4
    },
    { 
      id: 'frontend', 
      type: 'skyscraper', 
      position: [-17.6, 3, 24.3],
      title: 'Frontend Architecture', 
      radius: 2.5 
    },
    { 
      id: 'backend', 
      type: 'building', 
      position: [-28.5, 0, -9.3],
      title: 'Siemens PLC Integration', 
      color: '#4A90E2',
      radius: 4 
    }
  ], []);

  const [eggFound, setEggFound] = useState(false);

  return (
    <>
      <color attach="background" args={[eggFound ? '#87CEEB' : '#0a0f19']} />
      
      {eggFound && (
        <>
          <ambientLight intensity={1.5} color="#ffffff" />
          <directionalLight position={[10, 30, 10]} intensity={2} color="#fffcf2" />
        </>
      )}
      
      {/* <EasterEgg onFound={() => setEggFound(true)} /> */}
      
      <ambientLight intensity={0.3} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow color="#c2e0ff" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ShootingStars />      
      
      <Player buildings={cvData} activeSection={activeSection} />
      <MobileLookControls activeSection={activeSection} />

      <Suspense fallback={null}>
        <MovingFloor buildings={cvData} />
      </Suspense>

      {cvData.map((section) => {
        if (section.type === 'skyscraper') {
          return <Skyscraper key={section.id} position={section.position} title={section.title} setActiveSection={setActiveSection} idSection={section.id} />;
        }
        if (section.type === 'building') {
          return <DNA key={section.id} position={section.position} title={section.title} color={section.color} setActiveSection={setActiveSection} idSection={section.id} />;
        }
        if (section.type === 'database') {
          return <DatabaseServer key={section.id} position={section.position} title={section.title} setActiveSection={setActiveSection} idSection={section.id} />;
        }
        if (section.type === 'ecommerce') {
          return <CreditCard key={section.id} position={section.position} title={section.title} setActiveSection={setActiveSection} idSection={section.id} />;
        }
        if (section.type === 'infra') {
          return <Earth key={section.id} position={section.position} title={section.title} setActiveSection={setActiveSection} idSection={section.id} />;
        }
        if (section.type === 'crystal') {
          return <Crystal key={section.id} position={section.position} title={section.title} setActiveSection={setActiveSection} idSection={section.id} />;
        }
        return null;
      })}
      
      <ShootingStars />      
    </>
  );
}