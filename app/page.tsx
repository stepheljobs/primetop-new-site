"use client";

import { Container } from "@/components/ui/container";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  HardHat,
  FileBarChart,
  PieChart,
  Zap,
  Shield,
  Building2,
  Users,
  Target,
} from "lucide-react";
import { useRef, useEffect, useState } from "react";

// Animated counter hook
function useCounter(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return { count, nodeRef };
}

// Magnetic button component
function MagneticButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: xSpring, y: ySpring }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Animated text reveal
function TextReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.4, 0.25, 1]
      }}
      className="block"
    >
      {children}
    </motion.span>
  );
}

// Floating icon component
function FloatingIcon({
  icon: Icon,
  delay = 0,
  className = ""
}: {
  icon: React.ElementType;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -15, 0],
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: {
          duration: 4 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + Math.random(),
        },
      }}
      className={`absolute p-4 rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/50 ${className}`}
    >
      <Icon className="w-6 h-6 text-secondary" />
    </motion.div>
  );
}

// Feature card with hover effects
function FeatureCard({
  feature,
  index
}: {
  feature: typeof products[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1]
      }}
    >
      <motion.div
        className="premium-card group cursor-pointer h-full"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="icon-wrapper mb-6">
          <feature.icon className="w-7 h-7 text-secondary group-hover:text-primary transition-colors duration-300" />
        </div>

        <h3
          className="text-xl font-semibold text-primary mb-3 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {feature.title}
        </h3>

        <p className="text-muted leading-relaxed mb-4">
          {feature.description}
        </p>

        <motion.div
          className="flex items-center text-sm font-medium text-secondary gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ x: -10 }}
          whileHover={{ x: 0 }}
        >
          Learn more
          <ArrowRight className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Stat card with counter animation
function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { count, nodeRef } = useCounter(stat.numericValue, 2500);

  return (
    <motion.div
      ref={nodeRef}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="text-center group"
    >
      <motion.div
        className="relative inline-block"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <span
          className="text-5xl md:text-6xl font-bold gradient-text-animated block mb-2"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {stat.prefix}{count.toLocaleString()}{stat.suffix}
        </span>
        <motion.div
          className="absolute -inset-4 bg-gradient-to-r from-secondary/20 via-transparent to-accent/20 rounded-2xl opacity-0 group-hover:opacity-100 -z-10 blur-xl"
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      <p className="text-muted text-lg font-medium">{stat.label}</p>
    </motion.div>
  );
}

// Value proposition card
function ValueCard({
  item,
  index
}: {
  item: typeof values[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1]
      }}
      className="flex items-start gap-4"
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 flex items-center justify-center">
        <item.icon className="w-6 h-6 text-secondary" />
      </div>
      <div>
        <h4
          className="text-lg font-semibold text-primary mb-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {item.title}
        </h4>
        <p className="text-muted text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background orbs */}
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
        <div className="hero-orb hero-orb-3" aria-hidden="true" />

        {/* Geometric grid pattern */}
        <div className="absolute inset-0 geo-grid opacity-50" aria-hidden="true" />

        {/* Floating icons */}
        <FloatingIcon icon={Calendar} delay={0.2} className="top-[15%] left-[8%] hidden lg:block" />
        <FloatingIcon icon={HardHat} delay={0.4} className="top-[25%] right-[12%] hidden lg:block" />
        <FloatingIcon icon={PieChart} delay={0.6} className="bottom-[30%] left-[5%] hidden lg:block" />
        <FloatingIcon icon={Shield} delay={0.8} className="bottom-[20%] right-[8%] hidden lg:block" />
        <FloatingIcon icon={Zap} delay={1.0} className="top-[40%] right-[25%] hidden xl:block" />

        <Container className="relative z-10 py-20 md:py-32">
          <div className="max-w-5xl mx-auto text-center">

            {/* Main headline */}
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <TextReveal>
                <span className="gradient-text-animated">Construction</span>
              </TextReveal>
              <TextReveal delay={0.1}>
                <span className="text-primary">Software</span>
              </TextReveal>
              <TextReveal delay={0.3}>
                <span className="text-muted text-3xl md:text-4xl lg:text-5xl block mt-4">Built by Construction Owners</span>
              </TextReveal>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              We create specialized software for the construction industry.
              Each product solves real challenges because{" "}
              <span className="text-primary font-medium">we've lived them</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <MagneticButton>
                <Link
                  href="/products"
                  className="btn-premium inline-flex items-center gap-2"
                >
                  <span>View Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/about"
                  className="btn-outline-premium inline-flex items-center gap-2"
                >
                  <span>About Us</span>
                </Link>
              </MagneticButton>
            </motion.div>
          </div>
        </Container>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Who We Are Section */}
      <section className="relative py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-widest mb-4">
                Who We Are
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Construction owners{" "}
                <span className="gradient-text">building solutions</span>
              </h2>
              <p className="text-lg text-muted leading-relaxed mb-8">
                Primetop Technologies was founded by construction industry veterans who
                experienced firsthand the challenges of managing complex projects.
                We're not outsiders trying to "disrupt" — we're builders creating
                the tools we wished we had.
              </p>

              <MagneticButton>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-secondary font-medium hover:gap-3 transition-all"
                >
                  <span>Learn our story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Right - Values */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              {values.map((item, index) => (
                <ValueCard key={item.title} item={item} index={index} />
              ))}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Products Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-slate-50/50">
        {/* Background pattern */}
        <div className="absolute inset-0 geo-dots" aria-hidden="true" />

        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-semibold text-secondary uppercase tracking-widest mb-4"
            >
              Our Products
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Built for{" "}
              <span className="gradient-text">construction</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted leading-relaxed"
            >
              Specialized tools designed for real construction workflows —
              each solving a critical challenge in the industry.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product, index) => (
              <FeatureCard key={product.title} feature={product} index={index} />
            ))}
          </div>

          {/* View all products link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-12"
          >
            <MagneticButton>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-secondary font-medium hover:gap-3 transition-all"
              >
                <span>View all products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
          </motion.div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 md:py-32 bg-primary overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Trusted by the industry
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/60"
            >
              Our software powers construction projects across the country
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight block mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="gradient-text-animated">Let's talk</span>
            </span>

            <p className="text-xl md:text-2xl text-muted max-w-xl mx-auto mb-10">
              Interested in learning more about our products?
              We'd love to hear from you.
            </p>

            <MagneticButton>
              <Link
                href="/contact"
                className="btn-premium inline-flex items-center gap-3 text-lg px-10 py-5"
              >
                <span>Get in Touch</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </Link>
            </MagneticButton>
          </motion.div>
        </Container>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      </section>
    </div>
  );
}

const products = [
  {
    title: "Project Management",
    description:
      "Scheduling, resource allocation, budget tracking, and document control for construction projects.",
    icon: Calendar,
  },
  {
    title: "Field Operations",
    description:
      "Mobile apps for on-site teams. Daily reporting, safety tracking, and real-time updates.",
    icon: HardHat,
  },
  {
    title: "Bidding & Estimation",
    description:
      "Accurate cost estimation, bid management, and proposal generation for contractors.",
    icon: FileBarChart,
  },
  {
    title: "Analytics & BI",
    description:
      "Powerful dashboards and reporting to drive better business decisions.",
    icon: PieChart,
  },
];

const values = [
  {
    title: "Industry Expertise",
    description: "Founded by construction professionals with decades of hands-on experience.",
    icon: Building2,
  },
  {
    title: "Real-World Solutions",
    description: "Every feature is designed to solve actual problems we've encountered on job sites.",
    icon: Target,
  },
  {
    title: "Built for You",
    description: "We speak your language — submittals, RFIs, change orders, punch lists.",
    icon: Users,
  },
];

const stats = [
  { label: "Active Projects", numericValue: 500, prefix: "", suffix: "+" },
  { label: "Construction Value Managed", numericValue: 2, prefix: "$", suffix: "B+" },
  { label: "Industry Professionals Served", numericValue: 10000, prefix: "", suffix: "+" },
];
