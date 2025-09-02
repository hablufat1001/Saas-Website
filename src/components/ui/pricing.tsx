import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$9/mo",
    blurb: "Basic features to get your project online.",
    features: ["Email support", "1 project", "Basic analytics"],
    cta: "Get Starter",
    href: "/signup",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29/mo",
    blurb: "Everything you need to grow a serious SaaS.",
    features: ["Priority support", "Unlimited projects", "Advanced analytics", "API access"],
    cta: "Choose Pro",
    href: "/signup",
    highlight: true, // Most popular
  },
  {
    name: "Business",
    price: "$79/mo",
    blurb: "Scales with your team and customers.",
    features: ["SLA & SSO", "Audit logs", "Custom roles", "Dedicated support"],
    cta: "Contact sales",
    href: "/signup",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Simple pricing</h2>
          <p className="mt-3 text-muted-foreground">
            Pick a plan that fits. Upgrade or cancel anytime.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-xl border bg-card p-6 shadow-sm transition-colors ${
                p.highlight ? "ring-2 ring-primary" : ""
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border bg-background px-3 py-1 text-xs font-medium shadow">
                  Most popular
                </span>
              )}

              <h3 className="text-lg font-semibold">{p.name}</h3>
              <div className="mt-2 text-3xl font-bold">{p.price}</div>
              <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>

              <ul className="mt-6 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button asChild className="mt-6 w-full">
                <Link href={p.href}>{p.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
