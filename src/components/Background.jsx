function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] animate-[float_18s_ease-in-out_infinite] rounded-full bg-violet-600/30 blur-[120px]" /> */}
      {/* <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] animate-[float_22s_ease-in-out_infinite_reverse] rounded-full bg-cyan-500/20 blur-[120px]" /> */}
      {/* <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] animate-[float_26s_ease-in-out_infinite] rounded-full bg-fuchsia-500/20 blur-[120px]" /> */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" /> */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(60px, 40px) scale(1.1); }
        }
      `}</style>
    </div>
  )
}

export default Background
