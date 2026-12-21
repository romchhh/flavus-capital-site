import Image from "next/image";

export default function BrandLogo({
  variant = "dark",
  className = "h-9 w-auto md:h-10",
  priority = false,
}: {
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={variant === "light" ? "/brand/logo-light.png" : "/brand/logo-dark.png"}
      alt="Flavus Capital Real Estate"
      width={1822}
      height={401}
      priority={priority}
      className={className}
    />
  );
}
