import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';

export default function MobileLookControls({ activeSection }) {
    const { gl, camera } = useThree();

    useEffect(() => {
        if (window.innerWidth > 768) return;

        let isDragging = false;
        let previousX = 0;
        let previousY = 0;

        const onTouchStart = (e) => {
            if (activeSection) return;
            if (e.touches.length > 1) return; 
            isDragging = true;
            previousX = e.touches[0].clientX;
            previousY = e.touches[0].clientY;
        };

        const onTouchMove = (e) => {
            if (!isDragging) return;

            const deltaX = e.touches[0].clientX - previousX;
            const deltaY = e.touches[0].clientY - previousY;
            
            camera.rotation.order = 'YXZ';
            
            camera.rotation.y -= deltaX * 0.005;
            camera.rotation.x -= deltaY * 0.005;
            
            camera.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, camera.rotation.x));

            previousX = e.touches[0].clientX;
            previousY = e.touches[0].clientY;
        };

        const onTouchEnd = () => {
            isDragging = false;
        };

        gl.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
        gl.domElement.addEventListener('touchmove', onTouchMove, { passive: true });
        gl.domElement.addEventListener('touchend', onTouchEnd);

        return () => {
            gl.domElement.removeEventListener('touchstart', onTouchStart);
            gl.domElement.removeEventListener('touchmove', onTouchMove);
            gl.domElement.removeEventListener('touchend', onTouchEnd);
        };
    }, [gl, camera]);

    return null;
}