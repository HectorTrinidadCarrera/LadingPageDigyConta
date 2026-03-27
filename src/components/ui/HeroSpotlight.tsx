"use client";
import React, { useEffect } from "react";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";

export const HeroSpotlight = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Añadimos suavizado (spring) para un movimiento más premium
    const smoothX = useSpring(mouseX, { damping: 50, stiffness: 300 });
    const smoothY = useSpring(mouseY, { damping: 50, stiffness: 300 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    const background = useMotionTemplate`radial-gradient(650px at ${smoothX}px ${smoothY}px, rgba(59, 130, 246, 0.12), transparent 80%)`;

    return (
        <motion.div
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            style={{ background }}
        />
    );
};

export default HeroSpotlight;
