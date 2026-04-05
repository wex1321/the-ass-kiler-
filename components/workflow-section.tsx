"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Lightbulb, PenTool, Code2, Rocket } from "lucide-react"

const steps = [
  {
    icon: Lightbulb,
    title: "Discover",
    description: "We dive deep into your vision, understanding goals and aspirations.",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Crafting stunning visuals that bring your ideas to life.",
  },
  {
    icon: Code2,
    title: "Develop",
    description: "Building with precision, ensuring flawless functionality.",
  },
  {
    icon: Rocket,
    title: "Deploy",
    description: "Launching your project to make real-world impact.",
  },
]

export function WorkflowSection() {
  const [sectionRef, sectionVisible] = useScrollAnimation<HTMLElement>()

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Animated background lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#D946EF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-20 transition-all duration-1000",
            sectionVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#A855F7] to-[#D946EF] bg-clip-text text-transparent">
              Built for Bold Ideas.
            </span>
            <br />
            <span className="text-foreground">Designed for </span>
            <span className="bg-gradient-to-r from-[#EC4899] to-[#F472B6] bg-clip-text text-transparent">
              Real Impact.
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our proven process transforms ambitious visions into extraordinary realities.
          </p>
        </div>

        {/* Workflow visualization */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 z-0">
            <div
              className={cn(
                "h-full bg-gradient-to-r from-[#A855F7] via-[#D946EF] to-[#EC4899] transition-all duration-1500 rounded-full",
                sectionVisible ? "w-full" : "w-0"
              )}
              style={{ transitionDelay: "500ms" }}
            />
          </div>

          {/* Steps grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <WorkflowStep
                key={step.title}
                step={step}
                index={i}
                isVisible={sectionVisible}
                total={steps.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkflowStep({
  step,
  index,
  isVisible,
}: {
  step: (typeof steps)[0]
  index: number
  isVisible: boolean
  total: number
}) {
  const Icon = step.icon
  const isPink = index % 2 === 1

  return (
    <div
      className={cn(
        "relative flex flex-col items-center text-center transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={{ transitionDelay: `${index * 200 + 300}ms` }}
    >
      {/* Node */}
      <div
        className={cn(
          "relative mb-6 p-1 rounded-full",
          isPink
            ? "bg-gradient-to-br from-[#EC4899] to-[#F472B6]"
            : "bg-gradient-to-br from-[#A855F7] to-[#D946EF]"
        )}
      >
        <div className="w-20 h-20 rounded-full bg-background flex items-center justify-center group hover:scale-110 transition-transform duration-300">
          <Icon
            className={cn(
              "w-8 h-8 transition-colors duration-300",
              isPink
                ? "text-[#EC4899] group-hover:text-[#A855F7]"
                : "text-[#A855F7] group-hover:text-[#EC4899]"
            )}
          />
        </div>

        {/* Pulse effect */}
        <div
          className={cn(
            "absolute inset-0 rounded-full animate-ping opacity-20",
            isPink ? "bg-[#EC4899]" : "bg-[#A855F7]"
          )}
          style={{ animationDuration: "3s", animationDelay: `${index * 0.5}s` }}
        />
      </div>

      {/* Step number */}
      <div
        className={cn(
          "text-xs font-mono mb-2 px-3 py-1 rounded-full",
          isPink
            ? "bg-[#EC4899]/10 text-[#EC4899]"
            : "bg-[#A855F7]/10 text-[#A855F7]"
        )}
      >
        0{index + 1}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm max-w-[200px]">
        {step.description}
      </p>
    </div>
  )
}
