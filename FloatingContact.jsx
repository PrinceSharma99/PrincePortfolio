import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import whatsappLogo from "../assets/whatsapp.png";

const FloatingContact = () => {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi 👋 Welcome to my portfolio!", sender: "bot" }
    ]);
    const [typing, setTyping] = useState(false);

    const phoneNumber = "919973250323";
    const whatsappLink = `https://wa.me/${phoneNumber}?text=Hi I visited your portfolio!`;

    // 🔔 Sound
    const playSound = () => {
        const audio = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
        audio.play();
    };

    // 🤖 Fake AI reply
    const botReply = (userText) => {
        setTyping(true);

        setTimeout(() => {
            let reply = "Thanks for reaching out! 😊";

            if (userText.toLowerCase().includes("project")) {
                reply = "You can check my projects section above 🚀";
            } else if (userText.toLowerCase().includes("hire")) {
                reply = "Awesome! Let's connect on WhatsApp 👍";
            } else if (userText.toLowerCase().includes("hello")) {
                reply = "Hey there! How can I help you today?";
            }

            setMessages((prev) => [...prev, { text: reply, sender: "bot" }]);
            setTyping(false);
            playSound();
        }, 1500);
    };

    const sendMessage = (text) => {
        setMessages((prev) => [...prev, { text, sender: "user" }]);
        botReply(text);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9990] flex flex-col items-end gap-3">

            {/* CHAT BOX */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.9 }}
                        className="w-80 h-[420px] rounded-2xl shadow-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 border overflow-hidden flex flex-col"
                    >
                        {/* HEADER */}
                        <div className="bg-[#25D366] p-4 flex items-center gap-3">
                            <img src={whatsappLogo} className="w-10 h-10" />
                            <div>
                                <h4 className="text-white font-semibold">AI Assistant</h4>
                                <span className="text-xs text-white/80 flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                                    Online
                                </span>
                            </div>
                        </div>

                        {/* MESSAGES */}
                        <div className="flex-1 p-3 overflow-y-auto space-y-2 text-sm">
                            {messages.map((msg, i) => (
                                <div
                                    key={i}
                                    className={`px-3 py-2 rounded-lg max-w-[75%] ${msg.sender === "bot"
                                            ? "bg-gray-200 dark:bg-slate-700"
                                            : "bg-[#25D366] text-white ml-auto"
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            ))}

                            {/* Typing */}
                            {typing && (
                                <div className="bg-gray-200 dark:bg-slate-700 px-3 py-2 rounded-lg w-fit">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* QUICK BUTTONS */}
                        <div className="p-2 flex gap-2 flex-wrap">
                            {["Hello", "My Projects", "Hire me"].map((btn) => (
                                <button
                                    key={btn}
                                    onClick={() => sendMessage(btn)}
                                    className="text-xs bg-gray-200 dark:bg-slate-700 px-2 py-1 rounded-md"
                                >
                                    {btn}
                                </button>
                            ))}
                        </div>

                        {/* WHATSAPP CTA */}
                        <div className="p-3">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                className="block text-center bg-[#25D366] text-white py-2 rounded-lg font-medium hover:bg-[#1da851]"
                            >
                                Continue on WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* FLOATING BUTTON WITH GLOW */}
            <motion.button
                onClick={() => setOpen(!open)}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative w-14 h-14 rounded-full flex items-center justify-center"
            >
                {/* OUTER PULSE RING */}
                <span className="absolute w-full h-full rounded-full bg-[#25D366] opacity-30 animate-ping"></span>

                {/* SOFT GLOW */}
                <span className="absolute w-20 h-20 rounded-full bg-[#25D366] blur-2xl opacity-40 transition"></span>

                {/* MAIN BUTTON */}
                <div className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/40 relative z-10">
                    <img src={whatsappLogo} className="w-8 h-8" />
                </div>
            </motion.button>
        </div>
    );
};

export default FloatingContact;