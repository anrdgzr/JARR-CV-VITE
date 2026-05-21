import React, { useEffect } from 'react';

export default function MobileTouchOverlay() {
    useEffect(() => {
        window.mobileControls = window.mobileControls || { forward: false, backward: false, left: false, right: false, run: false };
        window.cameraLookDelta = { movementX: 0, movementY: 0 };

        let leftPointerId = null;
        let rightPointerId = null;
        let leftStartX = 0;
        let leftStartY = 0;
        let rightLastX = 0;
        let rightLastY = 0;

        const handleTouchStart = (e) => {
            for (let i = 0; i < e.changedTouches.length; i++) {
                const touch = e.changedTouches[i];
                if (touch.clientX < window.innerWidth / 2) {
                    leftPointerId = touch.identifier;
                    leftStartX = touch.clientX;
                    leftStartY = touch.clientY;
                } else {
                    rightPointerId = touch.identifier;
                    rightLastX = touch.clientX;
                    rightLastY = touch.clientY;
                }
            }
        };

        const handleTouchMove = (e) => {
            e.preventDefault();

            for (let i = 0; i < e.changedTouches.length; i++) {
                const touch = e.changedTouches[i];

                if (touch.identifier === leftPointerId) {
                    const deltaX = touch.clientX - leftStartX;
                    const deltaY = touch.clientY - leftStartY;
                    window.mobileControls.forward = deltaY < -20;
                    window.mobileControls.backward = deltaY > 20;
                    window.mobileControls.left = deltaX < -20;
                    window.mobileControls.right = deltaX > 20;
                    window.mobileControls.run = deltaY < -60;
                }
                if (touch.identifier === rightPointerId) {
                    window.cameraLookDelta.movementX = touch.clientX - rightLastX;
                    window.cameraLookDelta.movementY = touch.clientY - rightLastY;
                    rightLastX = touch.clientX;
                    rightLastY = touch.clientY;
                }
            }
        };

        const handleTouchEnd = (e) => {
            for (let i = 0; i < e.changedTouches.length; i++) {
                const touch = e.changedTouches[i];
                if (touch.identifier === leftPointerId) {
                    leftPointerId = null;
                    window.mobileControls = { forward: false, backward: false, left: false, right: false, run: false };
                }
                if (touch.identifier === rightPointerId) {
                    rightPointerId = null;
                    window.cameraLookDelta = { movementX: 0, movementY: 0 };
                }
            }
        };

        const overlay = document.getElementById('mobile-touch-overlay');
        if (overlay) {
            overlay.addEventListener('touchstart', handleTouchStart, { passive: false });
            overlay.addEventListener('touchmove', handleTouchMove, { passive: false });
            overlay.addEventListener('touchend', handleTouchEnd);
            overlay.addEventListener('touchcancel', handleTouchEnd);
        }

        return () => {
            if (overlay) {
                overlay.removeEventListener('touchstart', handleTouchStart);
                overlay.removeEventListener('touchmove', handleTouchMove);
                overlay.removeEventListener('touchend', handleTouchEnd);
                overlay.removeEventListener('touchcancel', handleTouchEnd);
            }
        };
    }, []);

    return (
        <div
            id="mobile-touch-overlay"
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 10,
                touchAction: 'none'
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    bottom: '80px',
                    left: '70px',
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.25)',
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(2px)',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, 0)',
                    boxShadow: '0 0 20px rgba(255,255,255,0.08)'
                }}
            />

            <div
                style={{
                    position: 'absolute',
                    bottom: '115px',
                    left: '70px',
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.12)',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, 0)'
                }}
            />
        </div>
    );
}