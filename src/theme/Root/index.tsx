import React from "react";

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 relative overflow-clip">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex justify-center items-start pt-32 z-0">
        <div className="w-200 h-100 bg-white/3 blur-[120px] rounded-full" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
