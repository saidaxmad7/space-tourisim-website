"use client";

import { useState } from "react";
import Commander from "../crew/Commander";
import Enginer from "../crew/Enginer";
import Pilot from "../crew/Pilot";
import Specialist from "../crew/Specialist";
import { crew, CrewKey } from "@/data/crew";
import { motion, AnimatePresence } from "framer-motion";

const images = {
    Commander: <Commander />,
    Specialist: <Specialist />,
    Pilot: <Pilot />,
    Enginer: <Enginer />,
};

export default function Crew() {
    const [active, setActive] = useState<CrewKey>("Commander");
    const data = crew[active];

    return (
        <section className='pt-16 pb-24'>
            <div className='container'>
                <h1 className='destinition-title mb-10'>
                    <span>02 </span>
                    MEET YOUR CREW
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
                        <div className='text-center md:text-left'>
                            <h2 className='crew-role uppercase text-white md:text-3xl sm:text-2xl text-xl'>
                                {data.role}
                            </h2>
                            <h1 className='crew-name text-white uppercase text-2xl sm:text-4xl md:text-5xl'>
                                {data.name}
                            </h1>
                            <p className='crew-bio'>{data.bio}</p>

                            <nav className='mt-20 flex gap-4 justify-center md:justify-start'>
                                {(Object.keys(crew) as CrewKey[]).map((key) => (
                                    <button
                                        key={key}
                                        onClick={() => setActive(key)}
                                        className={`
        w-4 h-4 rounded-full transition
        ${active === key ? "bg-white" : "bg-white/30 hover:bg-white/60"}
      `}
                                        aria-label={key}
                                    />
                                ))}
                            </nav>
                        </div>
                        <div className='flex justify-center'>
                            {images[active]}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
