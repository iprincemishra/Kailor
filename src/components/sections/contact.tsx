"use client";

import { useMemo, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
    MapPin,
    Phone,
    MessageCircle,
    Clock3,
    ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(useGSAP);

const items = [
    {
        icon: MapPin,
        label: "Shop Address",
        value: "House of Tailoring, Civil Lines, Ludhiana, Punjab",
    },
    { icon: Phone, label: "Phone Number", value: "+91 98765 43210" },
    { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210" },
    { icon: Clock3, label: "Working Hours", value: "Mon – Sat · 10:00 AM – 7:30 PM" },
];

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] },
    }),
};

const Contact = () => {
    const shouldReduceMotion = useReducedMotion();
    const scope = useRef<HTMLSectionElement>(null);

    const particles = useMemo(
        () =>
            Array.from({ length: 14 }, (_, i) => ({
                id: i,
                size: 4 + (i % 3) * 4,
                left: `${8 + ((i * 7) % 84)}%`,
                top: `${10 + ((i * 9) % 75)}%`,
                opacity: 0.08 + (i % 4) * 0.04,
            })),
        []
    );

    useGSAP(
        () => {
            if (shouldReduceMotion) return;

            gsap.utils.toArray<HTMLElement>(".particle").forEach((el, i) => {
                gsap.to(el, {
                    y: i % 2 === 0 ? -18 : 18,
                    x: i % 3 === 0 ? 10 : -10,
                    duration: 4 + (i % 4),
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });
        },
        { scope, dependencies: [shouldReduceMotion] }
    );

    return (
        <section
            ref={scope}
            className="relative min-h-screen overflow-hidden bg-white text-black"
        >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    aria-hidden="true"
                    className="absolute -top-100 left-[8%] h-72 w-72 rounded-full bg-[#D4AF37]/20 blur-[120px]"
                    animate={shouldReduceMotion ? {} : { y: [0, 18, 0] }}
                    transition={
                        shouldReduceMotion
                            ? {}
                            : { duration: 10, repeat: Infinity, ease: "easeInOut" }
                    }
                />
                <motion.div
                    aria-hidden="true"
                    className="absolute -bottom-16 right-[10%] h-72 w-72 rounded-full bg-[#D4AF37]/20 blur-[130px]"
                    animate={shouldReduceMotion ? {} : { y: [0, -20, 0] }}
                    transition={
                        shouldReduceMotion
                            ? {}
                            : { duration: 12, repeat: Infinity, ease: "easeInOut" }
                    }
                />

                {!shouldReduceMotion &&
                    particles.map((p) => (
                        <span
                            key={p.id}
                            className="particle absolute rounded-full bg-[#D4AF37]"
                            style={{
                                width: p.size,
                                height: p.size,
                                left: p.left,
                                top: p.top,
                                opacity: p.opacity,
                                filter: "blur(1px)",
                            }}
                        />
                    ))}
            </div>

            <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20 sm:px-8 md:px-10 lg:px-16">
                <div className="grid w-full gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
                    <div className="flex flex-col justify-center">
                        <motion.p
                            custom={0}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            className="mb-5 text-[11px] font-medium uppercase tracking-[0.38em] text-[#D4AF37]"
                        >
                            Contact
                        </motion.p>

                        <motion.h2
                            custom={0.08}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            className="max-w-[11ch] text-4xl font-light leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl"
                        >
                            Ready for Your Perfect Fit?
                        </motion.h2>

                        <motion.p
                            custom={0.16}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.3 }}
                            className="mt-6 max-w-xl text-base leading-7 text-neutral-700 sm:text-lg"
                        >
                            Whether it&apos;s a custom blouse, boutique suit, kurti or bridal wear,
                            we&apos;re here to bring your design to life with precision and craftsmanship.
                        </motion.p>

                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
                            className="mt-12 space-y-4"
                        >
                            {items.map(({ icon: Icon, label, value }) => (
                                <motion.div
                                    key={label}
                                    variants={{
                                        hidden: { opacity: 0, y: 16 },
                                        show: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                                        },
                                    }}
                                    whileHover={shouldReduceMotion ? {} : { x: 4 }}
                                    className="group flex items-start gap-4 rounded-3xl border border-black/10 bg-white/40 px-5 py-5 backdrop-blur-sm"
                                >
                                    <div className="mt-0.5 text-[#D4AF37]">
                                        <Icon size={18} strokeWidth={1.7} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-500">
                                            {label}
                                        </p>
                                        <p className="mt-1 text-sm leading-6 text-neutral-800 sm:text-[15px]">
                                            {value}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
                        whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center justify-center"
                    >
                        <div className="w-full max-w-md rounded-[28px] border border-black/10 bg-white/50 p-6 backdrop-blur-md sm:p-8 lg:p-10">
                            <p className="text-[11px] uppercase tracking-[0.32em] text-[#D4AF37]">
                                Private Booking
                            </p>

                            <h3 className="mt-4 text-2xl font-light leading-tight tracking-[-0.03em] sm:text-3xl">
                                Visit the boutique for a personal consultation.
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-neutral-700 sm:text-[15px]">
                                Schedule a one-on-one appointment for measurements, styling,
                                fabric selection, and custom design discussion.
                            </p>

                            <div className="mt-8 space-y-3">
                                {["Book Appointment", "Chat on WhatsApp", "Get Directions"].map(
                                    (label, index) => (
                                        <motion.button
                                            key={label}
                                            whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -1 }}
                                            whileTap={shouldReduceMotion ? {} : { scale: 0.985 }}
                                            className={`group flex h-14 w-full items-center justify-between rounded-2xl border px-5 text-sm ${index === 0
                                                ? "border-[#D4AF37]/40 bg-[#D4AF37] text-black"
                                                : "border-black/10 bg-transparent hover:bg-black/3"
                                                }`}
                                        >
                                            <span>{label}</span>
                                            <ArrowUpRight
                                                size={18}
                                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            />
                                        </motion.button>
                                    )
                                )}
                            </div>

                            <div className="mt-8 border-t border-black/10 pt-6">
                                <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-500">
                                    Boutique Note
                                </p>
                                <p className="mt-3 text-sm leading-7 text-neutral-700">
                                    Appointments are recommended for bridal wear, festive pieces,
                                    and fully custom fittings to ensure dedicated attention.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;