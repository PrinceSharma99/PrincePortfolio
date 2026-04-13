import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding relative bg-slate-100/50 dark:bg-slate-900/30 overflow-hidden">

            {/* 🔥 Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/30 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/30 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
                            Get In Touch
                        </h2>

                        <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 max-w-md">
                            Have a project in mind? Let’s build something amazing together 🚀
                        </p>

                        <div className="space-y-6">

                            {/* EMAIL */}
                            <a href="mailto:princesharma997325@gmail.com" className="flex items-center gap-4 group">
                                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 shadow-md group-hover:shadow-purple-500/40">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm uppercase font-semibold text-slate-500">Email</p>
                                    <p className="text-lg text-slate-700 dark:text-slate-200 group-hover:text-purple-500 transition">
                                        princesharma997325@gmail.com
                                    </p>
                                </div>
                            </a>

                            {/* LINKEDIN */}
                            <a href="https://www.linkedin.com/in/prince-sharma-online" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-md group-hover:shadow-blue-500/40">
                                    <Linkedin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm uppercase font-semibold text-slate-500">LinkedIn</p>
                                    <p className="text-lg text-slate-700 dark:text-slate-200 group-hover:text-blue-500 transition">
                                        prince-sharma-online
                                    </p>
                                </div>
                            </a>

                            {/* GITHUB */}
                            <a href="https://github.com/PrinceSharma99" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                                <div className="p-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-black group-hover:text-white transition-all duration-300 shadow-md group-hover:shadow-black/40">
                                    <Github size={20} />
                                </div>
                                <div>
                                    <p className="text-sm uppercase font-semibold text-slate-500">GitHub</p>
                                    <p className="text-lg text-slate-700 dark:text-slate-200 group-hover:text-black dark:group-hover:text-white transition">
                                        PrinceSharma99
                                    </p>
                                </div>
                            </a>

                        </div>

                    </motion.div>

                    {/* RIGHT SIDE FORM */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="relative"
                    >
                        {/* Gradient Border */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-20"></div>

                        <div className="relative p-8 rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-slate-800/40 border border-white/20">

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition"
                                    />

                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition"
                                    />
                                </div>

                                <input
                                    type="text"
                                    placeholder="Subject"
                                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition"
                                />

                                <textarea
                                    rows="4"
                                    placeholder="Your Message"
                                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition resize-none"
                                />

                                {/* BUTTON */}
                                <button className="w-full relative overflow-hidden px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 group">

                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        Send Message
                                        <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                                    </span>

                                    {/* Shine */}
                                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition"></span>
                                </button>

                            </form>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;