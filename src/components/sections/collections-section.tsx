import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionAnimation from "@/components/three/section-animation";

const platformModules = [
  {
    title: "Convergent TV & Video Platform",
    description: "Manage your entire portfolio of assets with one single source of truth for planning, selling, and executing.",
    image: "https://placehold.co/600x400.png",
    hint: "media dashboard"
  },
  {
    title: "Digital Ad Management System",
    description: "A complete ad management solution to unify digital operations and automate workflows for direct and programmatic sales.",
    image: "https://placehold.co/600x400.png",
    hint: "data analytics"
  },
  {
    title: "Content Rights & Royalties",
    description: "Optimize your content supply chain and manage complex rights and royalty calculations with ease.",
    image: "https://placehold.co/600x400.png",
    hint: "financial chart"
  },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-16 sm:py-24 bg-secondary relative overflow-hidden">
        <SectionAnimation />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Platform Showcase</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore the core modules of our industry-leading advertising platform.
          </p>
        </div>
        <Carousel className="w-full">
          <CarouselContent>
            {platformModules.map((module, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="bg-background/50 backdrop-blur-sm">
                    <CardContent className="flex aspect-square flex-col items-start justify-between p-6">
                      <Image
                        src={module.image}
                        alt={module.title}
                        width={600}
                        height={400}
                        data-ai-hint={module.hint}
                        className="rounded-lg mb-4 object-cover w-full h-40"
                      />
                      <div>
                        <h3 className="text-xl font-semibold">{module.title}</h3>
                        <p className="text-muted-foreground mt-2">{module.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
