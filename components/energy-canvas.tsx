"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  color: string
}

export function EnergyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let particles: Particle[] = []
    let time = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticles = () => {
      particles = []
      const count = Math.floor((canvas.width * canvas.height) / 15000)
      
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: Math.random() * 1 + 0.5,
          size: Math.random() * 3 + 1,
          alpha: Math.random() * 0.5 + 0.2,
          color: Math.random() > 0.3 ? "#0080FF" : "#FFD700",
        })
      }
    }

    const drawEnergyStream = () => {
      const centerX = canvas.width / 2
      const streamWidth = 200

      // Main energy beam gradient
      const gradient = ctx.createLinearGradient(
        centerX - streamWidth,
        0,
        centerX + streamWidth,
        0
      )
      gradient.addColorStop(0, "rgba(0, 8, 20, 0)")
      gradient.addColorStop(0.3, "rgba(0, 128, 255, 0.05)")
      gradient.addColorStop(0.45, "rgba(0, 170, 255, 0.15)")
      gradient.addColorStop(0.5, "rgba(0, 170, 255, 0.3)")
      gradient.addColorStop(0.55, "rgba(0, 170, 255, 0.15)")
      gradient.addColorStop(0.7, "rgba(0, 128, 255, 0.05)")
      gradient.addColorStop(1, "rgba(0, 8, 20, 0)")

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Animated energy waves
      for (let i = 0; i < 5; i++) {
        const waveOffset = (time * 0.02 + i * 0.4) % 2
        const waveY = canvas.height * waveOffset - canvas.height * 0.5
        
        const waveGradient = ctx.createRadialGradient(
          centerX,
          waveY,
          0,
          centerX,
          waveY,
          streamWidth * 2
        )
        waveGradient.addColorStop(0, `rgba(0, 170, 255, ${0.2 - i * 0.03})`)
        waveGradient.addColorStop(0.5, `rgba(0, 128, 255, ${0.1 - i * 0.015})`)
        waveGradient.addColorStop(1, "rgba(0, 8, 20, 0)")

        ctx.fillStyle = waveGradient
        ctx.beginPath()
        ctx.ellipse(centerX, waveY, streamWidth * 1.5, 100, 0, 0, Math.PI * 2)
        ctx.fill()
      }

      // Golden accent sparks
      for (let i = 0; i < 3; i++) {
        const sparkOffset = (time * 0.015 + i * 0.6) % 2
        const sparkY = canvas.height * sparkOffset - canvas.height * 0.3
        const sparkX = centerX + Math.sin(time * 0.01 + i) * 50

        const sparkGradient = ctx.createRadialGradient(
          sparkX,
          sparkY,
          0,
          sparkX,
          sparkY,
          80
        )
        sparkGradient.addColorStop(0, "rgba(255, 215, 0, 0.4)")
        sparkGradient.addColorStop(0.3, "rgba(255, 194, 0, 0.2)")
        sparkGradient.addColorStop(1, "rgba(255, 215, 0, 0)")

        ctx.fillStyle = sparkGradient
        ctx.beginPath()
        ctx.arc(sparkX, sparkY, 80, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const drawParticles = () => {
      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2)
        gradient.addColorStop(0, p.color)
        gradient.addColorStop(1, "transparent")
        
        ctx.fillStyle = gradient
        ctx.globalAlpha = p.alpha * (0.5 + Math.sin(time * 0.05 + p.x) * 0.5)
        ctx.fill()
        ctx.globalAlpha = 1

        // Update position
        p.x += p.vx + Math.sin(time * 0.01 + p.y * 0.01) * 0.3
        p.y += p.vy

        // Reset particle if out of bounds
        if (p.y > canvas.height + 10) {
          p.y = -10
          p.x = Math.random() * canvas.width
        }
        if (p.x < -10) p.x = canvas.width + 10
        if (p.x > canvas.width + 10) p.x = -10
      })
    }

    const drawFlowingLines = () => {
      const centerX = canvas.width / 2
      
      ctx.strokeStyle = "rgba(0, 128, 255, 0.1)"
      ctx.lineWidth = 1

      for (let i = 0; i < 8; i++) {
        ctx.beginPath()
        const offsetX = Math.sin(time * 0.008 + i) * 100
        
        for (let y = 0; y < canvas.height; y += 5) {
          const x = centerX + offsetX + Math.sin(y * 0.01 + time * 0.02 + i) * (50 + i * 10)
          if (y === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        
        ctx.stroke()
      }
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 8, 20, 0.95)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      drawEnergyStream()
      drawFlowingLines()
      drawParticles()

      time++
      animationId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    createParticles()
    animate()

    const handleResize = () => {
      resizeCanvas()
      createParticles()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: "#000814" }}
    />
  )
}
