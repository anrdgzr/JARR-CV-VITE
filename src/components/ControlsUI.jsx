import { useKeyboardControls } from '@react-three/drei';
import { THEME } from '../theme';

const KeyBlock = ({ active, label, wide }) => (
    <div style={{
        width: wide ? '140px' : '45px',
        height: '45px',
        backgroundColor: active ? (THEME?.alertOrange || '#FF6B35') : (THEME?.surfaceDark || 'rgba(26, 38, 57, 0.8)'),
        color: active ? '#FFF' : (THEME?.primaryTeal || '#4ECDC4'),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '8px',
        fontWeight: 'bold',
        fontFamily: 'sans-serif',
        border: `1px solid ${active ? (THEME?.alertOrange || '#FF6B35') : (THEME?.primaryTeal || '#4ECDC4')}`,
        boxShadow: active ? `0 0 15px ${THEME?.alertOrange || '#FF6B35'}` : 'none',
        transition: 'all 0.1s ease-in-out',
        margin: '4px'
    }}>
        {label}
    </div>
);

export default function ControlsUI() {
    const forward = useKeyboardControls((state) => state.forward);
    const backward = useKeyboardControls((state) => state.backward);
    const left = useKeyboardControls((state) => state.left);
    const right = useKeyboardControls((state) => state.right);
    const run = useKeyboardControls((state) => state.run);

    return (
        <div style={{
            position: 'absolute',
            bottom: '30px',
            left: '30px',
            zIndex: 100, 
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
        }}>
            <div style={{ display: 'flex' }}>
                <KeyBlock active={forward} label="W" />
            </div>
            <div style={{ display: 'flex' }}>
                <KeyBlock active={left} label="A" />
                <KeyBlock active={backward} label="S" />
                <KeyBlock active={right} label="D" />
            </div>
            <div style={{ display: 'flex', marginTop: '8px' }}>
                <KeyBlock active={run} label="SHIFT" wide={true} />
            </div>
        </div>
    );
}