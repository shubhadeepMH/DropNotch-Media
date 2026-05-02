import React, { useEffect, useState } from 'react';

const Cursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        // Only run on non-touch devices
        if (window.matchMedia('(pointer: fine)').matches) {
            setIsPointer(true);
            
            const handleMouseMove = (e) => {
                setPosition({ x: e.clientX, y: e.clientY });
            };

            const handleMouseOver = (e) => {
                if (e.target.closest('.hover-target')) {
                    setIsHovering(true);
                } else {
                    setIsHovering(false);
                }
            };

            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseover', handleMouseOver);

            return () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseover', handleMouseOver);
            };
        }
    }, []);

    if (!isPointer) return null;

    return (
        <div 
            className={`cursor ${isHovering ? 'hover-active' : ''}`}
            style={{ left: `${position.x}px`, top: `${position.y}px` }}
        />
    );
};

export default Cursor;
