"use client"

import { contactOptions } from "@/constants/contactOptions"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
    const pinSectionRef = useRef<HTMLElement | null>(null)
    const marqueeRef = useRef<HTMLHeadingElement | null>(null)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    useGSAP(() => {
        if (!isMounted || !pinSectionRef.current || !marqueeRef.current) return

        let mm = gsap.matchMedia()

        mm.add("(min-width: 768px)", () => {
            gsap.to(marqueeRef.current, {
                x: "-50%",
                ease: "none",
                fontSize: 500,
                scrollTrigger: {
                    trigger: pinSectionRef.current,
                    start: "top top",
                    end: "+=1500", // Smoothed down the speed slightly
                    scrub: 1.5,
                    pin: true,
                    invalidateOnRefresh: true,
                },
            })
        })

        mm.add("(max-width: 767px)", () => {
            gsap.to(marqueeRef.current, {
                x: "-30%",
                ease: "none",
                scrollTrigger: {
                    trigger: pinSectionRef.current,
                    start: "top 80%",
                    end: "bottom top",
                    scrub: 1,
                },
            })
        })

        return () => mm.revert()
    }, { dependencies: [isMounted] })

    if (!isMounted) return <div className="min-h-screen bg-neutral-950" />

    return (
        <main className="bg-neutral-950 text-neutral-100 overflow-x-hidden select-none ">
            <section
                ref={pinSectionRef}
                className="relative overflow-hidden flex flex-col md:flex-row items-center min-h-screen py-24 md:py-0"
            >
                <div className="absolute inset-0 flex items-center pointer-events-none z-0 opacity-[0.03]">
                    <h1
                        ref={marqueeRef}
                        className="text-[25vh] md:text-[35vh] font-heading font-light text-nowrap text-white leading-none will-change-transform uppercase tracking-wider"
                    >
                        Bespoke Fitting • Handcrafted Elegance •
                    </h1>
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-6 space-y-8">
                        <div className="space-y-3">
                            <h3 className="text-4xl md:text-5xl font-heading font-light tracking-tight text-white leading-tight">
                                Let’s discuss your <br />perfect silhouette.
                            </h3>
                        </div>

                        <p className="text-neutral-400 text-base md:text-lg max-w-md leading-relaxed font-light">
                            Every bespoke piece begins with a conversation. Visit the studio or share your requirements for custom suits, designer blouses, and wedding ensembles.
                        </p>

                    </div>

                    {/* Right col */}
                    <div className="lg:col-span-6 w-full flex justify-end">
                        <div className="w-full max-w-xl p-8 md:p-10 rounded-sm bg-[#161614]/40 border border-white/5 backdrop-blur-md">
                            <span className="block text-xs font-mono text-[#8C8A85] uppercase tracking-widest mb-6">
                                / Get in touch
                            </span>
                            <div className="space-y-4">
                                {contactOptions.map((option, index) => (
                                    <motion.a
                                        key={index}
                                        href={option.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-4 rounded-sm border border-white/5 bg-[#0D0D0C]/30 cursor-pointer group"
                                        whileHover={{
                                            scale: 1.01,
                                            borderColor: 'rgba(212, 175, 55, 0.3)',
                                            backgroundColor: 'rgba(22, 22, 20, 0.6)'
                                        }}
                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                    >
                                        <div>
                                            <p className="text-sm font-mono text-[#8C8A85] group-hover:text-[#D4AF37] transition-colors duration-200">
                                                {option.name}
                                            </p>
                                            <p className="text-base text-[#F5F5F3] mt-0.5">
                                                {option.detail}
                                            </p>
                                        </div>

                                        <motion.div
                                            className="text-[#8C8A85] group-hover:text-[#D4AF37] transition-colors duration-200"
                                            variants={{
                                                initial: { x: 0, y: 0 },
                                                hover: { x: 3, y: -3 }
                                            }}
                                            whileHover="hover"
                                        >
                                            <ArrowUpRight size={18} strokeWidth={1.5} />
                                        </motion.div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Contact