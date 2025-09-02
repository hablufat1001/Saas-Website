import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:grid-cols-2">
        {/* Left: copy */}
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Build your SaaS faster with a clean, modern UI
          </h1>
          <p className="mt-4 text-muted-foreground">
            A responsive landing and reusable components. Start with best-practice
            structure and ship confidently.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/signup">Get started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#features">See features</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span>Trusted by teams</span>
            <span className="h-4 w-px bg-border" />
            <span>Fast setup</span>
            <span className="h-4 w-px bg-border" />
            <span>Modern stack</span>
          </div>
        </div>

        {/* Right: image */}
        <div className="relative">
          {/* subtle glow */}
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-2xl border bg-muted/20 shadow-sm">
            <Image
              src="/hero-dashboard.svg" // place this file in /public
              alt="Product preview"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
