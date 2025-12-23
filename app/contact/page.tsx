import { Container } from "@/components/ui/container";
import { Mail, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex flex-col gap-16 py-16 md:py-24">
            <Container>
                <div className="max-w-2xl mx-auto text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
                        Get in touch
                    </h1>
                    <p className="mt-6 text-xl text-muted-foreground">
                        Have questions about Primetop? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="p-8 bg-slate-50 rounded-lg text-center flex flex-col items-center">
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                            <Mail className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-primary mb-2">Email Us</h3>
                        <p className="text-muted-foreground mb-4">
                            For sales, support, or general inquiries.
                        </p>
                        <a href="mailto:sgmaca@primetop.tech" className="text-lg font-medium text-secondary hover:underline">
                            sgmaca@primetop.tech
                        </a>
                    </div>

                    <div className="p-8 bg-slate-50 rounded-lg text-center flex flex-col items-center">
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-primary mb-2">Location</h3>
                        <p className="text-muted-foreground mb-4">
                            We are based in
                        </p>
                        <p className="text-lg font-medium text-foreground">
                            Metro Manila and Laguna
                        </p>
                    </div>
                </div>
            </Container>
        </div>
    );
}
