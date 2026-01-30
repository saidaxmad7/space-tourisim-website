"use client";

import { useState } from "react";
import Europa from "../destinition/Europa";
import Mars from "../destinition/Mars";
import Moon from "../destinition/Moon";
import Titan from "../destinition/Titan";
import { motion, AnimatePresence } from "framer-motion";
import { destinations, DestinationKey } from "@/data/destinition";

const images = {
    Moon: <Moon />,
    Mars: <Mars />,
    Europa: <Europa />,
    Titan: <Titan />,
};

export default function Destination() {
    const [active, setActive] = useState<DestinationKey>("Moon");
    const data = destinations[active];

    return (
        <section className='min-h-screen pt-16 pb-24'>
            <div className='container'>
                <h1 className='destinition-title mb-32'>
                    <span>01 </span>
                    PICK YOUR DESTINATION
                </h1>

                <AnimatePresence mode='wait'>
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5 }}
                        className='grid grid-cols-1 md:grid-cols-2 items-center gap-32'
                    >
                        <div className='flex justify-center'>
                            {images[active]}
                        </div>

                        <div className='text-center md:text-left'>
                            <nav className='flex justify-center md:justify-start gap-8 mb-10'>
                                {(
                                    Object.keys(
                                        destinations,
                                    ) as DestinationKey[]
                                ).map((p) => (
                                    <button
                                        key={p}
                                        onClick={() => setActive(p)}
                                        className={`destinition-button ${
                                            active === p ? "active" : ""
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </nav>

                            <h2 className='destinition-data-title uppercase text-white text-8xl'>
                                {data.title}
                            </h2>

                            <p className='destinition-data-subtitle mt-6 mx-auto md:mx-0 max-w-md'>
                                {data.description}
                            </p>

                            <div className='mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row gap-8 md:gap-16 items-center md:items-start'>
                                <div>
                                    <p className='text-xs tracking-[2px] text-[#D0D6F9]'>
                                        AVG. DISTANCE
                                    </p>
                                    <p className='destinition-data-distance text-2xl text-white'>
                                        {data.distance}
                                    </p>
                                </div>

                                <div>
                                    <p className='text-xs tracking-[2px] text-[#D0D6F9]'>
                                        EST. TRAVEL TIME
                                    </p>
                                    <p className='destinition-data-distance text-2xl text-white'>
                                        {data.travel}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
