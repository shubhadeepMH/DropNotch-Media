import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Results = () => {
    const counterRefs = useRef([]);

    useEffect(() => {
        const triggers = [];

        counterRefs.current.forEach((counter) => {
            if (!counter) return;
            const target = +counter.getAttribute('data-target');

            const trigger = ScrollTrigger.create({
                trigger: counter,
                start: 'top 90%',
                onEnter: () => {
                    gsap.to(counter, {
                        innerHTML: target,
                        duration: 2,
                        snap: { innerHTML: 1 },
                        ease: 'power2.out'
                    });
                },
                once: true
            });
            triggers.push(trigger);
        });

        return () => {
            triggers.forEach(t => t.kill());
        };
    }, []);

    return (
        <section id="results" className="results">
            <div className="section-header">
                <h2>THE <span className="neon-text">RESULTS</span></h2>
                <p className="tech-text">// PROVEN METRICS</p>
            </div>

            <div className="metrics-grid">
                <div className="metric-item">
                    <div className="metric-number">
                        <span className="counter" data-target="100" ref={el => counterRefs.current[0] = el}>0</span>K+
                    </div>
                    <div className="metric-label tech-text">Global Reach</div>
                </div>
                <div className="metric-item">
                    <div className="metric-number">
                        <span className="counter" data-target="25" ref={el => counterRefs.current[1] = el}>0</span>%
                    </div>
                    <div className="metric-label tech-text">Avg. Engagement</div>
                </div>
                <div className="metric-item">
                    <div className="metric-number">
                        <span className="counter" data-target="10" ref={el => counterRefs.current[2] = el}>0</span>x
                    </div>
                    <div className="metric-label tech-text">ROI Multiplier</div>
                </div>
            </div>
        </section>
    );
};

export default Results;
