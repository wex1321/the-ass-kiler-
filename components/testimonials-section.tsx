"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechVision Inc.",
    avatar: "SC",
    content:
      "They transformed our brand into something truly extraordinary. The attention to detail and creative vision exceeded all expectations.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Founder, Innovate Labs",
    avatar: "MR",
    content:
      "Working with this team was a game-changer. They delivered a stunning digital experience that drove our conversions up by 300%.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "CMO, Future Brands",
    avatar: "EW",
    content:
      "The perfect blend of creativity and strategy. They understood our vision and brought it to life in ways we never imagined possible.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Director, Creative Minds",
    avatar: "DP",
    content:
      "Exceptional work from start to finish. The team&apos;s dedication to quality and innovation is unmatched in the industry.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [sectionRef, sectionVisible] = useScrollAnimation<HTMLElement>()

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      {/* Glassmorphic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-transparent pointer-events-none" />

      {/* Pink accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-[#EC4899]/50 to-transparent" />

      <div className="container mx-auto relative z-10">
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
            <span className="text-foreground">Trusted by </span>
            <span className="bg-gradient-to-r from-[#EC4899] to-[#F472B6] bg-clip-text text-transparent">
              Visionaries
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Hear from the leaders who trusted us to bring their boldest ideas to life.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={i}
              isVisible={sectionVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  testimonial,
  index,
  isVisible,
}: {
  testimonial: (typeof testimonials)[0]
  index: number
  isVisible: boolean
}) {
  return (
    <div
      className={cn(
        "group relative p-6 rounded-2xl transition-all duration-700",
        "glassmorphism backdrop-blur-xl",
        "border border-primary/10 hover:border-[#EC4899]/30",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: "0 0 40px rgba(236, 72, 153, 0.15), 0 0 80px rgba(168, 85, 247, 0.1)",
        }}
      />

      {/* Quote icon */}
      <Quote className="absolute top-4 right-4 w-8 h-8 text-[#EC4899]/20 group-hover:text-[#EC4899]/40 transition-colors duration-300" />

      {/* Content */}
      <div className="relative z-10">
        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-[#EC4899] text-[#EC4899]"
            />
          ))}
        </div>

        {/* Quote */}
        <p className="text-foreground/90 leading-relaxed mb-6">
          &ldquo;{testimonial.content}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center text-white font-semibold text-sm">
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
