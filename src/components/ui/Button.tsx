import Link from "next/link";

type Variant = "primary" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-rust text-white hover:bg-rust-dark",
  outline:
    "border border-white/70 text-white hover:bg-white hover:text-charcoal",
  light: "bg-white text-charcoal hover:bg-cream",
};

export default function Button({
  href,
  variant = "primary",
  external = false,
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition duration-300 ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}