import { cn } from "@/lib/utils";

/** A restrained laptop: dark bezel, hairline hinge, theme-aware screen inside. */
export function LaptopFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative", className)}>
      <div className="rounded-t-[18px] border border-[#1d2a25] bg-[#0c1411] p-[1.6%] pb-[2.2%] shadow-[0_40px_80px_-40px_rgb(7_21_16/0.55)]">
        <div className="mx-auto mb-[1%] size-1 rounded-full bg-[#26332e]" aria-hidden />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-background">{children}</div>
      </div>
      <div className="relative mx-[-4%] h-[10px] rounded-b-[14px] border border-t-0 border-[#c9cfcb] bg-gradient-to-b from-[#e7ebe8] to-[#b9c1bc] dark:border-[#2a3b34] dark:from-[#33433d] dark:to-[#1b2722] sm:h-[14px]">
        <div className="mx-auto h-[4px] w-[14%] rounded-b-md bg-black/10" aria-hidden />
      </div>
    </div>
  );
}
