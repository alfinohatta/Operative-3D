import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Merge, Zap, Award, BarChart3, Bot, Settings } from "lucide-react";
import SectionAnimation from "@/components/three/section-animation";

const services = [
  {
    icon: Merge,
    title: "Convergent Order Management",
    description: "AOS, our flagship product, manages convergent orders for linear, digital, and on-demand advertising from a single, unified system."
  },
  {
    icon: Zap,
    title: "Outcome-Based Selling",
    description: "Transition from traditional ratings to impression and outcome-based models with our advanced audience-based selling tools."
  },
  {
    icon: Award,
    title: "Content & Rights Management",
    description: "Streamline your content supply chain, manage rights, and handle royalties with our comprehensive management solutions."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics & Reporting",
    description: "Gain deep insights into your ad performance with our powerful analytics suite. Track KPIs, visualize data, and make informed decisions."
  },
  {
    icon: Bot,
    title: "AI-Powered Optimization",
    description: "Leverage artificial intelligence to automate workflows, optimize ad placements, and maximize your revenue with predictive analytics."
  },
  {
    icon: Settings,
    title: "Custom Integrations",
    description: "Seamlessly integrate our platform with your existing systems. We provide robust APIs and dedicated support for custom solutions."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24 relative overflow-hidden">
        <SectionAnimation />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Our Unmatched Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Comprehensive solutions to unify, streamline, and supercharge your advertising business.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col bg-background/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 text-primary p-3 rounded-lg">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
