import { FaFacebookF, FaInstagram, FaTiktok, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "@/lib/site";

const items = [
  { label: "Facebook", href: site.facebook, Icon: FaFacebookF },
  { label: "Instagram", href: site.instagram, Icon: FaInstagram },
  { label: "TikTok", href: site.tiktok, Icon: FaTiktok },
  { label: "X (Twitter)", href: site.x, Icon: FaXTwitter },
  { label: "Email", href: `mailto:${site.email}`, Icon: FaEnvelope },
].filter((item) => item.href);

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map(({ label, href, Icon }) => {
        const external = !href.startsWith("mailto:");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-rust text-white transition hover:-translate-y-0.5 hover:bg-rust-dark"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}