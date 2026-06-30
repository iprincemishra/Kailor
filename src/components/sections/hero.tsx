"use client"

import Section from "../ui/section";
import { motion } from "framer-motion"

export default function Hero() {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1, transition: {
                staggerChildren: 0.15,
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

    return (
        <Section
            id="home"
            className="relative flex min-h-screen items-center outline-hidden px-6"
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-2xl"
            >
                <motion.span
                    variants={fadeUpVariants}
                    className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm text-text-secondary shadow-sm"
                >
                    ✂️ Premium Tailoring Since 2010
                </motion.span>
                <motion.h1
                    variants={fadeUpVariants}
                    className="mt-6 font-heading text-5xl font-bold leading-tight lg:text-7xl bg-clip-text text-transparent bg-linear-to-r from-text-primary via-text-primary to-text-secondary">
                    Crafted to Fit.
                    <br />
                    Designed to Impress.
                </motion.h1>
                <motion.p
                    variants={fadeUpVariants}
                    className="mt-6 max-w-xl text-lg leading-8 text-text-secondary"
                >Experience premium tailoring with perfect measurements,
                    handcrafted stitching, and timeless style for every occasion.</motion.p>

                <motion.div
                    variants={fadeUpVariants}
                    className="mt-10 flex flex-wrap gap-4">
                    <motion.button
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="cursor-pointer rounded-full bg-primary px-7 py-3 text-text-inverse shadow-md transition-shadow hover:shadow-lg"
                    >Book Appointment</motion.button>
                    <motion.button
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="cursor-pointer rounded-full border border-border px-7 py-3 backdrop-blur-sm transition-colors hover:bg-surface"
                    >View Gallery</motion.button>
                </motion.div>
            </motion.div>
        </Section >
    )
}