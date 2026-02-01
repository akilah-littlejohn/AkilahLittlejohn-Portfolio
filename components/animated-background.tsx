export function AnimatedBackground() {
  return (
    <div 
      className="pointer-events-none fixed -left-1/2 -top-1/2 z-0 h-[200%] w-[200%] animate-drift"
      style={{
        background: `
          radial-gradient(circle at 20% 50%, rgba(0, 255, 136, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(0, 200, 255, 0.02) 0%, transparent 50%)
        `
      }}
    />
  )
}
