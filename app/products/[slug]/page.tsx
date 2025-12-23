import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Calendar, HardHat, FileBarChart, PieChart } from "lucide-react";
import { notFound } from "next/navigation";

// Data could be moved to a separate file
const products = {
    "project-management": {
        title: "Project Management",
        description: "Keep your projects on track, on time, and within budget.",
        features: [
            "Scheduling and timeline management",
            "Resource allocation",
            "Budget tracking",
            "Progress monitoring",
            "Document control"
        ],
        icon: Calendar
    },
    "field-operations": {
        title: "Field Operations",
        description: "Empower your field teams with mobile tools and real-time reporting.",
        features: [
            "Mobile apps for on-site teams",
            "Daily reporting",
            "Safety compliance tracking",
            "Real-time updates from job sites",
            "Photo documentation"
        ],
        icon: HardHat
    },
    "bidding-estimation": {
        title: "Bidding & Estimation",
        description: "Win more work with precise estimates and streamlined bidding.",
        features: [
            "Cost estimation tools",
            "Bid management",
            "Proposal generation",
            "Takeoff integration",
            "Historical data analysis"
        ],
        icon: FileBarChart
    },
    "analytics-bi": {
        title: "Analytics & BI",
        description: "Turn data into actionable insights for better decision making.",
        features: [
            "Data dashboards",
            "Performance reporting",
            "Business intelligence",
            "Predictive analytics",
            "Custom reporting"
        ],
        icon: PieChart
    }
};

export function generateStaticParams() {
    return Object.keys(products).map((slug) => ({
        slug,
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = products[slug as keyof typeof products];

    if (!product) {
        notFound();
    }

    return (
        <div className="flex flex-col gap-16 pb-16">
            {/* Product Hero */}
            <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 bg-slate-50">
                <Container className="flex flex-col items-center text-center pb-16">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-secondary/10">
                        <product.icon className="h-8 w-8 text-secondary" />
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-6xl max-w-4xl">
                        {product.title}
                    </h1>
                    <p className="mt-6 text-xl leading-8 text-muted-foreground max-w-2xl">
                        {product.description}
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Button size="lg" asChild>
                            <Link href="/contact">
                                Get included <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </Container>
            </section>

            {/* Features List */}
            <section className="py-16 md:py-24">
                <Container>
                    <div className="mx-auto max-w-3xl">
                        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl text-center mb-12">
                            Key Features
                        </h2>
                        <div className="grid gap-6">
                            {product.features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-4 p-4 rounded-lg border bg-white shadow-sm">
                                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                                    <p className="text-lg text-foreground">{feature}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* CTA */}
            <section className="bg-primary text-secondary-foreground py-16">
                <Container className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
                        Ready to streamline your {product.title.toLowerCase()}?
                    </h2>
                    <Button variant="secondary" size="lg" asChild>
                        <Link href="/contact">Get started today</Link>
                    </Button>
                </Container>
            </section>
        </div>
    );
}
