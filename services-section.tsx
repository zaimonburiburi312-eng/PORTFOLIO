"use client"

import { Dumbbell, Trophy, Apple, Users } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { SERVICES } from "@/lib/constants"

const ICON_MAP = {
  dumbbell: Dumbbell,
  trophy: Trophy,
  apple: Apple,
  users: Users,
}

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="services" className="relative py-24" ref={ref}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            What I Offer
          </span>
          <h2
            className="mt-3 text-4xl font-bold text-foreground sm:text-5xl"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Training <span className="text-primary">Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            From personal training to competition prep, I bring championship-level
            expertise to every session.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon]
            return (
              <div
                key={service.title}
                className={`group relative overflow-hidden rounded-xl border border-border bg-card p-8 transition-all duration-700 hover:border-primary/40 hover:shadow-xl ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: `${300 + i * 150}ms` }}
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3
                    className="mt-6 text-xl font-bold text-foreground"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
