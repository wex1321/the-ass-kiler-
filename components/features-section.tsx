"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Palette, Layers, Cpu, Rocket } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Creative Direction",
    description:
      "Transforming visions into cohesive visual identities that captivate and inspire. Every pixel, purposefully placed.",
  },
  {
    icon: Layers,
    title: "Digital Experiences",
    description:
      "Crafting immersive digital journeys that engage users and drive meaningful interactions across all platforms.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Design",
    description:
      "Leveraging cutting-edge AI to accelerate creative workflows and unlock unprecedented design possibilities.",
  },
  {
    icon: Rocket,
    title: "Rapid Delivery",
    description:
      "From concept to launch in record time. Premium quality without compromise, delivered when you need it.",
  },
]

export function FeaturesSection() {
  const [sectionRef, sectionVisible] = useScrollAnimation<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-4 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto">
        {/* Section header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-16 transition-all duration-1000",
            sectionVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Why Choose </span>
            <span className="bg-gradient-to-r from-[#A855F7] to-[#EC4899] bg-clip-text text-transparent">
              Excellence?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We combine artistic vision with technical precision to deliver experiences 
            that don&apos;t just meet expectations—they redefine them.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={i}
              isVisible={sectionVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  feature,
  index,
  isVisible,
}: {
  feature: (typeof features)[0]
  index: number
  isVisible: boolean
}) {
  const Icon = feature.icon

  return (
    <div
      className={cn(
        "group relative p-6 rounded-2xl transition-all duration-700",
        "glassmorphism hover:bg-card/60",
        "border border-primary/10 hover:border-primary/30",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10" />
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            boxShadow: "0 0 30px rgba(168, 85, 247, 0.2), 0 0 60px rgba(236, 72, 153, 0.1)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-[#A855F7]/20 to-[#EC4899]/20 group-hover:from-[#A855F7]/30 group-hover:to-[#EC4899]/30 transition-colors duration-300">
          <Icon className="w-6 h-6 text-[#D946EF] group-hover:text-[#EC4899] transition-colors duration-300" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-glow-purple transition-all duration-300">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed text-sm">
          {feature.description}
        </p>

        {/* Hover indicator */}
        <div className="mt-4 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] transition-all duration-500 rounded-full" />
      </div>
    </div>
  )
}
