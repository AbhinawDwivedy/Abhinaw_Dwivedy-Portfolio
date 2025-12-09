import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useWindowStore from '#store/window';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(Draggable);

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { windows, focusWindow } = useWindowStore();
        const { isOpen, zIndex } = windows[windowKey];
        const ref = useRef(null);
        const [hasAnimated, setHasAnimated] = useState(false);

        // Handle opening animation
        useEffect(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            if (!hasAnimated) {
                gsap.fromTo(
                    el,
                    { scale: 0.8, opacity: 0, y: 40 },
                    { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
                );
                setHasAnimated(true);
            }
        }, [isOpen, hasAnimated]);

        // Reset animation state when closing
        useEffect(() => {
            if (!isOpen) {
                setHasAnimated(false);
            }
        }, [isOpen]);

        // Draggable setup
        useEffect(() => {
            const el = ref.current;
            if (!el || !isOpen) return;
            
            const [instance] = Draggable.create(el, {
                onPress: () => focusWindow(windowKey),
            });
            
            return () => {
                if (instance) instance.kill();
            };
        }, [isOpen, windowKey, focusWindow]);

        // Display toggle with layout effect
        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            el.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        return (
            <section
                id={windowKey}
                ref={ref}
                style={{ zIndex, display: isOpen ? "block" : "none" }}
                className='absolute'
            >
                <Component {...props} />
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;
    return Wrapped;
};

export default WindowWrapper;
