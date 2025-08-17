import Image from "next/image";
import SectionAnimation from "@/components/three/section-animation";

const partners = [
    { name: "FOX", hint: "fox logo" },
    { name: "NBCU", hint: "nbcu logo" },
    { name: "Sinclair", hint: "sinclair logo" },
    { name: "Discovery", hint: "discovery logo" },
    { name: "Disney", hint: "disney logo" },
    { name: "HBO", hint: "hbo logo" },
    { name: "BellMedia", hint: "bellmedia logo" },
    { name: "SKY", hint: "sky logo" },
];

export default function PartnersSection() {
    return (
        <section id="partners" className="py-16 sm:py-24 relative overflow-hidden">
            <SectionAnimation />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Our Valued Partners</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        We're proud to work with the leading media companies worldwide.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
                    {partners.map((partner) => (
                        <div key={partner.name} className="flex justify-center bg-background/30 backdrop-blur-sm p-4 rounded-lg">
                            <Image
                                src={`https://placehold.co/120x60.png?text=${partner.name}`}
                                alt={`${partner.name} logo`}
                                width={120}
                                height={60}
                                data-ai-hint={partner.hint}
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
