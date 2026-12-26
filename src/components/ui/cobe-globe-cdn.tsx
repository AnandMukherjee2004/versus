"use client"

// Adapted from "Globe CDN" by @shuding (21st.dev): city labels and delivery routes instead of CDN regions and traffic.
import { useEffect, useRef, useCallback } from "react"
import createGlobe, { type Arc } from "cobe"

export interface GlobeMarker {
  id: string
  location: [number, number]
  label: string
}

interface GlobeCdnProps {
  markers: GlobeMarker[]
  arcs: (Arc & { id: string })[]
  className?: string
  speed?: number
}

export function GlobeCdn({ markers, arcs, className = "", speed = 0.003 }: GlobeCdnProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const drag = useRef({ phi: 0, theta: 0 })
  const offset = useRef({ phi: 0, theta: 0 })

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    pointer.current = { x: e.clientX, y: e.clientY }
    if (canvasRef.current) canvasRef.current.style.cursor = "grabbing"
  }, [])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!pointer.current) return
      drag.current = { phi: (e.clientX - pointer.current.x) / 300, theta: (e.clientY - pointer.current.y) / 1000 }
    }
    const up = () => {
      if (pointer.current) {
        offset.current = { phi: offset.current.phi + drag.current.phi, theta: offset.current.theta + drag.current.theta }
        drag.current = { phi: 0, theta: 0 }
      }
      pointer.current = null
      if (canvasRef.current) canvasRef.current.style.cursor = "grab"
    }
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerup", up, { passive: true })
    window.addEventListener("pointercancel", up, { passive: true })
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const step = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : speed
    let globe: ReturnType<typeof createGlobe> | null = null
    let frame = 0
    let phi = 0
    let visible = true

    const animate = () => {
      if (!pointer.current) phi += step
      globe!.update({ phi: phi + offset.current.phi + drag.current.phi, theta: 0.2 + offset.current.theta + drag.current.theta })
      frame = visible ? requestAnimationFrame(animate) : 0
    }

    const init = () => {
      const width = canvas.offsetWidth
      if (width === 0 || globe) return
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width, height: width,
        phi: 0, theta: 0.2, dark: 0, diffuse: 0.6,
        mapSamples: 16000, mapBrightness: 6,
        baseColor: [1, 1, 1],
        markerColor: [0.13, 0.31, 1],
        glowColor: [0.86, 0.9, 1],
        markerElevation: 0.02,
        markers: markers.map((m) => ({ location: m.location, size: 0.025, id: m.id })),
        arcs,
        arcColor: [1, 0.35, 0.12],
        arcWidth: 0.6, arcHeight: 0.25, opacity: 0.85,
      })
      animate()
      canvas.style.opacity = "1"
    }

    const resize = new ResizeObserver(init)
    resize.observe(canvas)
    // stop rendering while the globe is off screen
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && globe && !frame) animate()
    })
    seen.observe(canvas)

    return () => {
      resize.disconnect()
      seen.disconnect()
      cancelAnimationFrame(frame)
      globe?.destroy()
    }
  }, [markers, arcs, speed])

  return (
    <div className={`relative aspect-square select-none ${className}`}>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        aria-label="Spinning globe showing delivery routes between cities"
        role="img"
        style={{ width: "100%", height: "100%", cursor: "grab", opacity: 0, transition: "opacity 1.2s ease", borderRadius: "50%", touchAction: "pan-y" }}
      />
      {/* labels need CSS anchor positioning; browsers without it just show the dots */}
      {markers.map((m) => (
        <span
          key={m.id}
          aria-hidden
          className="pointer-events-none absolute whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-fg shadow-md supports-[not(position-anchor:--a)]:hidden"
          style={{
            positionAnchor: `--cobe-${m.id}`,
            bottom: "anchor(top)",
            left: "anchor(center)",
            translate: "-50% -4px",
            opacity: `var(--cobe-visible-${m.id}, 0)`,
            filter: `blur(calc((1 - var(--cobe-visible-${m.id}, 0)) * 8px))`,
            transition: "opacity 0.3s, filter 0.3s",
          }}
        >
          {m.label}
        </span>
      ))}
    </div>
  )
}
