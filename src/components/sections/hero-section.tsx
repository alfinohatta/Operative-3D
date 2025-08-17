import Link from 'next/link';
import { Button } from '@/components/ui/button';
import OperativeAnimation from '@/components/three/operative-animation';

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] overflow-hidden">
      <OperativeAnimation />
      <div className="relative z-10 container mx-auto flex h-full items-center justify-center text-center">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block text-primary">Operative 3D</span>
            <span className="block">Advancing Ad Businesses</span>
          </h1>
          <p className="mt-3 max-w-md text-lg text-muted-foreground sm:text-xl md:mt-5 md:max-w-3xl">
            Unifying media advertising from order to cash. We help the world’s top media companies transition from ratings-based to outcome-based selling.
          </p>
          <div className="mt-5 max-w-md sm:flex sm:justify-center md:mt-8">
            <Button size="lg" asChild>
              <Link href="#services">Our Services</Link>
            </Button>
            <Button size="lg" variant="outline" className="ml-4" asChild>
              <Link href="#contact">Get a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
