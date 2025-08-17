import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import SectionAnimation from "@/components/three/section-animation";

const jobs = [
    {
        title: "Senior SaaS Engineer",
        location: "New York, NY (Remote option)",
        description: "Build the future of our cloud-native platform. Strong experience with microservices and distributed systems required.",
    },
    {
        title: "Product Manager, Digital",
        location: "London, UK",
        description: "Define the roadmap for our digital ad management products. Work closely with engineering and sales to deliver value to our clients.",
    },
    {
        title: "Solutions Architect",
        location: "USA, Remote",
        description: "Design and oversee the implementation of Operative's solutions for our largest enterprise clients.",
    },
    {
        title: "Data Scientist, AI/ML",
        location: "USA, Remote",
        description: "Leverage our vast datasets to build predictive models and AI-driven features that optimize advertising outcomes for our clients.",
    },
    {
        title: "Customer Success Manager",
        location: "Chicago, IL",
        description: "Be the trusted advisor for our clients. Ensure they are maximizing the value of our platform and achieving their business goals.",
    },
];

export default function CareersSection() {
    return (
        <section id="careers" className="py-16 sm:py-24 bg-secondary relative overflow-hidden">
            <SectionAnimation />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Join Our Team</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Be part of a passionate team that's transforming the media industry. We're looking for talented individuals to help us innovate and grow.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {jobs.map((job, index) => (
                        <Card key={index} className="flex flex-col bg-background/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>{job.title}</CardTitle>
                                <CardDescription>{job.location}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-muted-foreground">{job.description}</p>
                            </CardContent>
                            <CardFooter>
                                <Button asChild>
                                    <Link href="#">Apply Now</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
