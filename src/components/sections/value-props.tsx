"use client";

import { Section } from "@/components/section";
import { siteConfig } from "@/lib/config";
import { motion } from "framer-motion";
import {
    ShieldCheck,
    Sparkles,
    UserX,
    Rocket,
    GitBranch,
    Layers,
} from "lucide-react";

const icons = [
    <ShieldCheck key="shield" className="h-5 w-5" />,
    <Sparkles key="sparkles" className="h-5 w-5" />,
    <UserX key="userx" className="h-5 w-5" />,
    <Rocket key="rocket" className="h-5 w-5" />,
    <GitBranch key="git" className="h-5 w-5" />,
    <Layers key="layers" className="h-5 w-5" />,
];

export function ValueProps() {
    const valueProps = siteConfig.valueProps;

    return (
        <Section id="why-servly" title="Why Servly?">
            <div className="border-x border-t">
                {/* Tagline header */}
                <div className="border-b p-8 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-base text-muted-foreground max-w-2xl mx-auto"
                    >
                        {siteConfig.taglines.secondary}
                    </motion.p>
                </div>

                {/* Value props grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {valueProps.map((prop, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`
                flex flex-col gap-y-3 p-6 border-b transition-colors hover:bg-secondary/20
                md:[&:nth-child(odd)]:border-r
                lg:border-r lg:[&:nth-child(3n)]:border-r-0
                lg:[&:nth-child(n+4)]:border-b-0
              `}
                        >
                            <div className="bg-gradient-to-b from-primary to-primary/80 p-2 rounded-xl text-white w-fit">
                                {icons[index]}
                            </div>
                            <h3 className="text-lg font-medium text-card-foreground">
                                {prop.headline}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {prop.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
