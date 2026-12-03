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
      <svg
        viewBox="35 34 465 350"
        className="signature h-28 w-auto"
        aria-hidden="true"
      >
        <path
          className="signature-pen"
          pathLength="1"
          d="M 126.5 53 C 135.5 78 138.7 119 138.6 164 C 139 219 136 291 136 347 Q 135.8 365 140.4 357 C 147.8 346 153.4 315 162 289 C 171.5 259 185 226 209 200 C 240 165 265 155 316 147.5 C 241 155.3 160 157.5 85 154.8 Q 45 154 59 161 C 113 191 168 221 211 250 C 258 282 290 318 321 350 Q 331 359 323 343 C 307 313 296 281 296 248 C 296 202 319 163 358 139 C 387 123 420 117 444 118.5 C 473 118.5 485 130 473 150 C 454 181 390 214 322 222"
        />
      </svg>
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
