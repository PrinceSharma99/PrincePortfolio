import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Award, ChevronDown, FileText, Download, X } from 'lucide-react';

const Education = () => {
    const [active, setActive] = useState(null);
    const [preview, setPreview] = useState(null);

    const education = [
        {
            title: 'Bachelor of Computer Applications (BCA)',
            subtitle: 'Artificial Intelligence & Machine Learning',
            year: '2023 - 2026',
            desc: 'Focused on intelligent systems, data structures, and AI-based problem solving with real-world applications.',
        },
        {
            title: '12th (PCM)',
            subtitle: 'Science Stream',
            year: '2020 - 2022',
            desc: 'Strong foundation in Physics, Chemistry, and Mathematics with analytical thinking.',
        },
        {
            title: '10th (Matriculation)',
            subtitle: 'Computer Applications',
            year: '2018 - 2020',
            desc: 'Developed basic programming and computer fundamentals.',
        },
    ];

    const certifications = [
        {
            title: 'Google Android Developer Virtual Internship',
            org: 'Eduskills Foundation',
            year: 'Jul - Sep 2025',
            desc: 'Hands-on experience with ML models and AI tools.',
            link: '/certificates/google-android-developer.pdf',
        },
        {
            title: 'Gen AI Virtual Internship',
            org: 'Eduskills Foundation',
            year: 'Oct - Dec 2025',
            desc: 'Worked on cloud-based AI applications and deployment.',
            link: '/certificates/gen-ai.pdf',
        },
        {
            title: 'Machine Learning & Data Science',
            org: 'Eduskills Foundation',
            year: 'Jan - Mar 2026',
            desc: 'Explored data preprocessing, ML algorithms, and model evaluation.',
            link: '/certificates/ml-ds.pdf',
        },
        {
            title: 'Full Stack Development',
            org: 'Eduskills Foundation',
            year: 'Oct - Dec 2024',
            desc: 'Built full-stack web apps using modern technologies.',
            link: '/certificates/fullstack.pdf',
        },
    ];

    const TimelineCard = ({ item, index }) => (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative group"
        >
            {/* Timeline Dot */}
            <div className="absolute -left-6 top-6 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-white dark:border-slate-900 shadow-md"></div>

            {/* Card */}
            <div
                onClick={() => setActive(active === index ? null : index)}
                className="relative bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl border border-slate-200 dark:border-slate-700 p-6 rounded-2xl cursor-pointer 
                hover:scale-[1.03] hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300"
            >
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 blur"></div>

                <div className="relative z-10">
                    <div className="flex justify-between items-center">
                        <h4 className="text-lg font-semibold text-slate-800 dark:text-white">
                            {item.title}
                        </h4>
                        <ChevronDown
                            className={`transition ${active === index
                                ? "rotate-180 text-purple-500"
                                : "text-slate-400"
                                }`}
                        />
                    </div>

                    <p className="text-purple-500 text-sm mt-1">
                        {item.subtitle || item.org}
                    </p>

                    <span className="text-xs text-slate-500">
                        {item.year}
                    </span>

                    {/* Expand */}
                    <AnimatePresence>
                        {active === index && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3"
                            >
                                <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
                                    {item.desc}
                                </p>

                                {/* Buttons */}
                                {item.link && (
                                    <div className="flex gap-3 flex-wrap">
                                        {/* View */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setPreview(item.link);
                                            }}
                                            className="flex items-center gap-2 px-4 py-2 text-xs font-medium 
                                            bg-gradient-to-r from-purple-500 to-pink-500 text-white 
                                            rounded-lg shadow-md hover:scale-105 transition"
                                        >
                                            <FileText size={14} />
                                            View
                                        </button>

                                        {/* Download */}
                                        <a
                                            href={item.link}
                                            download
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-2 px-4 py-2 text-xs font-medium 
                                            border border-purple-500 text-purple-500 rounded-lg 
                                            hover:bg-purple-500 hover:text-white transition"
                                        >
                                            <Download size={14} />
                                            Download
                                        </a>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );

    return (
        <section className="section-padding relative bg-slate-100 dark:bg-slate-900 overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
                        Education & Certifications
                    </h2>
                    <p className="text-slate-500 mt-3">
                        My academic journey and achievements 🚀
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Education */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="text-purple-500" />
                            <h3 className="text-2xl font-semibold">Education</h3>
                        </div>

                        <div className="relative border-l pl-8 space-y-8">
                            {education.map((item, index) => (
                                <TimelineCard key={index} item={item} index={index} />
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <Award className="text-pink-500" />
                            <h3 className="text-2xl font-semibold">Certifications</h3>
                        </div>

                        <div className="relative border-l pl-8 space-y-8">
                            {certifications.map((item, index) => (
                                <TimelineCard key={index} item={item} index={index} />
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* 🔥 PDF Preview Modal */}
            <AnimatePresence>
                {preview && (
                    <motion.div
                        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative w-[90%] h-[90%] bg-white rounded-xl overflow-hidden">

                            {/* Close */}
                            <button
                                onClick={() => setPreview(null)}
                                className="absolute top-3 right-3 z-50 bg-black/70 text-white p-2 rounded-full"
                            >
                                <X size={18} />
                            </button>

                            {/* PDF */}
                            <iframe
                                src={preview}
                                title="Certificate"
                                className="w-full h-full"
                            ></iframe>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Education;