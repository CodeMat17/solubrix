import { BrowserFrame } from "./browser-frame";
import { LaptopFrame } from "./laptop-frame";
import { PhoneFrame } from "./phone-frame";

export function Device({
  device,
  url,
  className,
  children,
}: {
  device: "laptop" | "phone" | "browser";
  url?: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (device === "phone") return <PhoneFrame className={className}>{children}</PhoneFrame>;
  if (device === "browser") return <BrowserFrame url={url} className={className}>{children}</BrowserFrame>;
  return <LaptopFrame className={className}>{children}</LaptopFrame>;
}
