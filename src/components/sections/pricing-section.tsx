import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import SectionAnimation from "@/components/three/section-animation";

const tiers = [
  {
    name: "Essential",
    price: "Custom",
    description: "For growing teams looking to unify their ad operations.",
    features: [
      "Core Order Management",
      "Digital & Linear Support",
      "Basic Reporting & Analytics",
      "Standard Integrations",
      "Email & Chat Support",
    ],
  },
  {
    name: "Professional",
    price: "Custom",
    description: "For established media companies seeking advanced capabilities.",
    features: [
      "All in Essential, plus:",
      "Advanced Audience Targeting",
      "Convergent TV Workflows",
      "Programmatic Deal Management",
      "Priority Phone & Email Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale broadcasters with complex, global needs.",
    features: [
      "All in Professional, plus:",
      "Multi-Region & Currency Support",
      "Bespoke Integrations & APIs",
      "AI-Powered Forecasting",
      "Dedicated Account Manager",
    ],
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-24 relative overflow-hidden">
      <SectionAnimation />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Flexible Pricing for Every Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Choose a plan that scales with your business. All plans are fully customizable to fit your unique advertising needs.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col h-full bg-background/50 backdrop-blur-sm ${tier.popular ? "border-primary" : ""}`}>
              <CardHeader>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <p className="text-4xl font-bold pt-4">{tier.price}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="#contact">Contact Sales</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
