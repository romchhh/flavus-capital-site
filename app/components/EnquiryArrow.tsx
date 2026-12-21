import { ArrowUpRight } from "@phosphor-icons/react";

export default function EnquiryArrow({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-10 w-10" : "h-12 w-12";

  return (
    <span
      className={`relative inline-flex ${dim} shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] text-white ${className}`}
    >
      <ArrowUpRight className="relative z-10 h-5 w-5" weight="bold" />
    </span>
  );
}
