import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
      <div className="flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ChevronDown size={20} />
      </div>
    </div>
  );
}