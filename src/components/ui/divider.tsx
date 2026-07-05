"use client";

import { motion } from "framer-motion";

const wave1 =
    "M0,40 C100,15 200,65 300,40 C400,15 500,65 600,40 L600,100 L0,100 Z";

const wave2 =
    "M0,55 C100,75 200,20 300,55 C400,75 500,20 600,55 L600,100 L0,100 Z";

const wave3 =
    "M0,35 C100,60 200,10 300,35 C400,60 500,10 600,35 L600,100 L0,100 Z";

export default function Divider({ mainColor, fillColor }: { mainColor: string, fillColor: string }) {

    return (
        <div className={`relative h-18 overflow-hidden `} style={{ backgroundColor: mainColor }}>
            <svg
                viewBox="0 0 600 100"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-16 w-full "
                xmlns="http://www.w3.org/2000/svg"
            >
                <motion.path
                    d={wave1}
                    animate={{ d: [wave1, wave2, wave3, wave1] }}
                    transition={{
                        duration: 6,
                        ease: "easeInOut",
                        repeat: Infinity,
                    }}
                    fill={fillColor}
                />
            </svg>
        </div>
    );
}