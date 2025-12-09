import React from 'react'
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const FONT_WEIGHTS = {
    subtitle: { min: 100, max: 400, default: 100 },
    title: { min: 400, max: 900, default: 400 }
}

const setupTextHover = (container, type) => {
    if (!container) return () => {};
    
    const letters = container.querySelectorAll("span");
    const { min, max, default: base } = FONT_WEIGHTS[type];
    
    const animateLetter = (letter, weight, duration = 0.25) => {
        return gsap.to(letter, { duration, ease: "power2.out", fontVariationSettings: `'wght' ${weight}` });
    };
    
    const handleMouseMove = (e) => {
        const { left } = container.getBoundingClientRect();
        const mouseX = e.clientX - left;
        letters.forEach((letter) => {
            const { left: l, width: w } = letter.getBoundingClientRect();
            const distance = Math.abs(mouseX - (l - left + w / 2));
            const intensity = Math.exp(-(distance ** 2) / 10000);
            animateLetter(letter, min + (max - min) * intensity);
        });
    };
    
    const handleMouseEnter = () => {
        container.addEventListener("mousemove", handleMouseMove);
    };
    
    const handleMouseLeave = () => {
        letters.forEach((letter) => animateLetter(letter, base, 0.3));
        container.removeEventListener("mousemove", handleMouseMove);
    };
    
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
        container.removeEventListener("mousemove", handleMouseMove);
    };
};

const renderText = (text, className, baseWeight = 400) => {
    return [...text].map((char, i) => (
        <span key={i} className={className} style={{
            fontVariationSettings: `'wght' ${baseWeight}`
        }}>
            {char === " " ? "\u00A0" : char}
        </span>
    ));
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    
    useGSAP(() => {
        const titleCleanup = setupTextHover(titleRef.current, "title");
        const subtitleCleanup = setupTextHover(subtitleRef.current, "subtitle");
        
        return () => {
            titleCleanup?.();
            subtitleCleanup?.();
        };
    });
    
    return (
        <section id="welcome">
            <p ref={subtitleRef}>{renderText("Hola! I'm Abhinaw! Welcome to my ", "text-3xl font-georama", 100)}</p>
            <h1 ref={titleRef} className='mt-7'>{renderText("portfolio", "text-9xl italic font-georama")}</h1>
            <div className='small-screen'>
                <p>This Portfolio is designed for desktop/tablet screens only.</p>
            </div>
            {/* Desktop icons moved to separate component to avoid being affected by #welcome centering */}
        </section>
    );
};

export default Welcome;
