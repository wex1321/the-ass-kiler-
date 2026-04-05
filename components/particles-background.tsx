"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  color: string
  pulse: number
  pulseSpeed: number
}

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const colors = [
      "#A855F7", // Purple
      "#D946EF", // Fuchsia
      "#EC4899", // Pink
      "#F472B6", // Light pink
      "#C084FC", // Light purple
    ]

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      const particleCount = Math.floor((canvas.width * canvas.height) / 15000)
      particlesRef.current = []

      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.02 + 0.01,
        })
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const drawGradientBackground = () => {
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.8
      )
      gradient.addColorStop(0, "rgba(30, 15, 50, 1)")
      gradient.addColorStop(0.5, "rgba(20, 10, 35, 1)")
      gradient.addColorStop(1, "rgba(10, 5, 20, 1)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const drawParticles = () => {
      const particles = particlesRef.current
      const mouse = mouseRef.current

      for (const particle of particles) {
        // Update pulse
        particle.pulse += particle.pulseSpeed
        const pulseOpacity = particle.opacity + Math.sin(particle.pulse) * 0.2

        // Mouse interaction - particles gently move away from cursor
        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 150) {
          const force = (150 - distance) / 150
          particle.x -= (dx / distance) * force * 0.5
          particle.y -= (dy / distance) * force * 0.5
        }

        // Update position
        particle.x += particle.speedX
        particle.y += particle.speedY

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Draw particle with glow
        ctx.save()
        ctx.globalAlpha = pulseOpacity

        // Outer glow
        const glowGradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 4
        )
        glowGradient.addColorStop(0, particle.color)
        glowGradient.addColorStop(0.5, particle.color + "40")
        glowGradient.addColorStop(1, "transparent")
        
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = glowGradient
        ctx.fill()

        // Core particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()

        ctx.restore()
      }
    }

    const drawConnections = () => {
      const particles = particlesRef.current
      ctx.strokeStyle = "rgba(168, 85, 247, 0.1)"
      ctx.lineWidth = 0.5

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            ctx.globalAlpha = (120 - distance) / 120 * 0.3
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const drawFloatingOrbs = (time: number) => {
      // Large floating orbs in the background
      const orbs = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3, size: 200, color: "#A855F7" },
        { x: canvas.width * 0.8, y: canvas.height * 0.6, size: 250, color: "#EC4899" },
        { x: canvas.width * 0.5, y: canvas.height * 0.8, size: 180, color: "#D946EF" },
      ]

      for (let i = 0; i < orbs.length; i++) {
        const orb = orbs[i]
        const offsetX = Math.sin(time * 0.0005 + i) * 30
        const offsetY = Math.cos(time * 0.0003 + i * 2) * 20

        const gradient = ctx.createRadialGradient(
          orb.x + offsetX,
          orb.y + offsetY,
          0,
          orb.x + offsetX,
          orb.y + offsetY,
          orb.size
        )
        gradient.addColorStop(0, orb.color + "20")
        gradient.addColorStop(0.5, orb.color + "08")
        gradient.addColorStop(1, "transparent")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(orb.x + offsetX, orb.y + offsetY, orb.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const animate = (time: number) => {
      drawGradientBackground()
      drawFloatingOrbs(time)
      drawConnections()
      drawParticles()
      animationRef.current = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ background: "linear-gradient(to bottom, #1a0a2e, #0d0515)" }}
    />
  )
}
