const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevinpan02/" },
  { label: "GitHub", href: "https://github.com/kpan02" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=V4GzGhwAAAAJ&hl=en" },
  { label: "Photography", href: "https://www.nyc-gallery.com/" },
  { label: "Minesweeper", href: "https://minesweeper.online/player/1224294" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8">
      <img
        src="/signature.svg"
        alt=""
        className="h-28 w-auto dark:invert"
      />
      <h1 className="text-2xl font-medium tracking-tight">KEVIN PAN</h1>
      <nav className="flex flex-col items-center gap-2 text-base">
        {links.map((link) => (
          <a key={link.label} href={link.href} className="hover:underline">
            {link.label}
          </a>
        ))}
      </nav>
    </main>
  );
}
