"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

export default function About() {

    const textContainerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const fadeUpVariants: Variants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] },
        },
    };

    const lineVariants: Variants = {
        hidden: { scaleX: 0, transformOrigin: "left" },
        visible: {
            scaleX: 1,
            transition: { duration: 1, ease: "easeInOut", delay: 0.2 },
        },
    };

    const imageVariants: Variants = {
        hidden: { opacity: 0, scale: 0.97 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.4 },
        },
    };

    const statsContainerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.6,
            },
        },
    };

    return (
        <section
            className="w-full min-h-screen overflow-x-hidden bg-[#161614] px-4 py-6 text-primary sm:px-6 sm:py-16 md:px-12 lg:px-24 lg:py-8 flex"
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-20">
                <motion.div
                    variants={textContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    className="order-2 space-y-8 lg:order-1 lg:col-span-7 lg:space-y-12"
                >
                    <div className="space-y-3 sm:space-y-4">
                        <motion.p
                            variants={fadeUpVariants}
                            className="text-[10px] font-medium uppercase tracking-[0.28em] text-neutral-500 sm:text-xs"
                        >
                            The Philosophy
                        </motion.p>

                        <motion.h2
                            variants={fadeUpVariants}
                            className="font-heading max-w-xl text-3xl leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
                        >
                            Every stitch matters. <br className="hidden sm:block" />
                            Every measurement is taken by hand.
                        </motion.h2>
                    </div>

                    <motion.div
                        variants={lineVariants}
                        className="h-px w-full bg-neutral-700"
                    />

                    <div className="max-w-xl space-y-4 sm:space-y-6">
                        <motion.p
                            variants={fadeUpVariants}
                            className="text-base leading-relaxed text-neutral-400 sm:text-lg"
                        >
                            We do not mass-produce, nor do we compromise. In a world of speed
                            and convenience, we prioritize quality over quantity. Your attire
                            is drafted individually from scratch, sculpted around your
                            distinct posture, and hand-tailored with intentional patience.
                        </motion.p>

                        <motion.p
                            variants={fadeUpVariants}
                            className="text-base leading-relaxed text-neutral-400 sm:text-lg"
                        >
                            Whether it is the perfect architectural roll of a blouse collar or
                            the fluid drape of a custom lady&apos;s suit, our pursuit remains
                            unchanged: a perfect fit, every single time.
                        </motion.p>
                    </div>

                    <motion.div
                        variants={statsContainerVariants}
                        className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3 sm:gap-8 sm:pt-8"
                    >
                        <motion.div variants={fadeUpVariants} className="space-y-1">
                            <h4 className="text-xl font-light tracking-tight text-white sm:text-2xl">
                                15+ Years
                            </h4>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 sm:text-xs">
                                Of Experience
                            </p>
                        </motion.div>

                        <motion.div variants={fadeUpVariants} className="space-y-1">
                            <h4 className="text-xl font-light tracking-tight text-white sm:text-2xl">
                                2,500+
                            </h4>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 sm:text-xs">
                                Perfect Fits
                            </p>
                        </motion.div>

                        <motion.div variants={fadeUpVariants} className="space-y-1">
                            <h4 className="text-xl font-light tracking-tight text-white sm:text-2xl">
                                100%
                            </h4>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 sm:text-xs">
                                Handcrafted Attention
                            </p>
                        </motion.div>
                    </motion.div>
                </motion.div>

                <div className="order-1 lg:flex w-full justify-center lg:order-2 lg:col-span-5 lg:justify-end hidden ">
                    <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        className="relative aspect-3/4 w-full max-w-70 overflow-hidden rounded-sm border border-neutral-700 bg-neutral-900 sm:max-w-85 md:max-w-100 lg:max-w-md"
                    >
                        <Image
                            fill
                            src="/img/midi-dress.jpg"
                            sizes="(max-w-4xl) 100vw, 800px"
                            alt="The artisan workspace and hand-measured fabrics"
                            className="h-full w-full object-cover opacity-60 contrast-125 transition-transform duration-1000 hover:scale-[1.02]"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}