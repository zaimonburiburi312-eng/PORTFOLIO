"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { ACHIEVEMENTS } from "@/lib/constants"

const MEDAL_STYLES = {
  gold: {
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    text: "text-yellow-500",
    glow: "shadow-yellow-500/20",
    label: "Gold",
    icon: "1st",
  },
  silver: {
    bg: "bg-slate-300/10",
    border: "border-slate-300/30",
    text: "text-slate-300",
    glow: "shadow-slate-300/20",
    label: "Silver",
    icon: "2nd",
  },
  bronze: {
    bg: "bg-amber-700/10",
    border: "border-amber-700/30",
    text: "text-amber-700",
    glow: "shadow-amber-700/20",
    label: "Bronze",
    icon: "3rd",
  },
}

export function AchievementsSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="achievements" className="relative py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Hall of Fame
          </span>
          <h2
            className="mt-3 text-4xl font-bold text-foreground sm:text-5xl"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Championship <span className="text-primary">Titles</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Years of unwavering discipline and passion, recognized on the
            biggest stages of bodybuilding.
          </p>
        </div>

        {/* Achievements Timeline */}
        <div className="relative mt-16">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border lg:block" />

          <div className="flex flex-col gap-8">
            {ACHIEVEMENTS.map((achievement, i) => {
              const medal = MEDAL_STYLES[achievement.medal]
              const isLeft = i % 2 === 0

              return (
                <div
                  key={`${achievement.title}-${i}`}
                  className={`relative flex transition-all duration-700 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-12 opacity-0"
                  } ${isLeft ? "lg:justify-start" : "lg:justify-end"}`}
                  style={{ transitionDelay: `${300 + i * 150}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 top-1/2 z-10 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-background lg:block" />

                  <div
                    className={`w-full rounded-xl border bg-card p-6 transition-all hover:shadow-xl lg:w-5/12 ${medal.border} ${medal.glow} hover:shadow-lg`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${medal.bg} text-sm font-bold ${medal.text}`}
                          >
                            {medal.icon}
                          </span>
                          <div>
                            <h3
                              className="text-xl font-bold text-foreground"
                              style={{ fontFamily: "var(--font-oswald)" }}
                            >
                              {achievement.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {achievement.organization}
                            </p>
                          </div>
                        </div>
                      </div>
                      <span
                        className={`flex-shrink-0 rounded-full ${medal.bg} px-3 py-1 text-xs font-semibold ${medal.text}`}
                      >
                        {achievement.year}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className={`inline-block rounded-md ${medal.bg} px-2.5 py-1 text-xs font-medium ${medal.text}`}>
                        {medal.label} Medal
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
