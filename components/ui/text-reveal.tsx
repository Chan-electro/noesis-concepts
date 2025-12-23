// @ts-nocheck
'use client';

import { FC, ReactNode, useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { cn } from '../../lib/utils';

interface TextRevealProps {
    text: string;
    className?: string;
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
    delay?: number;
    duration?: number;
}

export default function TextReveal({
    text,
    className,
    tag: Tag = 'h2',
    delay = 0,
    duration = 0.5
}: TextRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    const words = text.split(" ");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i + delay },
        }),
    };

    const child: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                duration: duration
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                duration: duration
            },
        },
    };

    return (
        <Tag ref={ref} className={cn("flex flex-wrap", className)}>
            <motion.div
                style={{ display: "flex", flexWrap: "wrap" }}
                variants={container}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                {words.map((word, idx) => (
                    <motion.span variants={child} key={idx} className="mr-[0.2em] last:mr-0 inline-block">
                        {word}
                    </motion.span>
                ))}
            </motion.div>
        </Tag>
    );
}
