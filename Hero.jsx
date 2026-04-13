import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Typewriter } from 'react-simple-typewriter';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const Hero = () => {
    const particlesInit = useCallback(async (engine) => {
        await loadFull(engine);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 overflow-hidden transition-colors duration-300">

            {/* 🔥 Particles */}
            <Particles
                id="tsparticles"
                init={particlesInit}
                options={{
                    fullScreen: { enable: false },
                    particles: {
                        number: { value: 50 },
                        color: { value: "#a855f7" },
                        links: {
                            enable: true,
                            color: "#ec4899",
                            opacity: 0.3,
                        },
                        move: { enable: true, speed: 1 },
                        size: { value: { min: 1, max: 3 } },
                        opacity: { value: 0.4 },
                    },
                }}
                className="absolute inset-0 z-0"
            />

            {/* 🔥 Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full"></div>

            {/* CONTENT */}
            <div className="relative z-10 text-center max-w-4xl mx-auto px-4">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* TYPEWRITER */}
                    <span className="inline-block px-5 py-2 rounded-full 
                    bg-white/60 dark:bg-slate-800/60 
                    border border-slate-200 dark:border-slate-700 
                    backdrop-blur text-purple-500 font-semibold mb-6">

                        <Typewriter
                            words={[
                                'BCA AIML Student',
                                'AI & ML Enthusiast',
                                'Web Developer',
                                'Problem Solver'
                            ]}
                            loop={0}
                            cursor
                            cursorStyle="|"
                        />
                    </span>

                    {/* HEADING */}
                    <h1 className="text-5xl md:text-7xl lg:text-7xl mb-5 font-bold">
                        Hi, I'm{" "}
                        <motion.span
                            animate={{
                                color: [
                                    "#a855f7",
                                    "#ec4899",
                                    "#6366f1",
                                    "#06b6d4",
                                    "#22c55e",
                                    "#f59e0b",
                                    "#ef4444",
                                    "#a855f7"
                                ]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            Prince Sharma
                        </motion.span>
                    </h1>

                    {/* DESCRIPTION */}
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
                        Exploring{" "}
                        <span className="text-slate-900 dark:text-white font-medium">
                            Artificial Intelligence & Machine Learning
                        </span>{" "}
                        while building{" "}
                        <span className="text-slate-900 dark:text-white font-medium">
                            modern, scalable web applications
                        </span>.
                    </p>

                    {/* BUTTONS */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4">

                        {/* Primary */}
                        <a
                            href="#projects"
                            className="relative px-6 py-3 rounded-xl font-semibold text-white 
                            bg-gradient-to-r from-purple-500 to-pink-500 
                            overflow-hidden group"
                        >
                            <span className="relative z-10 flex items-center gap-2 justify-center">
                                View Projects
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
                            </span>

                            {/* Shine */}
                            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition"></span>
                        </a>

                        {/* Outline */}
                        <a
                            href="#contact"
                            className="px-6 py-3 rounded-xl font-semibold 
                            border border-slate-300 dark:border-slate-700 
                            text-slate-700 dark:text-slate-300 
                            hover:bg-white/40 dark:hover:bg-slate-800/40 
                            backdrop-blur transition"
                        >
                            Contact Me
                        </a>

                    </div>
                </motion.div>
            </div>

            {/* 🔽 Scroll Icon */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 dark:text-slate-400 animate-bounce"
            >
                <ChevronDown size={26} />
            </motion.div>

        </section>
    );
};

export default Hero;