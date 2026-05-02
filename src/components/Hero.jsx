import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const bgRef = useRef(null);

    useEffect(() => {
        // Hero Entrance Animation (Gravity-defying)
        const heroTl = gsap.timeline();

        heroTl.to(titleRef.current, {
            y: '0%',
            duration: 1.5,
            ease: 'power4.out',
            delay: 0.2
        })
            .to(subtitleRef.current, {
                opacity: 1,
                y: -10,
                duration: 1,
                ease: 'power3.out'
            }, "-=1")
            .fromTo(bgRef.current, {
                rotateX: '70deg',
                scale: 1.2
            }, {
                rotateX: '60deg',
                scale: 1,
                duration: 2,
                ease: 'power2.out'
            }, "-=1.5");

        // Scroll-Triggered Parallax for Hero Background
        const parallaxTween = gsap.to(bgRef.current, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        return () => {
            heroTl.kill();
            if (parallaxTween.scrollTrigger) {
                parallaxTween.scrollTrigger.kill();
            }
            parallaxTween.kill();
        };
    }, []);

    return (
        <section className="hero" ref={heroRef}>
            <div className="hero-content">
                <div className="hero-text-wrapper">
                    <h1 className="hero-title" ref={titleRef}>
                        WE MAKE YOU <br /><span className="neon-text">VISIBLE</span>
                    </h1>
                </div>
                <p className="hero-subtitle" ref={subtitleRef}>Aggressive growth through elite influencer marketing.</p>
            </div>
            <div className="hero-bg-parallax" ref={bgRef}></div>
        </section>
    );
};

export default Hero;
