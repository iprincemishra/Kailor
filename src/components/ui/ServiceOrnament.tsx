"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);

const ServiceOrnament = () => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const pathMainRef = useRef<SVGPathElement | null>(null);
    const pathSoftRef = useRef<SVGPathElement | null>(null);
    const glowRef = useRef<HTMLDivElement | null>(null);
    const beadRef = useRef<HTMLDivElement | null>(null);
    const dot1Ref = useRef<HTMLDivElement | null>(null);
    const dot2Ref = useRef<HTMLDivElement | null>(null);
    const dot3Ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            const setupDraw = (path: SVGPathElement | null, duration = 1.8, delay = 0) => {
                if (!path) return;
                const length = path.getTotalLength();

                gsap.set(path, {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                    opacity: 0,
                });

                gsap.to(path, {
                    strokeDashoffset: 0,
                    opacity: 1,
                    duration,
                    delay,
                    ease: "power3.out",
                });
            };

            setupDraw(pathMainRef.current, 1.8, 0);
            setupDraw(pathSoftRef.current, 2.2, 0.15);

            gsap.fromTo(
                glowRef.current,
                { opacity: 0.18, scale: 0.9 },
                {
                    opacity: 0.32,
                    scale: 1.08,
                    duration: 2.8,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                }
            );

            if (!prefersReducedMotion && pathMainRef.current && beadRef.current) {
                gsap.set(beadRef.current, { opacity: 1 });

                gsap.to(beadRef.current, {
                    duration: 4.2,
                    repeat: -1,
                    ease: "none",
                    motionPath: {
                        path: pathMainRef.current,
                        align: pathMainRef.current,
                        autoRotate: false,
                        alignOrigin: [0.5, 0.5],
                    },
                });
            }

            const float = (
                el: HTMLDivElement | null,
                x: number,
                y: number,
                duration: number,
                delay = 0
            ) => {
                if (!el) return;
                gsap.to(el, {
                    x,
                    y,
                    duration,
                    delay,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            };

            float(dot1Ref.current, 10, -14, 2.6);
            float(dot2Ref.current, -8, 12, 3.2, 0.2);
            float(dot3Ref.current, 12, -10, 2.9, 0.35);

            if (wrapperRef.current && !prefersReducedMotion) {
                const handleMove = (e: MouseEvent) => {
                    const rect = wrapperRef.current?.getBoundingClientRect();
                    if (!rect) return;

                    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
                    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;

                    gsap.to(wrapperRef.current, {
                        x: x * 16,
                        y: y * 16,
                        duration: 0.8,
                        ease: "power3.out",
                    });
                };

                const handleLeave = () => {
                    gsap.to(wrapperRef.current, {
                        x: 0,
                        y: 0,
                        duration: 0.9,
                        ease: "power3.out",
                    });
                };

                const card = wrapperRef.current.parentElement;
                card?.addEventListener("mousemove", handleMove);
                card?.addEventListener("mouseleave", handleLeave);

                return () => {
                    card?.removeEventListener("mousemove", handleMove);
                    card?.removeEventListener("mouseleave", handleLeave);
                };
            }
        }, wrapperRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={wrapperRef}
            className="pointer-events-none absolute inset-0 z-1 hidden lg:block"
            aria-hidden="true"
        >
            <div
                ref={glowRef}
                className="absolute left-[47%] top-1/2 h-90 w-90 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(212,175,55,0.05)_35%,rgba(212,175,55,0)_72%)] blur-2xl"
            />

            <svg
                className="absolute left-[48%] top-1/2 h-95 w-[320px] -translate-x-1/2 -translate-y-1/2 overflow-visible"
                viewBox="0 0 220 280"
                fill="none"
            >
                <path
                    ref={pathSoftRef}
                    d="M24 232C64 184 90 154 126 136C154 122 167 90 190 54"
                    stroke="rgba(212,175,55,0.22)"
                    strokeWidth="1"
                    strokeLinecap="round"
                />
                <path
                    ref={pathMainRef}
                    d="M20 220C60 170 80 130 120 120C160 110 150 60 200 40"
                    stroke="#D4AF37"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.78"
                />
            </svg>

            <div
                ref={beadRef}
                className="absolute left-0 top-0 h-3 w-3 rounded-full bg-[#D4AF37] opacity-0 shadow-[0_0_18px_rgba(212,175,55,0.7)]"
            />

            <div
                ref={dot1Ref}
                className="absolute left-[44%] top-[38%] h-2.5 w-2.5 rounded-full bg-[#D4AF37]/80 shadow-[0_0_18px_rgba(212,175,55,0.55)]"
            />
            <div
                ref={dot2Ref}
                className="absolute left-[50%] top-[52%] h-2 w-2 rounded-full bg-[#D4AF37]/65 shadow-[0_0_16px_rgba(212,175,55,0.45)]"
            />
            <div
                ref={dot3Ref}
                className="absolute left-[47%] top-[66%] h-3 w-3 rounded-full bg-[#D4AF37]/75 shadow-[0_0_22px_rgba(212,175,55,0.5)]"
            />

            <div className="absolute left-[45%] top-[42%] h-px w-24 rotate-[-18deg] bg-linear-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
            <div className="absolute left-[47%] top-[60%] h-px w-16 rotate-22 bg-linear-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        </div>
    );
};

export default ServiceOrnament;