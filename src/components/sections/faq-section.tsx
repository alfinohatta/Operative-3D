import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionAnimation from "@/components/three/section-animation";

const faqs = [
    {
        question: "What is Operative's core product?",
        answer: "Our core product is AOS (Operative One), a cloud-native, unified platform for managing convergent advertising sales for linear, digital, and on-demand. It streamlines everything from order management to billing."
    },
    {
        question: "How does Operative help with the transition to outcome-based selling?",
        answer: "Our platform provides the tools for audience-based targeting, impression counting, and cross-platform measurement, which are essential for outcome-based models. We help you move beyond traditional ratings to prove advertising effectiveness and ROI."
    },
    {
        question: "Which companies use Operative's software?",
        answer: "We are proud to partner with over 300 of the world's top media companies and publishers, including FOX, NBCU, Sinclair, Discovery, Disney, and SKY."
    },
    {
        question: "Is the platform customizable?",
        answer: "Yes, our platform is highly configurable and can be customized to meet the specific needs of your business. We work with you to ensure our solution fits your unique workflows and integrations."
    },
    {
        question: "What kind of support does Operative offer?",
        answer: "We offer comprehensive support plans tailored to your needs, including 24/7 technical assistance, dedicated account managers, and extensive online documentation. Our goal is to ensure you get the most out of our platform."
    },
    {
        question: "How long does implementation typically take?",
        answer: "The implementation timeline varies depending on the complexity of your requirements and existing systems. A standard implementation can take anywhere from 8 to 16 weeks. We work closely with your team to ensure a smooth and timely rollout."
    }
];

export default function FaqSection() {
    return (
        <section id="faq" className="py-16 sm:py-24 relative overflow-hidden">
            <SectionAnimation />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Find answers to common questions about our platform, services, and processes. If you don't find what you're looking for, feel free to contact us.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto bg-background/50 backdrop-blur-sm p-4 sm:p-8 rounded-lg">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
