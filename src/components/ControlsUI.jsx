import { useKeyboardControls } from '@react-three/drei';
import { THEME } from '../theme';
import { useEffect, useState } from 'react';

import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';

const KeyBlock = ({ active, label, wide, icon }) => (
    <div style={{
        width: wide ? '140px' : '45px',
        height: '45px',
        backgroundColor: active ? (THEME?.alertOrange || '#FF6B35') : (THEME?.surfaceDark || 'rgba(26, 38, 57, 0.8)'),
        color: active ? '#FFF' : (THEME?.primaryTeal || '#4ECDC4'),
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        borderRadius: '8px', fontWeight: 'bold', fontFamily: 'sans-serif',
        border: `1px solid ${active ? (THEME?.alertOrange || '#FF6B35') : (THEME?.primaryTeal || '#4ECDC4')}`,
        boxShadow: active ? `0 0 15px ${THEME?.alertOrange || '#FF6B35'}` : 'none',
        transition: 'all 0.1s ease-in-out', margin: '4px'
    }}>
        {icon}
    </div>
);

export default function ControlsUI({ language, setLanguage }) {
    const forward = useKeyboardControls((state) => state.forward);
    const backward = useKeyboardControls((state) => state.backward);
    const left = useKeyboardControls((state) => state.left);
    const right = useKeyboardControls((state) => state.right);
    const run = useKeyboardControls((state) => state.run);

    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <>
            <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 100 }}>
                <button onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
                    style={{
                        padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold',
                        backgroundColor: THEME.surfaceDark, color: THEME.primaryTeal,
                        border: `1px solid ${THEME.primaryTeal}`, cursor: 'pointer',
                        boxShadow: `0 0 10px rgba(78, 205, 196, 0.3)`
                    }}
                >
                    {language === 'es' ? 'ESP' : 'ENG'}
                </button>
            </div>

            {!isMobile && (
                <div style={{ position: 'absolute', bottom: '30px', left: '30px', zIndex: 100 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ display: 'flex' }}><KeyBlock active={forward} icon={<KeyboardArrowUpIcon />} /></div>
                        <div style={{ display: 'flex' }}>
                            <KeyBlock active={left} icon={<KeyboardArrowLeftIcon />} />
                            <KeyBlock active={backward} icon={<KeyboardArrowDownIcon />} />
                            <KeyBlock active={right} icon={<KeyboardArrowRightIcon />} />
                        </div>
                        <div style={{ display: 'flex', marginTop: '8px' }}>
                            <KeyBlock active={run} icon={<DirectionsRunIcon />} wide={true} />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}