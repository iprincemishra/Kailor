"use client"

import Section from "../ui/section";
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

export default function Hero() {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
            }
        }
    }

    const fadeUpVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 70,
                damping: 15
            }
        }
    }

    const visualVariants = {
        hidden: { opacity: 0, scale: 0.95, x: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 50,
                damping: 15,
                delay: 0.4
            }
        }
    }

    return (
        <Section
            id="home"
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 lg:px-16 bg-neutral-950 text-white "
        >
            <div className="absolute top-0 right-0  h-125 w-125 rounded-full bg-amber-500/5 blur-[120px]" />
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
            >
                {/* LEFT COLUMN: Service-focused details */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                    <motion.span
                        variants={fadeUpVariants}
                        className="inline-flex self-start rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs lg:text-sm text-neutral-400 backdrop-blur-md shadow-sm"
                    >
                        🪡 Bespoke Ladies' Stitching & Tailoring
                    </motion.span>

                    <motion.h1
                        variants={fadeUpVariants}
                        className="mt-6 font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-linear-to-b from-white via-white to-neutral-400"
                    >
                        Flawless Fits.
                        <br />
                        Custom Designed.
                    </motion.h1>

                    <motion.p
                        variants={fadeUpVariants}
                        className="mt-6 max-w-xl text-sm lg:text-lg lg:leading-8 leading-5.5 text-neutral-400"
                    >
                        Specialized custom dressmaking services for women. From intricate designer blouses
                        and perfectly contoured boutique suits to custom ethnic wear tailored flawlessly
                        to your unique measurements.
                    </motion.p>

                    {/* Quick highlight tags for clear services explanation */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="mt-6 flex flex-wrap gap-2 font-mono text-neutral-400"
                    >
                        <span className="bg-white/5 border text-xs lg:text-sm border-white/10 px-3 py-1 rounded-full">Designer Blouses</span>
                        <span className="bg-white/5 border text-xs lg:text-sm border-white/10 px-3 py-1 rounded-full">Anarkalis & Salwar Suits</span>
                        <span className="bg-white/5 border text-xs lg:text-sm border-white/10 px-3 py-1 rounded-full">Custom Lehengas</span>
                    </motion.div>

                    <motion.div
                        variants={fadeUpVariants}
                        className="mt-10 flex flex-wrap gap-4"
                    >
                        <motion.button
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="group cursor-pointer flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-black font-medium shadow-md transition-shadow hover:shadow-xl"
                        >
                            Book Styling Consultation
                            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-7 py-3.5 font-medium backdrop-blur-sm transition-colors hover:bg-white/10"
                        >
                            Explore Design Portfolio
                        </motion.button>
                    </motion.div>
                </div>

                {/* RIGHT COLUMN: Custom design process images */}
                <motion.div
                    variants={visualVariants}
                    className="lg:col-span-5 relative hidden lg:flex items-center justify-center h-137.5"
                >
                    {/* Main image showing custom design work */}
                    <div className="relative w-full h-120 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 group">
                        <img
                            src="https://plus.unsplash.com/premium_photo-1661963606252-c66607e5a12f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Custom women's tailoring design process"
                            className="w-full h-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-6 left-6 right-6 backdrop-blur-md bg-black/60 border border-white/10 p-4 rounded-xl flex justify-between items-center">
                            <div>
                                <p className="text-xs text-neutral-400 uppercase tracking-widest">Boutique Service</p>
                                <p className="text-sm font-medium mt-0.5">Custom Measurements Setup</p>
                            </div>
                            <span className="text-xs font-mono border border-white/20 px-2 py-1 rounded text-amber-400">Premium Fit</span>
                        </div>
                    </div>

                    {/* Overlapping thumbnail showing close up stitching/details */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-4 -left-16   w-48 h-56 rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 hidden xl:block"
                    >
                        <img
                            src="https://plus.unsplash.com/premium_photo-1676751758731-6c0b1bdc57b0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Detailed embroidery and stitching on custom blouse"
                            className="w-full h-full object-cover opacity-90"
                        />
                    </motion.div>
                </motion.div>
            </motion.div>
        </Section >
    )
}