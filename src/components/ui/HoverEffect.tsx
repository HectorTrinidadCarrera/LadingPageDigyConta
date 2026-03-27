"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";
import Button from "../common/Button";
import { Button as MovingBorderButton } from "./moving-border";

interface HoverEffectItem {
    id?: string;
    title: string;
    description: string;
    badge?: string;
    price?: string;
    currency?: string;
    period?: string;
    features?: string[];
    ctaText?: string;
    ctaLink?: string;
    note?: string;
}

export const HoverEffect = ({
    items,
    className,
}: {
    items: HoverEffectItem[];
    className?: string;
}) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div
            className={cn(
                "grid grid-cols-1 py-10",
                className
            )}
        >
            {items.map((item, idx) => (
                <div
                    key={idx}
                    className="relative group block p-2 h-full w-full"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <AnimatePresence>
                        {hoveredIndex === idx && (
                            <motion.span
                                className="absolute inset-0 h-full w-full bg-[#47D8FB]/10 dark:bg-[#47D8FB]/5 block rounded-3xl"
                                layoutId="hoverBackground"
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: 1,
                                    transition: { duration: 0.15 },
                                }}
                                exit={{
                                    opacity: 0,
                                    transition: { duration: 0.15, delay: 0.2 },
                                }}
                            />
                        )}
                    </AnimatePresence>
                    <Card>
                        <div className="flex flex-col h-full">
                            {item.badge && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30">
                                    <span className="inline-flex items-center px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                                        {item.badge}
                                    </span>
                                </div>
                            )}

                            <CardTitle>{item.title}</CardTitle>

                            <div className="my-6">
                                <span className="text-5xl font-extrabold text-slate-900 dark:text-slate-100">
                                    {item.currency}{item.price}
                                </span>
                                <span className="text-slate-500 dark:text-slate-400 ml-1 text-lg">
                                    /{item.period}
                                </span>
                            </div>

                            <CardDescription>{item.description}</CardDescription>

                            <div className="mt-8 space-y-4 flex-grow">
                                {item.features?.map((feature, i) => {
                                    const isDisabled = feature.startsWith('✕') || feature.startsWith('X ');
                                    const cleanFeature = feature.replace(/^[✕X]\s*/, '');
                                    return (
                                        <div key={i} className={cn("flex items-start gap-4", isDisabled ? "opacity-40" : "")}>
                                            <span className={cn(
                                                "material-symbols-outlined text-xl font-bold flex-shrink-0",
                                                isDisabled ? "text-slate-400" : "text-emerald-500 dark:text-emerald-400"
                                            )}>
                                                {isDisabled ? "close" : "check"}
                                            </span>
                                            <span className={cn(
                                                "text-sm",
                                                isDisabled ? "text-slate-400 line-through" : "text-slate-600 dark:text-slate-300 font-medium"
                                            )}>
                                                {cleanFeature}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-10">
                                <MovingBorderButton
                                    as="a"
                                    href={item.ctaLink}
                                    borderRadius="9999px"
                                    containerClassName={item.id === 'pro' || item.badge ? "h-14" : "h-12"}
                                    className={cn(
                                        "w-full justify-center py-4 text-sm font-bold tracking-widest uppercase",
                                        item.badge || item.id === 'pro' 
                                            ? "bg-blue-600 text-white border-none shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                                            : "bg-transparent dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                                    )}
                                >
                                    {item.ctaText}
                                </MovingBorderButton>
                                {item.note && (
                                    <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-4 uppercase tracking-tighter">
                                        {item.note}
                                    </p>
                                )}
                            </div>
                        </div>
                    </Card>
                </div>
            ))}
        </div>
    );
};

export const Card = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "rounded-[2.5rem] h-full w-full p-10 overflow-hidden bg-white dark:bg-[#0B1026] border border-slate-200 dark:border-white/[0.08] relative z-20 transition-all duration-300",
                className
            )}
        >
            <div className="relative z-50 h-full w-full">
                <div className="p-0 h-full w-full flex flex-col">{children}</div>
            </div>
        </div>
    );
};

export const CardTitle = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <h4 className={cn("text-slate-900 dark:text-slate-100 font-black tracking-tighter text-3xl uppercase mb-1", className)}>
            {children}
        </h4>
    );
};

export const CardDescription = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <p
            className={cn(
                "text-blue-600 dark:text-blue-400 font-bold tracking-widest leading-relaxed text-xs uppercase",
                className
            )}
        >
            {children}
        </p>
    );
};

export default HoverEffect;
