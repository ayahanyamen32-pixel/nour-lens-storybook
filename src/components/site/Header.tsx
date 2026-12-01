import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "border-b border-border bg-background/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#home" className={`font-serif text-2xl tracking-wide ${solid ? "text-foreground" : "text-primary-foreground"}`}>
          Nour <span className="italic text-accent">Lens</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-sm tracking-wide transition-colors hover:text-accent ${solid ? "text-foreground" : "text-primary-foreground"}`}
            >
              {n.label}
            </a>
          ))}
          <a href="#booking" className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:brightness-110">
            Book a Session
          </a>
        </nav>
        <button
          type="button"
          className={`-mr-2 p-2 lg:hidden ${solid ? "text-foreground" : "text-primary-foreground"}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border bg-background px-5 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-serif text-xl text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-sm bg-primary py-3 text-center text-sm font-medium text-primary-foreground"
          >
            Book a Session
          </a>
        </nav>
      )}
    </header>
  );
}
