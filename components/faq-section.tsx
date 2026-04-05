"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We provide comprehensive creative services including brand identity design, UI/UX design, web development, motion graphics, and creative direction. Our team specializes in transforming bold visions into stunning digital experiences.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope and complexity. A brand identity project typically takes 4-6 weeks, while a full website redesign can take 8-12 weeks. We pride ourselves on delivering premium quality without unnecessary delays.",
  },
  {
    question: "What is your design process?",
    answer:
      "Our process follows four key phases: Discovery (understanding your vision), Design (crafting visual solutions), Development (building with precision), and Deployment (launching for impact). We maintain close collaboration throughout each phase.",
  },
  {
    question: "Do you work with startups or only enterprises?",
    answer:
      "We work with ambitious organizations of all sizes—from early-stage startups to Fortune 500 companies. What matters most is a shared commitment to creating exceptional work that makes a real impact.",
  },
  {
    question: "How do you handle revisions?",
    answer:
      "We include two rounds of revisions in our standard packages. Our collaborative approach and detailed discovery phase typically means we nail the vision early, but we&apos;re committed to getting it right until you&apos;re completely satisfied.",
  },
]

export function FAQSection() {
  const [sectionRef, sectionVisible] = useScrollAnimation<HTMLElement>()

  return (
    <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Dashboard Card */}
          <div
            className={cn(
              "relative hidden lg:flex items-center justify-center transition-all duration-1000",
              sectionVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            )}
          >
            <div className="relative group">
              {/* Dashboard Card */}
              <div 
                className="relative w-[380px] rounded-2xl overflow-hidden animate-float"
                style={{
                  background: "linear-gradient(135deg, rgba(15, 10, 30, 0.95) 0%, rgba(25, 15, 45, 0.9) 100%)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  boxShadow: "0 0 40px rgba(168, 85, 247, 0.2), 0 0 80px rgba(236, 72, 153, 0.1)",
                }}
              >
                {/* Header */}
                <div className="p-5 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm">Project Dashboard</h4>
                      <p className="text-white/50 text-xs">Real-time analytics</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#A855F7]/20 text-[#A855F7] border border-[#A855F7]/30">
                    Live
                  </span>
                </div>

                {/* Stats */}
                <div className="p-5 grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <svg className="w-4 h-4 text-[#EC4899]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-white/60 text-xs">Growth</span>
                    </div>
                    <div className="text-2xl font-bold text-[#EC4899]">+247%</div>
                    <div className="text-white/40 text-xs mt-1">vs last month</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <svg className="w-4 h-4 text-[#A855F7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="text-white/60 text-xs">Active Users</span>
                    </div>
                    <div className="text-2xl font-bold text-white">12.4K</div>
                    <div className="text-[#A855F7] text-xs mt-1">+892 today</div>
                  </div>
                </div>

                {/* Progress */}
                <div className="px-5 pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/60 text-xs">Project Progress</span>
                    <span className="text-white text-xs font-medium">78%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-[#A855F7] to-[#EC4899]"
                      style={{ width: "78%" }}
                    />
                  </div>
                </div>

                {/* Chart */}
                <div className="px-5 pb-5">
                  <div className="flex items-end gap-2 h-24">
                    {[65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95, 70].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm transition-all duration-300"
                        style={{
                          height: `${height}%`,
                          background: i >= 8 
                            ? "linear-gradient(to top, #A855F7, #EC4899)" 
                            : "linear-gradient(to top, rgba(168, 85, 247, 0.5), rgba(236, 72, 153, 0.5))",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Background glow */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[#A855F7]/20 blur-[80px] rounded-full" />
                <div className="absolute inset-0 bg-[#EC4899]/15 blur-[60px] rounded-full translate-x-10" />
              </div>
            </div>
          </div>

          {/* Right - FAQ */}
          <div
            className={cn(
              "transition-all duration-1000 delay-300",
              sectionVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            )}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              <span className="text-foreground">Frequently </span>
              <span className="bg-gradient-to-r from-[#A855F7] to-[#EC4899] bg-clip-text text-transparent">
                Asked
              </span>
            </h2>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className={cn(
                    "group glassmorphism rounded-xl border-0 px-6 transition-all duration-500",
                    "hover:border-primary/30",
                    "data-[state=open]:border-[#EC4899]/30 data-[state=open]:shadow-[0_0_30px_rgba(236,72,153,0.1)]"
                  )}
                >
                  <AccordionTrigger className="text-left text-foreground hover:no-underline py-5 [&[data-state=open]]:text-[#EC4899]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
