"use client";

import { useState } from "react";
import LaunchVehicle from "../technology/LaunchVehicle";
import SpaceCapsule from "../technology/SpaceCapsule";
import SpacePort from "../technology/Spaceport";
import { TechnologyKey, technologys } from "@/data/technology";
import { motion, AnimatePresence } from "framer-motion";

const images: Record<TechnologyKey, React.ReactNode> = {
    LaunchVehicle: <LaunchVehicle />,
    SpacePort: <SpacePort />,
    SpaceCapsule: <SpaceCapsule />,
};

const keys: TechnologyKey[] = ["LaunchVehicle", "SpacePort", "SpaceCapsule"];

export default function Technology() {
    const [active, setActive] = useState<TechnologyKey>("LaunchVehicle");
    const data = technologys[active];

    return (
        <section className='pt-12 overflow-hidden'>
            {/* TITLE */}
            <div className='container'>
                <h1 className='destinition-title mb-24'>
                    <span>03 </span>
                    SPACE LAUNCH 101
                </h1>
            </div>

            <AnimatePresence mode='wait'>
                <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5 }}
                    className='grid grid-cols-1 lg:grid-cols-[1fr_1fr] items-center'
                >
                    {/* IMAGE — MOBILE & TABLET (FULL BLEED) */}
                    <div className='lg:hidden w-screen relative left-1/2 -translate-x-1/2 mb-12'>
                        {images[active]}
                    </div>

                    {/* TEXT */}
                    <div className='px-5 lg:pl-[calc((100vw-1130px)/2)]'>
                        <div className='flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-20 max-w-[1130px]'>
                            <nav className='flex gap-6 lg:flex-col lg:gap-8'>
                                {keys.map((key, index) => (
                                    <button
                                        key={key}
                                        onClick={() => setActive(key)}
                                        className={`technology-button w-16 h-16 rounded-full border ${
                                            active === key
                                                ? "bg-white text-black"
                                                : "text-white border-white/30"
                                        }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </nav>

                            <div className='text-center lg:text-left max-w-md'>
                                <h2 className='technology-title mb-4'>
                                    THE TERMINOLOGY…
                                </h2>
                                <h1 className='technology-name mb-6'>
                                    {data.name}
                                </h1>
                                <p className='technology-subtitle'>
                                    {data.description}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* IMAGE — DESKTOP */}
                    <div className='hidden lg:flex justify-end'>
                        {images[active]}
                    </div>
                </motion.div>
            </AnimatePresence>
        </section>
    );
}
