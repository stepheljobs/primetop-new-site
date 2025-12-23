"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Building2, Globe, Code, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative pt-24 md:pt-32 pb-16 overflow-hidden">
                {/* Background elements */}
                <div className="absolute inset-0 geo-grid opacity-30" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />

                <Container className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-widest mb-4">
                            Our Story
                        </span>
                        <h1
                            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary mb-6"
                            style={{ fontFamily: 'var(--font-display)' }}
                        >
                            We've been in{" "}
                            <span className="gradient-text">your boots</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted max-w-2xl mx-auto leading-relaxed">
                            Primetop wasn't founded by techies looking to disrupt an industry they
                            didn't understand. We built it because we needed it for our own construction business.
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* Founders Story Section */}
            <section className="py-16 md:py-24">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-16"
                        >
                            <h2
                                className="text-3xl md:text-4xl font-bold text-primary mb-8"
                                style={{ fontFamily: 'var(--font-display)' }}
                            >
                                Where it all began
                            </h2>

                            <div className="prose prose-lg max-w-none text-muted">
                                <p className="text-lg leading-relaxed mb-6">
                                    Primetop started with a simple realization: as construction projects
                                    grow in scale and complexity, the tools we use need to evolve with them.
                                </p>
                                <p className="text-lg leading-relaxed mb-6">
                                    After managing over ₱100 million worth of construction projects in the
                                    Philippines, it became clear that a more modern, technology-driven approach
                                    was essential to keep up with the evolving demands of the industry.
                                </p>
                            </div>
                        </motion.div>

                        {/* Founder Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                            {/* Allan */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="premium-card"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center">
                                        <Building2 className="w-8 h-8 text-secondary" />
                                    </div>
                                    <div>
                                        <h3
                                            className="text-xl font-bold text-primary"
                                            style={{ fontFamily: 'var(--font-display)' }}
                                        >
                                            Allan
                                        </h3>
                                        <p className="text-sm text-muted">Co-Founder • Construction</p>
                                    </div>
                                </div>

                                <p className="text-muted leading-relaxed mb-4">
                                    Allan leads Alchedy, his construction company in the Philippines. But his
                                    expertise was forged abroad — working as a Project Manager in Singapore,
                                    where he managed construction projects worth billions in Singaporean dollars.
                                </p>
                                <p className="text-muted leading-relaxed">
                                    He brought that world-class experience back home to build his own company.
                                    Now, all the professional processes and methodologies he learned are being
                                    transformed into software — so every construction company in the Philippines
                                    can operate at the same standard.
                                </p>
                            </motion.div>

                            {/* Stephel */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="premium-card"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                                        <Code className="w-8 h-8 text-accent" />
                                    </div>
                                    <div>
                                        <h3
                                            className="text-xl font-bold text-primary"
                                            style={{ fontFamily: 'var(--font-display)' }}
                                        >
                                            Stephel
                                        </h3>
                                        <p className="text-sm text-muted">Co-Founder • Technology</p>
                                    </div>
                                </div>

                                <p className="text-muted leading-relaxed mb-4">
                                    Stephel is an Engineering Manager at a data analytics company, with deep
                                    expertise in building scalable software platforms that handle complex
                                    real-world problems.
                                </p>
                                <p className="text-muted leading-relaxed">
                                    When he saw the challenges Allan faced — and the opportunity to bring
                                    modern technology to an underserved industry — he knew they could build
                                    something meaningful together. A platform designed specifically for
                                    Philippine construction companies.
                                </p>
                            </motion.div>
                        </div>

                        {/* The Vision */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
                        >
                            {/* Background decoration */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-[60px]" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <Globe className="w-6 h-6 text-secondary" />
                                    <span className="text-sm font-semibold uppercase tracking-widest text-white/60">
                                        Our Vision
                                    </span>
                                </div>

                                <h3
                                    className="text-2xl md:text-3xl font-bold mb-4"
                                    style={{ fontFamily: 'var(--font-display)' }}
                                >
                                    Elevating Philippine construction to global standards
                                </h3>

                                <p className="text-lg text-white/70 leading-relaxed mb-6">
                                    Every process, every best practice, every methodology that makes
                                    international construction projects run smoothly — we're turning them
                                    into accessible software tools. So that construction companies across
                                    the Philippines can compete on a global level.
                                </p>

                                <Link
                                    href="/products"
                                    className="inline-flex items-center gap-2 text-secondary font-medium hover:gap-3 transition-all"
                                >
                                    <span>See what we're building</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Mission Section */}
            <section className="py-16 md:py-24 bg-slate-50/50">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-widest mb-4">
                            Our Mission
                        </span>
                        <blockquote
                            className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary leading-tight"
                            style={{ fontFamily: 'var(--font-display)' }}
                        >
                            "To give Philippine construction professionals the modern tools
                            they need to build better — without the digital headaches."
                        </blockquote>
                    </motion.div>
                </Container>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h2
                            className="text-3xl md:text-4xl font-bold text-primary mb-4"
                            style={{ fontFamily: 'var(--font-display)' }}
                        >
                            Want to learn more?
                        </h2>
                        <p className="text-lg text-muted mb-8 max-w-lg mx-auto">
                            We'd love to tell you more about what we're building and how it can help your projects.
                        </p>
                        <Link
                            href="/contact"
                            className="btn-premium inline-flex items-center gap-2"
                        >
                            <span>Get in Touch</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </Container>
            </section>
        </div>
    );
}
