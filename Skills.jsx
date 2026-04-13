import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Braces, Database, Layout, Smartphone, PenTool, Cpu, Globe } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

// 🔥 Animation Variants (Reusable across portfolio)
const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut",
        },
    },
};

const Skills = () => {
    const skills = [
        {
            name: 'HTML5',
            level: '90%',
            tag: 'Advanced',
            gradient: 'from-orange-500 to-red-500',
            icon: <Globe className="text-orange-500" />
        },
        {
            name: 'CSS3',
            level: '85%',
            tag: 'Advanced',
            gradient: 'from-blue-500 to-indigo-500',
            icon: <Layout className="text-blue-500" />
        },
        {
            name: 'JavaScript',
            level: '80%',
            tag: 'Intermediate',
            gradient: 'from-yellow-400 to-yellow-600',
            icon: <Braces className="text-yellow-400" />
        },
        {
            name: 'React',
            level: '85%',
            tag: 'Advanced',
            gradient: 'from-cyan-400 to-blue-500',
            icon: <Smartphone className="text-cyan-400" />
        },
        {
            name: 'Tailwind CSS',
            level: '88%',
            tag: 'Advanced',
            gradient: 'from-sky-400 to-blue-500',
            icon: <PenTool className="text-sky-400" />
        },
        {
            name: 'Java',
            level: '75%',
            tag: 'Intermediate',
            gradient: 'from-red-500 to-pink-500',
            icon: <Code2 className="text-red-500" />
        },
        {
            name: 'Python',
            level: '80%',
            tag: 'Intermediate',
            gradient: 'from-blue-400 to-indigo-500',
            icon: <Database className="text-blue-400" />
        },
        {
            name: 'Machine Learning',
            level: '70%',
            tag: 'Intermediate',
            gradient: 'from-purple-500 to-pink-500',
            icon: <Cpu className="text-purple-500" />
        },
    ];

    return (
        <section id="skills" className="section-padding relative bg-slate-100 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">

            {/* 🔥 Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 dark:bg-purple-500/30 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 dark:bg-pink-500/30 blur-[120px] rounded-full"></div>

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto text-center mb-16 relative z-10"
            >
                <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text mb-4">
                    Core Skills
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Turning ideas into scalable web & AI solutions 🚀
                </p>
            </motion.div>

            {/* SKILLS GRID */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-4 relative z-10"
            >
                {skills.map((skill, index) => (
                    <motion.div key={skill.name} variants={itemVariants}>
                        {/* Gradient Border */}
                        <div className={`p-[2px] rounded-2xl bg-gradient-to-r ${skill.gradient}`}>
                            <Tilt
                                glareEnable={true}
                                glareMaxOpacity={0.15}
                                scale={1.05}
                                tiltMaxAngleX={10}
                                tiltMaxAngleY={10}
                                className="bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl h-full flex flex-col items-center text-center group transition-all duration-300"
                            >
                                {/* Glow */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 blur transition"></div>

                                {/* Floating Icon */}
                                <motion.div
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="mb-4 text-3xl group-hover:scale-110 transition-transform"
                                >
                                    {skill.icon}
                                </motion.div>

                                {/* Name */}
                                <h3 className="text-base font-semibold text-slate-800 dark:text-white group-hover:text-purple-500 transition">
                                    {skill.name}
                                </h3>

                                {/* Tag */}
                                <span className="text-xs mt-2 px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                                    {skill.tag}
                                </span>

                                {/* Progress */}
                                <div className="w-full mt-4">
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: skill.level }}
                                            transition={{ duration: 1 }}
                                            className={`bg-gradient-to-r ${skill.gradient} h-2 rounded-full`}
                                        />
                                    </div>
                                    <p className="text-xs mt-1 text-slate-500 dark:text-slate-400">
                                        {skill.level}
                                    </p>
                                </div>
                            </Tilt>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;