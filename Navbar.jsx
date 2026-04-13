import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Sun, Moon, Download } from 'lucide-react';

/* WhatsApp Icon */
const WhatsappIcon = ({ size = 24, className = "" }) => (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" className={className}>
        <path d="M16 .396C7.164.396 0 7.56 0 16.396c0 2.89.755 5.59 2.073 7.93L.12 32l7.89-2.067A15.9 15.9 0 0 0 16 32c8.837 0 16-7.164 16-16S24.837.396 16 .396zm0 29.23c-2.63 0-5.1-.77-7.17-2.1l-.51-.31-4.68 1.23 1.25-4.56-.33-.53A13.47 13.47 0 0 1 2.53 16.4c0-7.43 6.04-13.47 13.47-13.47s13.47 6.04 13.47 13.47-6.04 13.47-13.47 13.47z" />
    </svg>
);

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    /* Theme */
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    /* Scroll */
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl shadow-lg py-3 border-b border-white/20 dark:border-white/10'
                : 'bg-transparent py-5'
            }`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

                {/* Logo */}
                <a href="#" className="text-2xl font-bold tracking-wide">
                    PRINCE.ONLINE
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">

                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white transition"
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* Resume */}
                    <a
                        href="/resume.pdf"
                        download
                        className="flex items-center gap-2 px-4 py-2 rounded-full 
                        bg-black text-white text-sm 
                        dark:bg-white dark:text-black
                        hover:scale-105 transition"
                    >
                        <Download size={16} />
                        Resume
                    </a>

                    {/* Icons */}
                    <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-slate-300 dark:border-white/10">

                        {/* WhatsApp */}
                        <a href="https://wa.me/919973250323" className="text-green-500 hover:scale-110 transition">
                            <WhatsappIcon size={20} />
                        </a>

                        {/* GitHub */}
                        <a href="https://github.com/PrinceSharma99">
                            <Github size={20} className="text-black dark:text-white hover:scale-110 transition" />
                        </a>

                        {/* LinkedIn */}
                        <a href="https://linkedin.com/in/prince-sharma-online">
                            <Linkedin size={20} className="text-[#0A66C2] hover:scale-110 transition" />
                        </a>

                        {/* Theme */}
                        <button onClick={toggleTheme}>
                            {theme === 'dark' ? (
                                <Sun size={20} className="text-yellow-400 hover:rotate-180 transition duration-500" />
                            ) : (
                                <Moon size={20} className="text-purple-500 hover:-rotate-12 transition duration-500" />
                            )}
                        </button>

                    </div>
                </div>

                {/* Mobile Button */}
                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-lg py-6 flex flex-col items-center space-y-6">

                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)}>
                            {link.name}
                        </a>
                    ))}

                    <a href="/resume.pdf" download className="flex items-center gap-2 px-5 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black">
                        <Download size={16} />
                        Resume
                    </a>

                    <div className="flex space-x-6 pt-4 border-t w-full justify-center">
                        <WhatsappIcon size={24} className="text-green-500" />
                        <Github size={24} className="text-black dark:text-white" />
                        <Linkedin size={24} className="text-[#0A66C2]" />
                        <button onClick={toggleTheme}>
                            {theme === 'dark' ? (
                                <Sun size={24} className="text-yellow-400" />
                            ) : (
                                <Moon size={24} className="text-purple-500" />
                            )}
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;