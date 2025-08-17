import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";
import SectionAnimation from "@/components/three/section-animation";

const events = [
    {
        title: "Webinar: The Future of Convergent TV",
        date: "October 15, 2024",
        description: "Join our experts as they discuss the trends shaping the future of television advertising and cross-platform measurement.",
    },
    {
        title: "Operative Connect 2024",
        date: "November 5-7, 2024",
        description: "Our annual user conference in New York City. A must-attend event for media professionals to network and learn.",
    },
    {
        title: "Workshop: Mastering Outcome-Based Selling",
        date: "December 3, 2024",
        description: "A hands-on virtual workshop to help your sales teams master the principles and practices of outcome-based selling.",
    },
    {
        title: "Panel: AI in Ad Tech",
        date: "January 22, 2025",
        description: "A thought-provoking panel with industry leaders discussing the impact of AI and machine learning on the advertising landscape.",
    },
    {
        title: "Roadmap Reveal: What's Next for AOS",
        date: "February 12, 2025",
        description: "Get an exclusive look at the future of our platform. We'll be unveiling new features and our product roadmap for the year ahead.",
    },
];

export default function EventsSection() {
    return (
        <section id="events" className="py-16 sm:py-24 bg-secondary relative overflow-hidden">
            <SectionAnimation />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Upcoming Events</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Connect with us, learn from industry leaders, and discover what's next in ad tech.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event, index) => (
                        <Card key={index} className="flex flex-col bg-background/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>{event.title}</CardTitle>
                                <CardDescription className="flex items-center pt-2">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    {event.date}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-muted-foreground">{event.description}</p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="link" asChild className="p-0 h-auto">
                                    <Link href="#">
                                        Learn More <ArrowRight className="h-4 w-4 ml-2" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
