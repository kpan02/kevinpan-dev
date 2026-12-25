import { Signature } from "./signature";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevinpan02/" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=V4GzGhwAAAAJ&hl=en" },
  { label: "GitHub", href: "https://github.com/kpan02" },
  { label: "Photography", href: "https://www.nyc-gallery.com/" },
  { label: "Minesweeper", href: "https://minesweeper.online/player/1224294" },
  { label: "Contact", href: "mailto:kevinpan.cs@gmail.com" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-12 pb-16">
      <h1 className="text-4xl font-semibold">KEVIN PAN</h1>
      <Signature />
      <nav className="flex flex-col items-center gap-1 text-xl leading-tight">
        {links.map((link) => (
          <a key={link.label} href={link.href} className="hover:underline">
            {link.label}
          </a>
        ))}
      </nav>
    </main>
  );
}
