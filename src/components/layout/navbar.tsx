"use client"

import { NAVIGATION } from "@/constants/navigation"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import Image from "next/image"

const Navbar = () => {
    const [active, setActive] = useState(false)

    const toggleMenu = () => {
        setActive(!active)
    }

    const menuVariants: Variants = {
        hidden: {
            y: "-100%",
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 85,
                damping: 18,
                staggerChildren: 0.08,
                delayChildren: 0.15
            }
        },
        exit: {
            y: "-100%",
            opacity: 0,
            transition: {
                ease: "easeInOut",
                duration: 0.3,
                staggerChildren: 0.05,
                staggerDirection: -1
            }
        }
    }

    const linkVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
        exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
    }

    return (
        <>
            {/* FLOATING PIN POP TRIGGER */}
            <AnimatePresence>
                {!active && (
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -30, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        onClick={toggleMenu}
                        className="fixed top-0 left-1/2 -translate-x-1/2 flex items-center z-40 justify-center cursor-pointer group"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05, y: 2 }}
                            whileTap={{ scale: 0.95 }}
                            className="lg:w-32 lg:h-12 w-16 h-8 backdrop-blur-md text-black flex justify-center items-center rounded-b-2xl bg-white/90 border border-t-0 border-white/10 shadow-2xl gap-2 transition-colors group-hover:bg-white"
                        >
                            <Menu size={24} fontWeight={200} />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* FULL SCREEN NAVBAR OVERLAY */}
            <AnimatePresence>
                {active && (
                    <motion.header
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 w-full h-screen bg-black/85 text-white z-50 flex flex-col items-center justify-center backdrop-blur-sm"
                    >
                        <motion.div
                            variants={linkVariants}
                            onClick={toggleMenu}
                            className="cursor-pointer absolute top-6 right-8 p-2 rounded-full hover:bg-white/10 transition-colors"
                        >
                            <X />
                        </motion.div>

                        <div className="flex flex-col gap-12 items-center justify-center">
                            {/* LOGO */}
                            <motion.div variants={linkVariants}>
                                <Link href="#home" onClick={toggleMenu} className="font-heading text-6xl md:text-7xl tracking-wide block hover:opacity-80 transition-opacity">
                                    Kailor
                                </Link>
                            </motion.div>

                            {/* LINKS */}
                            <div className="font-body flex gap-6 flex-col items-center text-xl md:text-2xl font-light">
                                {NAVIGATION.map(link => (
                                    <motion.div
                                        variants={linkVariants}
                                        key={link.href}
                                        className="relative group"
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={toggleMenu}
                                            className="text-neutral-400 hover:text-white transition-colors block py-1"
                                        >
                                            {link.label}
                                        </Link>

                                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-white w-0 group-hover:w-full transition-all duration-300" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.header>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar