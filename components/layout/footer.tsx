"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

const navigation = {
    products: [
        { name: "Project Management", href: "/products#project-management" },
        { name: "Field Operations", href: "/products#field-operations" },
        { name: "Bidding & Estimation", href: "/products#bidding" },
        { name: "Analytics & BI", href: "/products#analytics" },
    ],
    company: [
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ],
};

export function Footer() {
    return (
        <footer className="relative bg-primary text-white overflow-hidden">
            {/* Top gradient line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

            {/* Decorative gradient orbs */}
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

            <Container className="relative z-10">
                {/* Main footer content */}
                <div className="py-16 md:py-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                        {/* Brand column */}
                        <div className="lg:col-span-2">
                            <Link href="/" className="inline-block mb-6">
                                <span
                                    className="text-3xl font-bold tracking-tight"
                                    style={{ fontFamily: 'var(--font-display)' }}
                                >
                                    Primetop
                                </span>
                            </Link>
                            <p className="text-white/60 max-w-sm mb-8 leading-relaxed">
                                Built by construction owners who understand your challenges because we've lived them.
                                One platform for your entire construction workflow.
                            </p>

                            {/* Contact CTA */}
                            <motion.a
                                href="mailto:sgmaca@primetop.tech"
                                className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white/15 rounded-full transition-colors group"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Mail className="w-5 h-5 text-secondary" />
                                <span className="font-medium">sgmaca@primetop.tech</span>
                                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </motion.a>
                        </div>

                        {/* Products column */}
                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">
                                Products
                            </h4>
                            <ul className="space-y-4">
                                {navigation.products.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="text-white/60 hover:text-white transition-colors inline-flex items-center gap-1 group"
                                        >
                                            <span>{item.name}</span>
                                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0 transition-all" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company column */}
                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">
                                Company
                            </h4>
                            <ul className="space-y-4">
                                {navigation.company.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="text-white/60 hover:text-white transition-colors inline-flex items-center gap-1 group"
                                        >
                                            <span>{item.name}</span>
                                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0 transition-all" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-white/40">
                        © {new Date().getFullYear()} Primetop, Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-white/40">
                        <Link href="/privacy" className="hover:text-white/60 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white/60 transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
