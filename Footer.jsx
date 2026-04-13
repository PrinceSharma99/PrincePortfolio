import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">

            {/* 🔥 Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto text-center relative z-10">

                {/* 🔥 Copyright */}
                <p className="text-1xl font-bold mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
                    © {new Date().getFullYear()} Prince Sharma. All rights reserved.
                </p>

                {/* 🔥 Tech Stack */}
                <p className="text-slate-500 dark:text-slate-500 text-xs">
                    Built with ❤️ using React, Tailwind CSS & Framer Motion
                </p>

                {/* 🔥 Small Divider Glow */}
                <div className="mt-6 h-[2px] w-32 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-60"></div>

            </div>
        </footer>
    );
};

export default Footer;