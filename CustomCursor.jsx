import React, { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const CustomCursor = () => {
    const [cursorType, setCursorType] = useState("default");
    const [text, setText] = useState("");
    const [color, setColor] = useState("#a855f7");

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
    const smoothX = useSpring(cursorX, springConfig);
    const smoothY = useSpring(cursorY, springConfig);

    const updateMouse = useCallback((e) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
    }, [cursorX, cursorY]);

    useEffect(() => {
        const handleHover = (e) => {
            const target = e.target;

            const isClickable =
                target.closest("button") ||
                target.closest("a") ||
                target.closest("[data-cursor='pointer']");

            const isViewable = target.closest("[data-cursor='view']");

            const isText = ["P", "SPAN", "H1", "H2", "H3", "LI"].includes(
                target.tagName
            );

            if (isClickable) {
                setCursorType("button");
                setText(target.getAttribute("data-cursor-text") || "Click");
            } else if (isViewable) {
                setCursorType("view");
                setText("View");
            } else if (isText) {
                setCursorType("text");
                setText("");
            } else {
                setCursorType("default");
                setText("");
            }
        };

        const handleSectionColor = () => {
            const sections = document.querySelectorAll("section");
            const center = window.innerHeight / 2;

            sections.forEach((sec) => {
                const rect = sec.getBoundingClientRect();
                if (rect.top <= center && rect.bottom >= center) {
                    const newColor = sec.getAttribute("data-cursor-color");
                    if (newColor) setColor(newColor);
                }
            });
        };

        window.addEventListener("mousemove", updateMouse);
        window.addEventListener("mouseover", handleHover);
        window.addEventListener("scroll", handleSectionColor);

        return () => {
            window.removeEventListener("mousemove", updateMouse);
            window.removeEventListener("mouseover", handleHover);
            window.removeEventListener("scroll", handleSectionColor);
        };
    }, [updateMouse]);

    // Disable on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">

            {/* ⚡ RADIAL GLOW */}
            <motion.div
                className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full opacity-20"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: "-50%",
                    translateY: "-50%",
                    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            {/* 🔥 MAIN CURSOR */}
            <motion.div
                className="absolute top-0 left-0 flex items-center justify-center rounded-full border border-white/20"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: "-50%",
                    translateY: "-50%",
                    backdropFilter: "blur(4px)",
                    mixBlendMode: cursorType === "text" ? "difference" : "normal",
                }}
                animate={{
                    width: cursorType === "button" || cursorType === "view" ? 80 : 20,
                    height: cursorType === "button" || cursorType === "view" ? 80 : 20,
                    backgroundColor:
                        cursorType === "text"
                            ? "rgba(255,255,255,1)"
                            : "rgba(255,255,255,0.1)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                <AnimatePresence>
                    {text && (
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="text-[10px] font-bold uppercase tracking-widest text-white"
                        >
                            {text}
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* ✨ DOT CENTER */}
            <motion.div
                className="absolute w-1.5 h-1.5 bg-white rounded-full z-10"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            />
        </div>
    );
};

export default CustomCursor;