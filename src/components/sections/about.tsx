"use client"

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import Section from "../ui/section";

export default function About() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Transform scroll progress to rotation and scale
    const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

    return (
        <Section className="min-h-screen">

            <div ref={containerRef} > {/* Tall container for scroll space */}
                <motion.div
                    style={{ scale }}
                    className="sticky top-1/2 h-64 w-96 bg-blue-500 rounded-xl"
                />
            </div>
        </Section>
    );
};   