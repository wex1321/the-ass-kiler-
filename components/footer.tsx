"use client"

import { Twitter, Instagram, Linkedin, Github, Dribbble, Zap } from "lucide-react"

const navigation = {
  main: [
    { name: "Work", href: "#" },
    { name: "Services", href: "#" },
    { name: "About", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Contact", href: "#" },
  ],
  social: [
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "GitHub", icon: Github, href: "#" },
    { name: "Dribbble", icon: Dribbble, href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="relative">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#EC4899]/50 to-transparent" />
      <div className="h-px bg-gradient-to-r from-transparent via-[#A855F7]/50 to-transparent" />

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-shadow duration-300">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Nova<span className="text-[#EC4899]">Studio</span>
            </span>
          </a>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {navigation.main.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-[#D946EF] transition-colors duration-300 text-sm"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex gap-4">
            {navigation.social.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="group relative p-2.5 rounded-lg border border-border/50 hover:border-[#A855F7]/50 transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-[#A855F7] group-hover:text-[#EC4899] transition-colors duration-300" />
                  
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      boxShadow: "0 0 15px rgba(168, 85, 247, 0.3)",
                    }}
                  />
                </a>
              )
            })}
          </div>

          {/* Divider */}
          <div className="w-full max-w-lg h-px bg-border/30" />

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} NovaStudio. All rights reserved.</p>
            <div className="hidden md:block w-1 h-1 rounded-full bg-muted-foreground/50" />
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#D946EF] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#D946EF] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
