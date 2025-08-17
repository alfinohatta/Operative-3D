import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Globe, Tv, Users } from "lucide-react";
import SectionAnimation from "@/components/three/section-animation";

const stats = [
    { icon: DollarSign, value: "$8.5B+", label: "Digital Ad Revenue" },
    { icon: Tv, value: "$40B+", label: "Global TV Ad Revenue" },
    { icon: Globe, value: "25+", label: "Countries Served" },
    { icon: Users, value: "300+", label: "Top-Tier Clients" },
];

export default function AboutSection() {
    return (
        <section id="about" className="py-16 sm:py-24 bg-secondary relative overflow-hidden">
            <SectionAnimation />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">About Operative</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Powering the future of advertising for the world's leading media companies.
                    </p>
                </div>
                <div className="grid lg:grid-cols-5 gap-12 items-center">
                    <div className="lg:col-span-3 space-y-8 text-lg text-foreground/80">
                        <div>
                            <h3 className="text-2xl font-bold text-primary mb-3">Who We Are</h3>
                            <p>
                                Operative is the preferred broadcast management and advertising technology partner for media companies around the world. We provide a modern, cloud-native SaaS platform that enables media companies to manage and advance their advertising businesses, helping them transition from ratings-based to outcome-based selling. Our platforms for Convergence manage multiple-channel advertisement requirements from a single place, streamlining operations and maximizing revenue.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-primary mb-3">Our Mission</h3>
                            <p>
                                To empower media companies to thrive in the complex, ever-evolving digital advertising landscape by providing innovative, unified solutions that drive efficiency and growth. We are committed to simplifying the complexities of modern advertising and enabling our partners to maximize their revenue potential.
                            </p>
                        </div>
                    </div>
                     <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                        {stats.map((stat) => (
                            <Card key={stat.label} className="text-center bg-background/50 backdrop-blur-sm">
                                <CardHeader>
                                    <div className="mx-auto bg-primary/20 text-primary p-3 rounded-full w-fit">
                                        <stat.icon className="h-8 w-8" />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-2xl font-bold">{stat.value}</p>
                                    <p className="text-muted-foreground mt-1 text-sm">{stat.label}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
