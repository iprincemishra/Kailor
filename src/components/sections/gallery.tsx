"use client"

import { GALLERY } from "@/constants/gallery"
import { motion } from "framer-motion"
import Divider from "../ui/divider"
import Image from "next/image"

const Gallery = () => {
    return (
        <section >
            <div className='bg-[#161614] min-h-screen px-6 pb-5 lg:px-16'>
                <div className="py-12 pt-8 flex items-center gap-5" >
                    <h1 className="font-heading text-6xl text-[#D4AF37]">Gallery</h1>
                    <div className="hidden lg:block h-0.5 w-3xl bg-[#d4af3738] mt-3" />
                    <h1 className="font-body text-4xl hidden lg:block text-[#d4af3749] mt-2.5">.Flawless</h1>
                </div >
                <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {GALLERY.map((image, index) => (
                        <motion.div
                            key={index}
                            className="mb-4 break-inside-avoid outline-hidden rounded-xl cursor-grabbing"
                        >
                            <motion.div
                                className="overflow-hidden rounded-xl"
                                initial={{ scale: 1, y: 25 }}
                                whileHover={{ scale: 1.03 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        type: "spring",
                                        stiffness: 70,
                                        damping: 15,
                                    },
                                }}
                            >
                                <Image
                                    src={image.imageUrl}
                                    alt="Gallery Image"
                                    width={800}
                                    height={1000}
                                    className="block h-auto w-full object-cover rounded-xl"
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div >

            <Divider mainColor="#161614" fillColor="#0a0a0a" />
        </section >
    )
}

export default Gallery
