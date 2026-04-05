"use client"

import { useRef, useState, type ReactNode, type MouseEvent } from "react"
import { cn } from "@/lib/utils"

interface TiltCardProps {
  children: ReactNode
  className?: string
  glareEnabled?: boolean
}

export function TiltCard({ children, className, glareEnabled = true }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState("")
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -15
    const rotateY = ((x - centerX) / centerX) * 15

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`)
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    })
  }

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)")
    setIsHovering(false)
  }

  const handleMouseEnter = () => {
    setIsHovering(true)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={cn(
        "relative overflow-hidden rounded-2xl transition-transform duration-200 ease-out",
        className
      )}
      style={{
        transform,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Holographic sheen overlay */}
      {glareEnabled && (
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `
              radial-gradient(
                circle at ${glarePosition.x}% ${glarePosition.y}%,
                rgba(0, 170, 255, 0.3) 0%,
                rgba(255, 215, 0, 0.15) 25%,
                transparent 50%
              )
            `,
          }}
        />
      )}

      {/* Border glow */}
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovering ? 1 : 0.5,
          boxShadow: `
            inset 0 0 0 1px rgba(0, 128, 255, 0.3),
            0 0 20px rgba(0, 128, 255, 0.2),
            0 0 40px rgba(0, 128, 255, 0.1)
          `,
        }}
      />

      {/* Content */}
      <div className="relative z-0">{children}</div>
    </div>
  )
}
