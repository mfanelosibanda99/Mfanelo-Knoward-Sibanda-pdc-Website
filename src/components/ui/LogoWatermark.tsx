import Image from "next/image";

export default function LogoWatermark({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      aria-hidden="true"
      width={600}
      height={600}
      className={`pointer-events-none absolute -z-10 select-none ${
        light ? "opacity-[0.07] brightness-0 invert" : "opacity-[0.06]"
      } ${className}`}
    />
  );
}