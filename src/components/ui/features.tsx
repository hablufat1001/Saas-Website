import { ShieldCheck, Zap, Sparkles, Database } from "lucide-react";

const items = [
  {
    icon: Sparkles,
    title: "Modern UI",
    desc: "Polished components with accessible, production-ready markup.",
  },
  {
    icon: Zap,
    title: "Fast Setup",
    desc: "Next.js + Tailwind + shadcn ready to ship in minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Default",
    desc: "Best practices for auth, routing, and protected pages.",
  },
  {
    icon: Database,
    title: "Scalable",
    desc: "Clean structure that grows with your SaaS product.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to launch faster
          </h2>
          <p className="mt-3 text-muted-foreground">
            A focused set of essentials: clean UI, speed, security, and a structure
            that won’t fight you later.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border bg-card p-6 shadow-sm transition-colors"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border bg-muted">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-medium">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
