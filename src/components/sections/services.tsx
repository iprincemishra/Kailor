"use client"

import { SERVICES } from "@/constants/services"
import { motion } from "framer-motion"
import Divider from "../ui/divider"
import { ArrowUpRight } from "lucide-react";

const Services = () => {


    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.16,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    return (
        <section className='min-h-screen bg-black '>
            <Divider mainColor="#161614" fillColor="#000" />
            <div className="flex items-center py-10 flex-col  lg:pt-10">
                <h1 className="text-[#D4AF37] text-6xl font-heading flex items-center gap-10">
                    <div className="w-10 h-0.5 lg:w-20 bg-[#D4AF37] rounded-xl lg:mt-4" />
                    Services
                    <div className="w-10 h-0.5 lg:w-20 bg-[#D4AF37] rounded-xl lg:mt-4" />
                </h1>
            </div>
            <div className="mx-auto flex max-w-7xl flex-col gap-6 pb-10 px-8">
                {SERVICES.map((service, index) => {
                    return (
                        <motion.article
                            key={service.id}
                            custom={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            whileHover={{ y: -4 }}
                            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/9 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-sm"
                        >
                            <div className="absolute inset-0 bg-linear-to-br from-white/4 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                            <div className="grid items-center gap-8 p-5 sm:p-6 md:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
                                {/* Left */}
                                <div className="relative z-10 flex flex-col">
                                    <div className="mb-5 flex items-center gap-3">
                                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#D4AF37]">
                                            Service
                                        </span>
                                    </div>
                                    <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                                        {service.title}
                                    </h2>
                                    <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-400 sm:text-base sm:leading-7">
                                        {service.description}
                                    </p>
                                    <a
                                        href="https://wa.me/919592708533"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <motion.button
                                            whileHover={{ x: 4 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white px-5 py-3 text-sm font-medium text-black transition-colors duration-300 hover:bg-neutral-200 cursor-pointer"
                                        >
                                            Get in touch
                                            <ArrowUpRight size={16} />
                                        </motion.button>
                                    </a>
                                </div>

                                {/* Right */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.45 }}
                                    className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 border-l borwh"
                                >
                                    <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/35 via-black/10 to-transparent" />

                                    <img
                                        src={service.imageUrl}
                                        alt={service.title}
                                        className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-72 lg:h-105"
                                    />
                                    <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md">
                                        <div>
                                            <p className="text-sm font-medium text-white">
                                                {service.title}
                                            </p>
                                            <p className="text-xs text-neutral-300">
                                                Crafted with precision
                                            </p>
                                        </div>
                                        <a
                                            href="https://wa.me/919592708533"
                                            rel="noopener noreferrer"
                                            target="_blank"
                                            className="inline-block"
                                        >
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                                                <ArrowUpRight size={16} />
                                            </div>
                                        </a>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.article>
                    );
                })}
            </div>
            <Divider mainColor="#000" fillColor="#161614" />
        </section>
    )
}

export default Services
