export type NavChild = { href: string; label: string; desc: string };
export type NavLink = { href: string; label: string; children?: NavChild[] };

export const mainLinks: NavLink[] = [
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about#who-we-are", label: "Who we are", desc: "Our story and mission" },
      { href: "/about#team", label: "Meet the team", desc: "The people behind the work" },
      { href: "/about#faq", label: "FAQ", desc: "Common questions answered" },
    ],
  },
  {
    href: "/painted-dogs",
    label: "Painted Dogs",
    children: [
      { href: "/painted-dogs#species", label: "About the species", desc: "Who painted dogs are" },
      { href: "/painted-dogs#threats", label: "Threats and challenges", desc: "Snares, habitat and conflict" },
    ],
  },
  {
    href: "/our-work",
    label: "Our Work",
    children: [
      { href: "/our-work#anti-poaching", label: "Anti-poaching", desc: "Daily patrols and snare removal" },
      { href: "/our-work#rehabilitation", label: "Rehabilitation", desc: "Care for sick and orphaned dogs" },
      { href: "/our-work#bush-camp", label: "Children's Bush Camp", desc: "Free camps for local schools" },
      { href: "/our-work#community", label: "Community", desc: "Boreholes, gardens and art" },
    ],
  },
  {
    href: "/get-involved",
    label: "Get Involved",
    children: [
      { href: "/get-involved#donate", label: "Donate", desc: "Fund the work on the ground" },
      { href: "/get-involved#visit", label: "Visit us", desc: "The visitor centre in Dete" },
      { href: "/get-involved#share", label: "Spread the word", desc: "Help others learn about painted dogs" },
    ],
  },
];

export const moreLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/get-involved", label: "Donate" },
];