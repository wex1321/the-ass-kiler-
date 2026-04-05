"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { TiltCard } from "./tilt-card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap, TrendingUp, Users } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const [headingRef, headingVisible] = useScrollAnimation<HTMLDivElement>()
  const [cardRef, cardVisible] = useScrollAnimation<HTMLDivElement>()

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left content */}
        <div
          ref={headingRef}
          className={cn(
            "space-y-8 transition-all duration-1000",
            headingVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          )}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm text-foreground/80">World-Class Design Studio</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
            <span className="text-foreground">Creativity</span>
            <br />
            <span className="bg-gradient-to-r from-[#A855F7] via-[#D946EF] to-[#EC4899] bg-clip-text text-transparent">
              Unleashed.
            </span>
            <br />
            <span className="text-foreground">Vision</span>{" "}
            <span className="bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">
              Realized.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            We deliver world-class design and creative direction that transforms bold ideas 
            into stunning digital experiences. Your vision, our precision.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="relative overflow-hidden bg-gradient-to-r from-[#A855F7] via-[#D946EF] to-[#EC4899] text-white font-semibold px-8 py-6 text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300 group"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Your Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-primary/50 text-foreground px-8 py-6 text-lg hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300"
            >
              View Our Work
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-4">
            {[
              { value: "500+", label: "Projects Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "50+", label: "Awards Won" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "transition-all duration-700",
                  headingVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                )}
                style={{ transitionDelay: `${600 + i * 100}ms` }}
              >
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#A855F7] to-[#EC4899] bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right content - 3D Card */}
        <div
          ref={cardRef}
          className={cn(
            "relative transition-all duration-1000 delay-300",
            cardVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-10"
          )}
        >
          <TiltCard className="max-w-lg mx-auto">
            <div className="glassmorphism rounded-2xl p-6 space-y-6">
              {/* Card header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7] to-[#D946EF] flex items-center justify-center glow-purple-soft">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Project Dashboard</p>
                    <p className="text-xs text-muted-foreground">Real-time analytics</p>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-[#EC4899]/20 text-[#EC4899] text-xs font-medium">
                  Live
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-background/30 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-[#D946EF]" />
                    <span className="text-xs text-muted-foreground">Growth</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">+247%</p>
                  <p className="text-xs text-[#EC4899]">vs last month</p>
                </div>
                <div className="p-4 rounded-xl bg-background/30 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-[#EC4899]" />
                    <span className="text-xs text-muted-foreground">Active Users</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">12.4K</p>
                  <p className="text-xs text-[#D946EF]">+892 today</p>
                </div>
              </div>

              {/* Progress visualization */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Project Progress</span>
                  <span className="text-foreground font-medium">78%</span>
                </div>
                <div className="h-2 rounded-full bg-background/50 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#A855F7] via-[#D946EF] to-[#EC4899] animate-shimmer"
                    style={{ width: "78%" }}
                  />
                </div>
              </div>

              {/* Mini chart visualization */}
              <div className="flex items-end justify-between h-16 gap-1 pt-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t transition-all duration-300 hover:opacity-80"
                    style={{
                      height: `${height}%`,
                      background: i % 2 === 0
                        ? "linear-gradient(to top, #A855F7, #D946EF)"
                        : "linear-gradient(to top, #EC4899, #F472B6)",
                    }}
                  />
                ))}
              </div>
            </div>
          </TiltCard>

          {/* Floating elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#A855F7]/10 blur-3xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-[#EC4899]/10 blur-3xl animate-pulse delay-1000" />
        </div>
      </div>
    </section>
  )
}
