import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import SectionAnimation from "@/components/three/section-animation";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "SVP, Ad Operations, FOX",
    text: "Operative's platform has been a game-changer for our convergent ad sales. It's streamlined our processes and given us a unified view of our inventory across all platforms.",
    avatar: "SJ"
  },
  {
    name: "Michael Chen",
    title: "CTO, NBCU",
    text: "The transition to outcome-based selling was a huge undertaking, and Operative was the perfect partner. Their technology and support have been instrumental to our success.",
    avatar: "MC"
  },
  {
    name: "Emily Rodriguez",
    title: "Head of Digital, SKY",
    text: "AOS provides the flexibility and power we need to manage a complex digital advertising ecosystem. The automation capabilities have saved us countless hours.",
    avatar: "ER"
  },
  {
    name: "David Lee",
    title: "Director of Revenue, Sinclair",
    text: "The level of customization and support we received from Operative was exceptional. They tailored the platform to our exact needs.",
    avatar: "DL"
  },
  {
    name: "Jessica Miller",
    title: "Ad Tech Lead, Disney",
    text: "With Operative, our forecasting accuracy has improved by over 25%. Their AI-powered tools are a must-have for any modern media company.",
    avatar: "JM"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-secondary relative overflow-hidden">
        <SectionAnimation />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Trusted by the biggest names in media.
          </p>
        </div>
        <Carousel opts={{ loop: true }} className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="bg-background/50 backdrop-blur-sm h-full">
                    <CardContent className="p-8 text-center flex flex-col justify-between h-full">
                      <p className="text-lg italic mb-6">"{testimonial.text}"</p>
                      <div className="flex items-center justify-center mt-auto">
                        <Avatar>
                          <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4 text-left">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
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
