'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroSequence = () => {
    const texts = [
        "Hai...",
        "Gak kerasa ya, 2025 udah mau habis.",
        "Mungkin tahun ini berat buat dirimu...",
        "Tapi makasih ya, udah bertahan sampai detik ini.",
        "Sekarang coba tarik napas dulu..."
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < texts.length) {
            // Durasi per teks disesuaikan agar sempat dibaca
            const timer = setTimeout(() => setIndex(index + 1), 3500); 
            return () => clearTimeout(timer);
        }
    }, [index, texts.length]);

    return (
        <motion.div className="z-20 h-64 flex items-center justify-center px-6">
            <AnimatePresence mode="wait">
                {index < texts.length ? (
                    <motion.p
                        key={index}
                        initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-serif text-xl md:text-3xl text-gray-100 italic tracking-wide text-center leading-relaxed"
                    >
                        {texts[index]}
                    </motion.p>
                ) : null}
            </AnimatePresence>
        </motion.div>
    );
};

export default IntroSequence;