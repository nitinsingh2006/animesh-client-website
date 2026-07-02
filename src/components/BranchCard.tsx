"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { ArrowRight, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface BranchCardProps {
  name: string
  description: string
  href: string
  gradient: string
  accentColor: string
  icon: React.ReactNode
  isPlaceholder?: boolean
  tags?: string[]
}

export default function BranchCard({
  name,
  description,
  href,
  gradient,
  accentColor,
  icon,
  isPlaceholder,
  tags,
}: BranchCardProps) {
  const ref = useRef<HTMLDivElement>(null!)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8])

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group perspective-1000"
    >
      <Link href={href}>
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl p-8 h-full min-h-[320px] flex flex-col justify-between transition-all duration-500",
            "border border-white/5 hover:border-white/20",
            "shadow-xl shadow-black/20"
          )}
          style={{
            background: `linear-gradient(135deg, ${gradient}15, ${gradient}05)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${accentColor}15, transparent 40%)`,
            }}
          />

          <div className="relative z-10">
            <div
              className={cn(
                "w-14 h-14 rounded-xl flex items-center justify-center mb-5",
                "bg-gradient-to-br"
              )}
              style={{
                background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}10)`,
              }}
            >
              {icon}
            </div>

            <h3 className="text-2xl font-display font-bold text-roan-cream mb-3">
              {name}
            </h3>

            <p className="text-roan-slate text-sm leading-relaxed mb-4">
              {description}
            </p>

            {tags && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded-full bg-white/5 text-roan-slate"
                    style={{
                      borderColor: `${accentColor}30`,
                      borderWidth: 1,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-between mt-6">
            {isPlaceholder ? (
              <span className="flex items-center gap-2 text-sm text-roan-gold">
                <Clock size={14} />
                Coming Soon
              </span>
            ) : (
              <span
                className="flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all"
                style={{ color: accentColor }}
              >
                Explore {name.split(" ")[0]}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            )}
          </div>

          {!isPlaceholder && (
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"
              style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
            />
          )}
        </div>
      </Link>
    </motion.div>
  )
}
