'use client';

import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);
    const [isMouseDown, setIsMouseDown] = useState(false);

    useEffect(() => {
        const updatePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
            
            const target = e.target as HTMLElement;
            setIsPointer(
                window.getComputedStyle(target).cursor === 'pointer' ||
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') !== null ||
                target.closest('button') !== null
            );
        };

        const handleMouseDown = () => setIsMouseDown(true);
        const handleMouseUp = () => setIsMouseDown(false);

        window.addEventListener('mousemove', updatePosition);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', updatePosition);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    return (
        <div 
            className="fixed inset-0 pointer-events-none z-[9999] hidden md:block"
            aria-hidden="true"
        >
            {/* Main Cursor Dot */}
            <div 
                className={`fixed w-2 h-2 bg-[#F59E0B] rounded-full transition-transform duration-100 ease-out`}
                style={{ 
                    left: `${position.x}px`, 
                    top: `${position.y}px`,
                    transform: `translate(-50%, -50%) scale(${isMouseDown ? 0.8 : 1})`
                }}
            />
            
            {/* Outer Circle */}
            <div 
                className={`fixed w-8 h-8 border border-[#F59E0B]/30 rounded-full transition-all duration-300 ease-out`}
                style={{ 
                    left: `${position.x}px`, 
                    top: `${position.y}px`,
                    transform: `translate(-50%, -50%) scale(${isPointer ? 1.5 : 1})`,
                    opacity: isPointer ? 1 : 0.5,
                    backgroundColor: isPointer ? 'rgba(245, 158, 11, 0.05)' : 'transparent'
                }}
            />
        </div>
    );
};

export default CustomCursor;
