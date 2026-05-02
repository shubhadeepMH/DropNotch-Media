import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import hoverEffect from 'hover-effect';

gsap.registerPlugin(ScrollTrigger);

const Network = () => {
    const cardRefs = useRef([]);
    const imgContainer1Ref = useRef(null);
    const imgContainer2Ref = useRef(null);

    useEffect(() => {
        // 3D Tilt Effect on Cards (Scroll-Triggered Entrance)
        cardRefs.current.forEach((card) => {
            if (!card) return;
            
            const entranceTween = gsap.from(card, {
                y: 100,
                opacity: 0,
                rotationX: -15,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                }
            });

            // Interactive 3D Tilt on Mousemove
            const handleMouseMove = (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // max 10 deg tilt
                const rotateY = ((x - centerX) / centerX) * 10;
                
                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    duration: 0.5,
                    ease: 'power1.out',
                    transformPerspective: 1000
                });
            };

            const handleMouseLeave = () => {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.5,
                    ease: 'power1.out'
                });
            };

            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseleave', handleMouseLeave);

            // WebGL Clean up function
            return () => {
                card.removeEventListener('mousemove', handleMouseMove);
                card.removeEventListener('mouseleave', handleMouseLeave);
                if (entranceTween.scrollTrigger) {
                    entranceTween.scrollTrigger.kill();
                }
                entranceTween.kill();
            };
        });

        // WebGL Image Distortion Initialization
        let effect1, effect2;
        if (imgContainer1Ref.current) {
            effect1 = new hoverEffect({
                parent: imgContainer1Ref.current,
                intensity: 0.3,
                image1: '/assets/images/influencer_1_1777718150829.png',
                image2: '/assets/images/influencer_1_1777718150829.png',
                displacementImage: '/assets/images/displacement.png',
                imagesRatio: 4/3
            });
        }
        
        if (imgContainer2Ref.current) {
            effect2 = new hoverEffect({
                parent: imgContainer2Ref.current,
                intensity: 0.3,
                image1: '/assets/images/influencer_2_1777718165741.png',
                image2: '/assets/images/influencer_2_1777718165741.png',
                displacementImage: '/assets/images/displacement.png',
                imagesRatio: 4/3
            });
        }
        
    }, []);

    return (
        <section id="network" className="network">
            <div className="section-header">
                <h2>THE <span className="neon-text">NETWORK</span></h2>
                <p className="tech-text">// TOP TIER CREATORS</p>
            </div>
            
            <div className="grid-container">
                {/* Influencer Card 1 */}
                <div 
                    className="card tilt-card hover-target" 
                    ref={el => cardRefs.current[0] = el}
                >
                    <div className="img-container" ref={imgContainer1Ref}></div>
                    <div className="card-info">
                        <h3>KAIA // Z</h3>
                        <p className="tech-text">FASHION & STREETWEAR</p>
                        <div className="stats-reveal">
                            <span>REACH: 4.2M</span>
                            <span>ENGAGEMENT: 12%</span>
                        </div>
                    </div>
                </div>

                {/* Influencer Card 2 */}
                <div 
                    className="card tilt-card hover-target" 
                    ref={el => cardRefs.current[1] = el}
                >
                    <div className="img-container" ref={imgContainer2Ref}></div>
                    <div className="card-info">
                        <h3>JAX // V</h3>
                        <p className="tech-text">AVANT-GARDE & TECH</p>
                        <div className="stats-reveal">
                            <span>REACH: 3.8M</span>
                            <span>ENGAGEMENT: 15%</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Network;
