import React from "react";
import { CometCard } from "./CometCard";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface Feature {
    id: string;
    icon: string;
    title: string;
    description: string;
    badge?: string | null;
}

export const FeaturesHoverGrid = ({ items }: { items: Feature[] }) => {
    return (
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {items.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="h-full"
                >
                    <CometCard className="h-full" darkCard={false}>
                        <div className="relative h-full p-8 rounded-2xl bg-white dark:bg-[#121A3E] border border-slate-200 dark:border-white/5 transition-all duration-200 flex flex-col items-start text-left z-10">
                            {item.badge && (
                                <div className="mb-4">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border bg-[#8BE593]/10 text-[#2f6333] dark:text-[#8BE593] border-[#8BE593]/20">
                                        {item.badge}
                                    </span>
                                </div>
                            )}

                            <div className="flex items-start gap-4 mb-4">
                                <div className="shrink-0 w-12 h-12 bg-[#47D8FB]/10 rounded-xl flex items-center justify-center text-[#35bcdb] dark:text-[#47D8FB] group-hover:scale-110 transition-all duration-200">
                                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white pt-2 transition-colors duration-200">
                                    {item.title}
                                </h3>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors duration-200">
                                {item.description}
                            </p>
                        </div>
                    </CometCard>
                </motion.div>
            ))}
        </div>
    );
};
