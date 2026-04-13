import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

// 🔥 Reusable Animation
const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const About = () => {
    return (
        <section id="about" className="section-padding relative bg-slate-100 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">

            {/* 🔥 Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 dark:bg-purple-500/30 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 dark:bg-pink-500/30 blur-[120px] rounded-full"></div>

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="max-w-7xl mx-auto relative z-10"
            >
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT CONTENT */}
                    <motion.div variants={item}>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                            About Me
                        </h2>

                        <div className="space-y-5 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                            <p>
                                I am a passionate <span className="text-slate-900 dark:text-white font-semibold">
                                    BCA Student (AI & ML)</span> who loves building intelligent systems.
                            </p>

                            <p>
                                I specialize in <span className="text-slate-900 dark:text-white font-semibold">
                                    Web Development</span> and
                                <span className="text-slate-900 dark:text-white font-semibold"> Artificial Intelligence</span>,
                                creating modern, scalable solutions.
                            </p>

                            <p>
                                My goal is to develop impactful real-world applications and continuously grow as a developer 🚀
                            </p>
                        </div>

                        {/* 🔥 Skill Tags */}
                        <div className="flex flex-wrap gap-3 mt-6">
                            {["AI", "Machine Learning", "React", "Full Stack"].map((tag) => (
                                <span
                                    key={tag}
                                    className="px-4 py-1 text-sm rounded-full 
                                    bg-white/60 dark:bg-slate-800/60 
                                    border border-slate-200 dark:border-slate-700 
                                    backdrop-blur hover:scale-105 transition"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* RIGHT IMAGE */}
                    <motion.div variants={item} className="flex justify-center">
                        <Tilt
                            glareEnable={true}
                            glareMaxOpacity={0.15}
                            scale={1.05}
                            tiltMaxAngleX={10}
                            tiltMaxAngleY={10}
                            className="relative"
                        >
                            {/* 🔥 Gradient Border */}
                            <div className="p-[3px] rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500">

                                {/* Glass Card */}
                                <div className="relative rounded-3xl overflow-hidden bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl">

                                    <img
                                        src="/pricne.jpg"
                                        alt="Prince Sharma"
                                        className="w-[300px] h-[350px] object-cover 
                                        hover:scale-110 transition duration-500"
                                    />

                                    {/* 🔥 Overlay */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition">
                                        <span className="text-white text-sm bg-white/20 px-4 py-1 rounded-full backdrop-blur">
                                            AI • Web • Developer
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* 🔥 Floating Tags */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="absolute -top-5 -left-5 bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full text-xs text-white shadow-lg"
                            >
                                AI
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -bottom-5 -right-5 bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 rounded-full text-xs text-white shadow-lg"
                            >
                                Web Dev
                            </motion.div>

                        </Tilt>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
};

export default About;