import { cn } from "@/lib/utils";

export function PhoneFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19] rounded-[2.4rem] border border-[#1d2a25] bg-[#0c1411] p-[3.5%] shadow-[0_40px_80px_-30px_rgb(7_21_16/0.6)]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[2rem] bg-background">
        <div
          className="absolute top-2 left-1/2 z-10 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-[#0c1411]"
          aria-hidden
        />
        {children}
      </div>
    </div>
  );
}
