import React, { useState, useEffect } from 'react';

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`glass-nav ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <div className="logo">DROP<span>NOTCH MEDIA</span></div>
                <nav className="nav-links">
                    <a href="#network" className="hover-target">The Network</a>
                    <a href="#results" className="hover-target">The Results</a>
                </nav>
                <a href="#contact" className="btn pulse-btn hover-target">Start Campaign</a>
            </div>
        </header>
    );
};

export default Navigation;
