import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const Projects = () => {
    const [activeTab, setActiveTab] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            title: 'Spotify Clone',
            category: 'web',
            status: 'Completed',
            description: 'A responsive music player clone with search, playlists, and player controls.',
            full: 'Built using React with API integration. Includes authentication, playlist system, and dynamic UI.',
            tech: ['React', 'JavaScript', 'Tailwind', 'API'],
            image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80',
            github: 'https://github.com/PrinceSharma99/Tic-Tak-Tue-Using-Java.git',
            demo: '#',
        },
        {
            title: 'E-Commerce Website',
            category: 'web',
            status: 'Completed',
            description: 'Platform for managing events and ticket bookings.',
            full: 'Includes user registration, event creation, and backend integration using Node.js.',
            tech: ['React', 'Node.js', 'PostgreSQL'],
            image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?w=800&q=80',
            github: 'https://github.com/PrinceSharma99/E-Commerce.git',
            demo: '#',
        },
        {
            title: 'WebTech Explorer',
            category: 'web',
            status: 'Live',
            description: 'Educational platform for learning web development.',
            full: 'Interactive UI with structured learning modules and SEO optimization.',
            tech: ['HTML', 'CSS', 'JS'],
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
            github: '#',
            demo: '#',
        },
        {
            title: 'Java Tic-Tac-Toe',
            category: 'java',
            status: 'Completed',
            description: 'Classic desktop game using Java Swing.',
            full: 'Focus on OOP, GUI, and game logic implementation.',
            tech: ['Java', 'Swing'],
            image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800&q=80',
            github: 'https://github.com/PrinceSharma99/Tic-Tak-Tue-Using-Java.git',
            demo: '#',
        },
        {
            title: 'ML Prediction System',
            category: 'ai',
            status: 'Completed',
            description: 'Machine learning prediction system.',
            full: 'Built using Python with data preprocessing and model training.',
            tech: ['Python', 'ML'],
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
            github: 'https://github.com/PrinceSharma99/Grade-Prediction-Using-Machine-Learning-Algorithm.git',
            demo: '#',
        },
        {
            title: 'Real Time Object Detection',
            category: 'ai',
            status: 'Completed',
            description: 'Advanced real-time object detection using deep learning and AI.',
            full: 'A sophisticated real-time object detection system built with Python, leveraging state-of-the-art machine learning models to identify and track objects in live video feeds.',
            tech: ['Python', 'AI/ML', 'Computer Vision'],
            image: '/object-detection.png',
            github: 'https://github.com/PrinceSharma99/real-time-object-detector.git',
            demo: '#',
        },
    ];

    const filteredProjects =
        activeTab === "all"
            ? projects
            : projects.filter(p => p.category === activeTab);

    return (
        <section id="projects" className="section-padding relative bg-slate-100 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">

            {/* 🔥 Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 dark:bg-purple-500/30 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 dark:bg-pink-500/30 blur-[120px] rounded-full"></div>

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto text-center mb-12 relative z-10"
            >
                <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text mb-3">
                    Featured Projects
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                    Interactive & dynamic showcase 🚀
                </p>
            </motion.div>

            {/* FILTER TABS */}
            <div className="flex justify-center gap-4 mb-10 relative z-10">
                {["all", "web", "ai", "java"].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-5 py-2 rounded-full capitalize font-medium transition-all duration-300
                        ${activeTab === tab
                                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30"
                                : "bg-white/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:scale-105"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* PROJECT GRID */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 px-4 relative z-10">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                    >
                        {/* Gradient Border */}
                        <div className="p-[2px] rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500">
                            <Tilt
                                glareEnable={true}
                                glareMaxOpacity={0.2}
                                scale={1.02}
                                className="bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl overflow-hidden cursor-pointer"
                                onClick={() => setSelectedProject(project)}
                            >
                                {/* IMAGE */}
                                <div className="relative h-60 overflow-hidden group">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                    />

                                    {/* STATUS */}
                                    <span className="absolute top-3 right-3 text-xs bg-gradient-to-r from-green-400 to-green-600 text-white px-3 py-1 rounded-full shadow">
                                        {project.status}
                                    </span>

                                    {/* OVERLAY */}
                                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center gap-6 transition">
                                        <a href={project.github} className="hover:scale-125 transition">
                                            <Github className="text-white" />
                                        </a>
                                        <a href={project.demo} className="hover:scale-125 transition">
                                            <ExternalLink className="text-white" />
                                        </a>
                                    </div>
                                </div>

                                {/* CONTENT */}
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
                                        {project.title}
                                    </h3>

                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map(t => (
                                            <span
                                                key={t}
                                                className="text-xs px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Tilt>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="relative p-[2px] rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 w-full max-w-lg"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                        >
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl">
                                <div className="flex justify-between mb-4">
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                                        {selectedProject.title}
                                    </h3>
                                    <X
                                        onClick={() => setSelectedProject(null)}
                                        className="cursor-pointer text-slate-600 dark:text-slate-300 hover:text-red-500"
                                    />
                                </div>

                                <p className="text-slate-600 dark:text-slate-300 mb-4">
                                    {selectedProject.full}
                                </p>

                                <div className="flex gap-4">
                                    <a
                                        href={selectedProject.github}
                                        className="px-4 py-2 rounded-lg bg-black text-white hover:scale-105 transition"
                                    >
                                        GitHub
                                    </a>
                                    <a
                                        href={selectedProject.demo}
                                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105 transition"
                                    >
                                        Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;