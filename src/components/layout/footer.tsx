"use client"

import { NAVIGATION } from "@/constants/navigation"
import { ArrowUpRight } from "lucide-react"
import { useRef } from "react"

const Footer = () => {

    const arrowRef = useRef<HTMLDivElement | null>(null)

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    const date = new Date().getFullYear()

    return (
        <footer className="bg-neutral-950 text-neutral-100 border-t border-neutral-900 pt-20 pb-10 px-6 md:px-12 lg:px-24 select-none relative z-10 overflow-hidden">

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 -z-10 h-full w-full rounded-full bg-amber-500/2  blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 pb-16 border-b border-neutral-900">
                    <div className="space-y-4 md:col-span-2">
                        <div className="text-3xl font-heading tracking-widest font-light text-white uppercase">
                            Kailor
                        </div>
                        <p className="text-sm font-body text-neutral-500 max-w-xs leading-relaxed font-light">
                            Honoring traditional craftsmanship through slow, intentional tailoring. Custom garments made individually by hand.
                        </p>
                    </div>
                    {/* Navigation Links */}
                    <div className="space-y-4 font-body">
                        <h4 className="text-[10px] font-mono uppercase text-neutral-500 tracking-[0.2em]">/ Navigation</h4>
                        <ul className="space-y-2.5 text-sm font-light text-neutral-400">
                            {NAVIGATION.map((link, key) => (
                                <li key={key}><a href={link.href} className="hover:text-white transition-colors duration-200">{link.label}</a></li>
                            ))}
                        </ul>
                    </div>
                    {/* Studio Socials */}
                    <div className="space-y-4">
                        <h4 className="text-[10px] font-mono uppercase text-neutral-500 tracking-[0.2em]">/  Links</h4>
                        <ul className="space-y-2.5 text-sm font-light text-neutral-400">
                            <li>
                                <a href="https://instagram.com/prince_mishra._" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                                    Instagram <ArrowUpRight size={17} />
                                </a>
                            </li>
                            <li>
                                <a href="https://x.com/iprince_mishra" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                                    X(Twitter) <ArrowUpRight size={17} />
                                </a>
                            </li>
                            <li>
                                <a href="https://facebook.com/iprincemishra" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                                    Facebook <ArrowUpRight size={17} />
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/iprincemishra" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                                    Github <ArrowUpRight size={17} />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-[14px] text-neutral-600 order-2 sm:order-1 text-center sm:text-left font-light tracking-wide space-y-1">
                        <p>© {date} Kailor. All rights reserved.</p>
                        <p>Dedicated to custom dressmaking, perfect symmetry, and flawless fits.</p>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="order-1 sm:order-2 group flex items-center gap-3 px-5 py-2.5 rounded-full bg-neutral-900/40 border border-white/5 hover:border-white/10 transition-colors duration-300 backdrop-blur-sm active:scale-[0.98] cursor-pointer text-xs uppercase tracking-widest text-neutral-400 hover:text-white"
                    >
                        <span>Back to Top</span>
                        <div
                            ref={arrowRef}
                            className="w-4 h-4 flex items-center justify-center transform transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                            </svg>
                        </div>
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer