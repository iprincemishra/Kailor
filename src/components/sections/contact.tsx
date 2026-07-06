"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef, useEffect, useState } from "react"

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

                        <div className="pt-4 space-y-1">
                            <span className="block text-xs font-mono text-neutral-500 uppercase tracking-widest">The Atelier Email</span>
                            <a href="mailto:appointments@tailorstudio.com" className="inline-block text-xl md:text-2xl font-light text-white hover:text-neutral-400 transition-colors duration-300 border-b border-neutral-800 pb-1">
                                @gmail.com
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="lg:col-span-6 w-full flex justify-end">
                        <div className="w-full max-w-xl p-8 md:p-10 rounded-sm bg-neutral-900/30 border border-white/5 backdrop-blur-md">
                            <span className="block text-xs font-mono text-neutral-500 uppercase tracking-widest mb-6">/ Request An Appointment</span>

                            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full px-0 py-3 bg-transparent border-b border-neutral-800 focus:outline-none focus:border-white text-white transition-colors text-sm font-light"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            className="w-full px-0 py-3 bg-transparent border-b border-neutral-800 focus:outline-none focus:border-white text-white transition-colors text-sm font-light"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <select
                                        className="w-full px-0 py-3 bg-transparent border-b border-neutral-800 focus:outline-none focus:border-white text-neutral-400 focus:text-white transition-colors text-sm font-light appearance-none cursor-pointer"
                                        defaultValue=""
                                    >
                                        <option value="" disabled hidden>Select Garment Focus</option>
                                        <option value="blouse" className="bg-neutral-900 text-white">Designer Blouse Customization</option>
                                        <option value="suit" className="bg-neutral-900 text-white">Ladies' Custom Suit / Coordinates</option>
                                        <option value="ethnic" className="bg-neutral-900 text-white">Bespoke Lehenga / Festive Wear</option>
                                        <option value="other" className="bg-neutral-900 text-white">Other Custom Dressmaking</option>
                                    </select>
                                </div>

                                <div>
                                    <textarea
                                        rows={4}
                                        placeholder="Describe your design choices, fabric preferences, or dynamic measurements..."
                                        className="w-full px-0 py-3 bg-transparent border-b border-neutral-800 focus:outline-none focus:border-white text-white transition-colors text-sm font-light resize-none h-24"
                                    ></textarea>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full py-4 font-medium rounded-full bg-white text-black text-xs uppercase tracking-widest hover:bg-neutral-200 active:scale-[0.99] transition-all cursor-pointer"
                                    >
                                        Submit Atelier Request
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </section>
        </main>
    )
}

export default Contact