import { Check, Instagram, Facebook, Mail, MapPin, Phone, Linkedin } from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import { CONTACT, NAV, SERVICES } from "./data";

const eyebrow = "text-xs font-medium uppercase tracking-[0.3em] text-gold-deep";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden" aria-labelledby="hero-title">
      <img src={hero} alt="Photographer holding a camera in a sunlit field at golden hour" fetchPriority="high" className="absolute inset-0 size-full object-cover object-[75%_center]" />
      <div className="absolute inset-0 bg-linear-to-t from-overlay via-overlay/50 to-overlay/20" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-8 md:pb-28">
        <p className="animate-fade-up text-xs font-medium uppercase tracking-[0.35em] text-accent">Portraits · Events · Graduations</p>
        <h1 id="hero-title" className="mt-5 max-w-3xl animate-fade-up text-5xl leading-[1.05] text-primary-foreground [animation-delay:120ms] sm:text-6xl lg:text-7xl">
          Every Moment Deserves to Be <em className="text-accent">Remembered.</em>
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-primary-foreground/85 [animation-delay:240ms] md:text-lg">
          Nour Lens is a freelance photography studio in Egypt, creating honest, timeless images of the people and
          milestones that matter most to you.
        </p>
        <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:360ms] sm:flex-row">
          <a href="#gallery" className="rounded-sm bg-primary-foreground px-7 py-3.5 text-center text-sm font-medium text-foreground transition hover:bg-background">
            Explore My Work
          </a>
          <a href="#booking" className="rounded-sm bg-accent px-7 py-3.5 text-center text-sm font-medium text-accent-foreground transition hover:brightness-110">
            Book a Session
          </a>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 md:py-32" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-20 md:px-8">
        <img src={about} alt="Hands holding a vintage film camera beside a sunlit window" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        <div>
          <p className={eyebrow}>About Nour Lens</p>
          <h2 id="about-title" className="mt-3 text-4xl leading-tight md:text-5xl">Capturing the quiet, honest moments in between.</h2>
          <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Nour means <em>light</em> — and light is where every photograph begins. Nour Lens was born from a simple
              belief: the most meaningful images are rarely the posed ones, but the laughter, glances and small gestures
              that happen naturally.
            </p>
            <p>
              Whether it's a portrait session, a family celebration or the day you finally throw your graduation cap,
              the goal is the same — to make you feel at ease and create photographs you'll want to return to for years.
            </p>
          </div>
          <a href="#services" className="mt-10 inline-block border-b border-accent pb-1 text-sm font-medium tracking-wide transition-colors hover:text-gold-deep">
            View services & pricing
          </a>
        </div>
      </div>
    </section>
  );
}

export function Services({ onBook }: { onBook: (pkg: string) => void }) {
  return (
    <section id="services" className="py-20 md:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className={eyebrow}>Services & pricing</p>
        <h2 id="services-title" className="mt-3 text-4xl md:text-5xl">Packages</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">Prices shown are illustrative placeholders for this prototype.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.title} className="group flex flex-col border border-border bg-card transition-shadow duration-500 hover:shadow-xl">
              <div className="overflow-hidden">
                <img src={s.image} alt={s.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 font-serif text-xl text-gold-deep">{s.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {s.includes.map((i) => (
                    <li key={i} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onBook(s.pkg)}
                  className="mt-8 w-full rounded-sm border border-primary py-3 text-sm font-medium transition hover:bg-primary hover:text-primary-foreground"
                  aria-label={`Book This Package: ${s.title}`}
                >
                  Book This Package
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
];

export function Contact() {
  const items = [
    { Icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { Icon: Phone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phoneHref}` },
    { Icon: MapPin, label: "Location", value: `${CONTACT.location} · available across Egypt` },
  ];
  return (
    <section id="contact" className="py-20 md:py-28" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className={eyebrow}>Contact</p>
        <h2 id="contact-title" className="mt-3 text-4xl md:text-5xl">Say hello</h2>
        <p className="mt-4 text-sm text-muted-foreground">Contact details below are fictional placeholders.</p>
        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
          {items.map(({ Icon, label, value, href }) => (
            <li key={label} className="min-w-0 bg-background p-8">
              <Icon className="size-6 text-gold-deep" aria-hidden="true" />
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
              {href ? (
                <a href={href} className="mt-2 block break-words font-serif text-xl hover:text-gold-deep">{value}</a>
              ) : (
                <p className="mt-2 font-serif text-xl">{value}</p>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex items-center gap-3">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Nour Lens on ${label} (opens in new tab)`} className="flex size-11 items-center justify-center rounded-full border border-input transition hover:border-accent hover:text-gold-deep">
              <Icon className="size-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[2fr_1fr_1.5fr] md:px-8">
        <div>
          <p className="font-serif text-3xl">Nour <span className="italic text-accent">Lens</span></p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            Freelance portrait, event and graduation photography based in Egypt — honest images of meaningful moments.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/60">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-accent">{n.label}</a></li>
            ))}
            <li><a href="#booking" className="hover:text-accent">Book a Session</a></li>
          </ul>
        </nav>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/60">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`mailto:${CONTACT.email}`} className="break-words hover:text-accent">{CONTACT.email}</a></li>
            <li><a href={`tel:${CONTACT.phoneHref}`} className="hover:text-accent">{CONTACT.phone}</a></li>
            <li>{CONTACT.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-primary-foreground/60 md:px-8">
          © {new Date().getFullYear()} Nour Lens Photography. A fictional business — demo website.
        </p>
      </div>
    </footer>
  );
}
