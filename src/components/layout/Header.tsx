"use client";

import MenuIcon from "@/assets/icons/MenuIcon";
import Image from "next/image";
import Home from "../main/Home";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Destination from "../main/Destination";
import Crew from "../main/Crew";
import { Drawer } from "antd";
import Technology from "../main/Technology";
import XIcon from "@/assets/icons/XIcon";

const pages = {
    home: <Home />,
    destination: <Destination />,
    crew: <Crew />,
    technology: <Technology />,
};

const bgImages = {
    home: "/home-img.png",
    destination: "/destinition-desktop.png",
    crew: "/crew-desktop.png",
    technology: "/technology-desktop.jpg",
};

type PageKey = keyof typeof pages;

export default function Header() {
    const [active, setActive] = useState<PageKey>("home");
    const [open, setOpen] = useState(false);

    const showDrawer = () => setOpen(true);
    const onClose = () => setOpen(false);

    return (
        <>
            <div className='fixed inset-0 -z-10 overflow-hidden bg-black'>
                {" "}
                <AnimatePresence>
                    <motion.div
                        key={active}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className='absolute inset-0 w-full h-full'
                    >
                        <Image
                            src={bgImages[active]}
                            alt='background'
                            fill
                            priority
                            quality={90}
                            className='object-cover'
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            <header className='absolute top-0 left-0 w-full py-6 md:py-8 z-50'>
                <div className='flex items-center w-full pl-6 md:pl-14'>
                    <Image
                        src='/logo-site.svg'
                        alt='logo'
                        width={48}
                        height={48}
                        priority
                    />

                    <div className='hidden md:block flex-1 h-px bg-white/25 z-20 mx-10'></div>

                    <nav className='hidden md:flex gap-12 ml-auto px-16 py-8 pr-32 backdrop-blur-xl bg-white/5 text-white uppercase tracking-widest relative z-10'>
                        {(Object.keys(pages) as PageKey[]).map((p) => (
                            <button
                                key={p}
                                onClick={() => setActive(p)}
                                className={`header-button ${active === p ? "active" : ""}`}
                            >
                                {p}
                            </button>
                        ))}
                    </nav>

                    <div className='md:hidden ml-auto pr-6'>
                        <button onClick={showDrawer}>
                            <MenuIcon />
                        </button>
                        <Drawer
                            placement='right'
                            open={open}
                            onClose={onClose}
                            closable={false}
                            size='default'
                            className='custom-drawer'
                        >
                            <div className='drawer-content'>
                                <div className='flex justify-between items-center mb-16'>
                                    <Image
                                        src='/logo-site.svg'
                                        alt='logo'
                                        width={40}
                                        height={40}
                                    />
                                    <button onClick={onClose}>
                                        <XIcon />
                                    </button>
                                </div>

                                <nav className='flex flex-col gap-8 uppercase tracking-widest'>
                                    {(Object.keys(pages) as PageKey[]).map(
                                        (p, i) => (
                                            <button
                                                key={p}
                                                onClick={() => {
                                                    setActive(p);
                                                    onClose();
                                                }}
                                                className={`drawer-link flex gap-4 text-left ${
                                                    active === p
                                                        ? "active text-white"
                                                        : "text-white/70"
                                                }`}
                                            >
                                                <span className='font-bold'>
                                                    {String(i).padStart(2, "0")}
                                                </span>
                                                <span>{p}</span>
                                            </button>
                                        ),
                                    )}
                                </nav>
                            </div>
                        </Drawer>
                    </div>
                </div>

                <AnimatePresence mode='wait'>
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5 }}
                    >
                        {pages[active]}
                    </motion.div>
                </AnimatePresence>
            </header>
        </>
    );
}
