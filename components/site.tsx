"use client";

import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  BatteryCharging,
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Cog,
  Facebook,
  Gauge,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Quote,
  Search,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  TabletSmartphone,
  Timer,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { navItems, siteConfig } from "@/lib/site";

const services = [
  {
    icon: TabletSmartphone,
    title: "Diagnostyka komputerowa",
    copy: "Precyzyjnie wykrywamy usterkę przed rozpoczęciem naprawy.",
  },
  {
    icon: Gauge,
    title: "Serwis okresowy",
    copy: "Przeglądy i obsługa zapewniające niezawodność samochodu.",
  },
  {
    icon: Sparkles,
    title: "Olej i filtry",
    copy: "Dobre materiały i właściwy dobór specyfikacji.",
  },
  {
    icon: Cog,
    title: "Naprawa silnika",
    copy: "Od drobnych napraw po kompleksową regenerację.",
  },
  {
    icon: Car,
    title: "Zawieszenie",
    copy: "Diagnostyka podwozia i przywrócenie komfortu jazdy.",
  },
  {
    icon: ShieldCheck,
    title: "Układ hamulcowy",
    copy: "Kontrola tarcz, klocków, płynu i zacisków.",
  },
  {
    icon: BatteryCharging,
    title: "Elektryka samochodowa",
    copy: "Wykrywanie poboru prądu i naprawa elektroniki.",
  },
  {
    icon: Wrench,
    title: "Serwis opon",
    copy: "Wyważanie, sezonowa wymiana i naprawa ogumienia.",
  },
  {
    icon: Snowflake,
    title: "Klimatyzacja",
    copy: "Diagnostyka, napełnianie i usuwanie nieszczelności.",
  },
  {
    icon: CalendarCheck,
    title: "Przygotowanie do przeglądu",
    copy: "Kompleksowa kontrola najważniejszych układów samochodu.",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Gwarancja jakości",
    copy: "Dokumentujemy wykonane prace i udzielamy gwarancji.",
  },
  {
    icon: CircleDollarSign,
    title: "Przejrzyste ceny",
    copy: "Nie wykonujemy żadnych prac bez Twojej wcześniejszej zgody.",
  },
  {
    icon: Cog,
    title: "Sprawdzone części",
    copy: "Dobieramy części oryginalne lub solidne zamienniki.",
  },
  {
    icon: Timer,
    title: "Terminowa realizacja",
    copy: "Podajemy realny termin i informujemy o postępach.",
  },
  {
    icon: MapPin,
    title: "Dogodna lokalizacja",
    copy: "Serwis we Wrocławiu z komfortową poczekalnią.",
  },
  {
    icon: MessageCircle,
    title: "Indywidualne podejście",
    copy: "Wyjaśniamy problem jasno i bez technicznego żargonu.",
  },
];

const processSteps = [
  ["01", "Rezerwacja", "Wybierz dogodny termin online lub telefonicznie."],
  ["02", "Diagnostyka", "Sprawdzamy samochód i ustalamy przyczynę usterki."],
  ["03", "Wycena", "Wyjaśniamy rozwiązanie i uzgadniamy koszt naprawy."],
  ["04", "Naprawa", "Wykonujemy prace zgodnie z technologią producenta."],
  ["05", "Odbiór", "Przedstawiamy efekt prac i udzielamy gwarancji."],
];

const reviews = [
  {
    name: "Aleksander K.",
    car: "Volkswagen Passat",
    initials: "AK",
    text: "Przyjechałem z hałasem w zawieszeniu. W godzinę znaleźli przyczynę, pokazali uszkodzoną część i uzgodnili cenę. Samochód odebrałem tego samego dnia.",
  },
  {
    name: "Maria L.",
    car: "Toyota RAV4",
    initials: "ML",
    text: "Wreszcie serwis, który nie proponuje zbędnych napraw. Zrobili przegląd, przesłali zdjęcia filtrów i przekazali jasne zalecenia.",
  },
  {
    name: "Andrzej S.",
    car: "BMW 3 Series",
    initials: "AS",
    text: "Skomplikowany problem z elektryką rozwiązali podczas jednej wizyty. Kontakt, terminowość i efekt na bardzo dobrym poziomie.",
  },
];

const faqItems = [
  {
    question: "Ile kosztuje diagnostyka?",
    answer:
      "Cena zależy od rodzaju diagnostyki i modelu samochodu. Podstawowa diagnostyka komputerowa kosztuje od 150 zł. Dokładną cenę podajemy przed rozpoczęciem prac.",
  },
  {
    question: "Jaka jest gwarancja na naprawę?",
    answer:
      "Gwarancja na wykonane usługi wynosi do 12 miesięcy, zależnie od rodzaju naprawy. Warunki i okres gwarancji zapisujemy w dokumencie odbioru.",
  },
  {
    question: "Czy można przyjechać bez rezerwacji?",
    answer:
      "Tak, ale wcześniejsza rezerwacja pozwala nam zapewnić dostępność mechanika i stanowiska. W pilnych przypadkach zadzwoń — postaramy się znaleźć najbliższy wolny termin.",
  },
  {
    question: "Jakie marki samochodów obsługujecie?",
    answer:
      "Obsługujemy większość europejskich, japońskich, koreańskich i amerykańskich samochodów osobowych. Podczas rezerwacji podaj markę, model i rok produkcji.",
  },
];

const gallery = [
  {
    src: "/images/workshop.png",
    alt: "Nowoczesna strefa serwisowa",
    label: "Strefa serwisowa",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/diagnostics.png",
    alt: "Diagnostyka komputerowa samochodu",
    label: "Diagnostyka",
    className: "",
  },
  {
    src: "/images/brake-service.png",
    alt: "Serwis układu hamulcowego",
    label: "Precyzyjna naprawa",
    className: "",
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Strona główna">
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
        <span className="absolute -right-2 top-1 h-1 w-9 rotate-[-35deg] bg-white/30" />
        <Gauge className="size-5" strokeWidth={2.5} />
      </span>
      <span className="leading-none">
        <span
          className={`block text-[15px] font-extrabold tracking-[-0.03em] ${
            light ? "text-white" : "text-slate-950 dark:text-white"
          }`}
        >
          ECONOM
        </span>
        <span className="mt-1 block text-[9px] font-bold tracking-[0.24em] text-orange-500">
          AUTO SERVICE
        </span>
      </span>
    </a>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = stored ? stored === "dark" : prefersDark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition hover:border-orange-400 hover:text-orange-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
      aria-label={dark ? "Włącz jasny motyw" : "Włącz ciemny motyw"}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const mobileMenu =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm lg:hidden"
                onClick={() => setOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Menu mobilne"
              >
                <motion.nav
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 280 }}
                  className="ml-auto flex min-h-[100dvh] w-[86%] max-w-sm flex-col bg-white p-7 text-slate-950 shadow-2xl dark:bg-slate-950 dark:text-white"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="mb-10 flex items-center justify-between">
                    <Logo />
                    <button
                      onClick={() => setOpen(false)}
                      className="grid size-10 place-items-center rounded-full border border-slate-200 dark:border-white/10"
                      aria-label="Zamknij menu"
                    >
                      <X className="size-5" />
                    </button>
                  </div>
                  <div className="flex flex-col gap-1">
                    {navItems.map((item, index) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="border-b border-slate-200 py-5 text-xl font-bold dark:border-white/10"
                      >
                        <span className="mr-3 text-xs text-orange-500">
                          0{index + 1}
                        </span>
                        {item.label}
                      </a>
                    ))}
                  </div>
                  <a
                    href="#booking"
                    onClick={() => setOpen(false)}
                    className="mt-auto flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-4 font-extrabold text-white"
                  >
                    Umów wizytę <ArrowRight className="size-4" />
                  </a>
                </motion.nav>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90"
            : "bg-transparent"
        }`}
      >
        <div className="container-page flex h-[76px] items-center justify-between">
          <Logo light={!scrolled} />
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition hover:text-orange-500 ${
                  scrolled
                    ? "text-slate-700 dark:text-slate-200"
                    : "text-white/80"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#booking"
              className="hidden rounded-full bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600 md:inline-flex"
            >
              Umów wizytę
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`grid size-10 place-items-center rounded-full border lg:hidden ${
                scrolled
                  ? "border-slate-200 text-slate-900 dark:border-white/10 dark:text-white"
                  : "border-white/20 text-white"
              }`}
              aria-label="Otwórz menu"
              aria-expanded={open}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>
      {mobileMenu}
    </>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const benefits = [
    ["15+", "lat doświadczenia"],
    ["12 mies.", "gwarancji"],
    ["4,9", "ocena klientów"],
  ];

  return (
    <section
      id="top"
      className="noise relative min-h-[760px] overflow-hidden bg-slate-950 text-white md:min-h-screen"
    >
      <Image
        src="/images/hero-service.png"
        alt="Nowoczesny serwis samochodowy"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,12,24,.98)_0%,rgba(5,12,24,.88)_42%,rgba(5,12,24,.25)_78%,rgba(5,12,24,.42)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950 to-transparent" />
      <div className="orange-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(90deg,black,transparent_55%)]" />

      <div className="container-page relative z-10 flex min-h-[760px] flex-col justify-center pb-28 pt-36 md:min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-400"
        >
          <span className="h-px w-8 bg-orange-500" />
          Serwis samochodowy we Wrocławiu
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="max-w-4xl text-balance text-[clamp(3.2rem,8.5vw,7.4rem)] font-extrabold leading-[0.88] tracking-[-0.07em]"
        >
          Naprawa auta.
          <span className="block text-orange-500">Bez zbędnych słów.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16 }}
          className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg"
        >
          Profesjonalna obsługa, uczciwa diagnostyka i jasna komunikacja
          na każdym etapie.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#booking"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-extrabold transition hover:bg-orange-600"
          >
            Umów wizytę w serwisie
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-extrabold backdrop-blur transition hover:bg-white/10"
          >
            <Phone className="size-4 text-orange-400" />
            {siteConfig.phoneDisplay}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-16 grid max-w-2xl grid-cols-3 border-t border-white/15 pt-7"
        >
          {benefits.map(([value, label], index) => (
            <div
              key={label}
              className={index ? "border-l border-white/15 pl-5 md:pl-8" : ""}
            >
              <div className="text-xl font-extrabold md:text-3xl">{value}</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 md:text-xs">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/45 md:flex">
        <span>Przewiń</span>
        <span className="h-9 w-px bg-gradient-to-b from-orange-500 to-transparent" />
      </div>
    </section>
  );
}

function About() {
  const bullets = [
    "Certyfikowani specjaliści",
    "Profesjonalne wyposażenie",
    "Dokumentacja foto i wideo",
    "Gwarancja na usługi",
  ];

  return (
    <section id="about" className="section-pad overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-900 md:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/workshop.png"
              alt="Zespół i wyposażenie ECONOM AUTO SERVICE"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-slate-950/75 p-5 text-white backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-orange-500">
                  <ShieldCheck className="size-6" />
                </span>
                <div>
                  <div className="font-extrabold">Dbamy jak o własne auto</div>
                  <div className="mt-1 text-xs text-slate-300">
                    Od pierwszej diagnostyki po odbiór samochodu
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-5 -top-5 -z-10 size-40 rounded-full bg-orange-500/15 blur-3xl" />
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow">O nas</span>
          <h2 className="section-title">
            Serwis, któremu możesz powierzyć samochód
          </h2>
          <p className="section-copy">
            ECONOM AUTO SERVICE rozwinął się z niewielkiego warsztatu
            w nowoczesny, wielospecjalistyczny serwis. Łączymy doświadczenie
            mechaników, precyzyjny sprzęt i partnerskie podejście.
          </p>
          <p className="section-copy">
            Nasz cel jest prosty: znaleźć rzeczywistą przyczynę usterki,
            uzgodnić przejrzysty plan naprawy i oddać samochód na czas.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {bullets.map((bullet) => (
              <div
                key={bullet}
                className="flex items-center gap-3 text-sm font-bold"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange-500/10 text-orange-500">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                {bullet}
              </div>
            ))}
          </div>
          <div className="mt-10 flex items-center gap-5 border-t border-slate-200 pt-7 dark:border-white/10">
            <div className="text-5xl font-extrabold tracking-[-0.06em] text-orange-500">
              15+
            </div>
            <div className="max-w-[14rem] text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
              lat doświadczenia w obsłudze samochodów różnych marek
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-pad bg-slate-950 text-white">
      <div className="container-page">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Nasze usługi</span>
            <h2 className="section-title max-w-3xl">
              Wszystko, czego potrzebuje Twój samochód
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Od przeglądu okresowego po złożone naprawy. Najpierw diagnozujemy,
            potem wyjaśniamy i rozpoczynamy pracę dopiero po Twojej akceptacji.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 p-px sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={(index % 5) * 0.05}
                className="h-full"
              >
                <article className="group h-full min-h-64 bg-slate-950 p-6 transition duration-300 hover:bg-[#17243a]">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-white/5 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                      <Icon className="size-6" strokeWidth={1.8} />
                    </span>
                    <span className="text-[10px] font-bold text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-9 text-lg font-extrabold leading-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {service.copy}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <Reveal>
          <span className="eyebrow">Dlaczego my</span>
          <h2 className="section-title">Spokój zaczyna się od zaufania</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={(index % 3) * 0.08}>
                <article className="h-full rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-slate-950/5 dark:border-white/10 dark:bg-[#0f1b2d]">
                  <Icon className="size-7 text-orange-500" strokeWidth={1.8} />
                  <h3 className="mt-6 text-xl font-extrabold">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                    {reason.copy}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section-pad overflow-hidden bg-[#f2f5f8] dark:bg-[#0a1424]">
      <div className="container-page">
        <Reveal>
          <span className="eyebrow">Jak działamy</span>
          <h2 className="section-title">Pięć prostych kroków</h2>
        </Reveal>
        <div className="relative mt-16 grid gap-8 lg:grid-cols-5 lg:gap-4">
          {processSteps.map(([number, title, copy], index) => (
            <Reveal key={number} delay={index * 0.08} className="relative">
              <article className="flex gap-5 lg:block">
                {index < processSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-14 top-7 hidden w-[calc(100%_-_2.5rem)] border-t border-dashed border-orange-400/60 lg:block"
                  />
                )}
                <div className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-[#f2f5f8] bg-slate-950 text-sm font-extrabold text-white shadow-[0_0_0_1px_rgba(249,115,22,.35)] dark:border-[#0a1424]">
                  {number}
                </div>
                <div className="lg:mt-7">
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState<(typeof gallery)[number] | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="section-pad">
      <div className="container-page">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Galeria</span>
            <h2 className="section-title">Przestrzeń precyzyjnych napraw</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400">
            Czystość, porządek i nowoczesne wyposażenie nie są dekoracją,
            lecz podstawą powtarzalnej jakości.
          </p>
        </Reveal>
        <div className="mt-12 grid auto-rows-[260px] gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <Reveal
              key={item.src}
              className={item.className}
              delay={index * 0.08}
            >
              <button
                onClick={() => setActive(item)}
                className="group relative h-full w-full overflow-hidden rounded-3xl bg-slate-900 text-left"
                aria-label={`Otwórz zdjęcie: ${item.label}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 text-sm font-extrabold text-white">
                  {item.label}
                </span>
                <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                  <Search className="size-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/95 p-4 backdrop-blur"
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-white/10 text-white"
              aria-label="Zamknij zdjęcie"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              className="relative h-[75vh] w-full max-w-6xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="section-pad bg-slate-950 text-white">
      <div className="container-page">
        <Reveal className="text-center">
          <span className="eyebrow">Opinie</span>
          <h2 className="section-title mx-auto">Klienci polecają nas dalej</h2>
          <div className="mt-5 flex items-center justify-center gap-2 text-sm">
            <span className="flex text-orange-400">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star key={item} className="size-4 fill-current" />
              ))}
            </span>
            <strong>4,9</strong>
            <span className="text-slate-500">na podstawie ponad 280 opinii</span>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.08}>
              <article className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                <Quote className="absolute right-6 top-6 size-10 text-orange-500/20" />
                <div className="flex text-orange-400">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <Star key={item} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-7 min-h-32 text-sm leading-7 text-slate-300">
                  “{review.text}”
                </p>
                <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-orange-500 text-sm font-extrabold">
                    {review.initials}
                  </span>
                  <div>
                    <div className="text-sm font-extrabold">{review.name}</div>
                    <div className="mt-1 text-xs text-slate-500">
                      {review.car}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-pad">
      <div className="container-page grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <Reveal>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Najczęstsze pytania</h2>
          <p className="section-copy">
            Nie znalazłeś odpowiedzi? Zadzwoń — doradzimy w Twojej sytuacji.
          </p>
          <a
            href={`tel:${siteConfig.phone}`}
            className="mt-7 inline-flex items-center gap-3 font-extrabold text-orange-500"
          >
            <Phone className="size-4" />
            {siteConfig.phoneDisplay}
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {faqItems.map((item, index) => {
              const expanded = open === index;
              return (
                <article key={item.question}>
                  <button
                    onClick={() => setOpen(expanded ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left"
                    aria-expanded={expanded}
                  >
                    <span className="font-extrabold">{item.question}</span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full transition ${
                        expanded
                          ? "rotate-180 bg-orange-500 text-white"
                          : "bg-slate-100 dark:bg-white/5"
                      }`}
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-sm leading-7 text-slate-500 dark:text-slate-400">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type FormStatus = {
  type: "idle" | "loading" | "success" | "error";
  message?: string;
};

function BookingForm() {
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "loading" });
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setStatus({ type: "success", message: data.message });
      formRef.current?.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Wystąpił błąd. Spróbuj ponownie.",
      });
    }
  };

  const fieldClass =
    "h-13 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white";

  return (
    <form ref={formRef} onSubmit={submit} className="mt-8 grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Imię *
        </span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          className={fieldClass}
          placeholder="Aleksander"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Telefon *
        </span>
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[+\d\s()-]{10,20}"
          className={fieldClass}
          placeholder="+48 ___ ___ ___"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Marka i model samochodu *
        </span>
        <input
          name="car"
          required
          minLength={2}
          maxLength={80}
          className={fieldClass}
          placeholder="Volkswagen Passat"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Usługa *
        </span>
        <select
          name="service"
          required
          className={`${fieldClass} service-select`}
          defaultValue=""
        >
          <option value="" disabled>
            Wybierz usługę
          </option>
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Preferowany termin *
        </span>
        <input
          name="date"
          required
          type="date"
          min={minDate}
          className={fieldClass}
        />
      </label>
      <label className="block sm:row-span-2">
        <span className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Wiadomość
        </span>
        <textarea
          name="comment"
          maxLength={500}
          className={`${fieldClass} min-h-[8.7rem] resize-none py-3`}
          placeholder="Krótko opisz problem"
        />
      </label>
      <label className="absolute -left-[9999px]" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="self-end">
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-6 text-sm font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-wait disabled:opacity-70"
        >
          {status.type === "loading" ? "Wysyłamy..." : "Umów wizytę w serwisie"}
          {status.type !== "loading" && <ArrowRight className="size-4" />}
        </button>
      </div>
      <div className="sm:col-span-2">
        <AnimatePresence mode="wait">
          {status.type === "success" && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-400"
              role="status"
            >
              {status.message}
            </motion.p>
          )}
          {status.type === "error" && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-600 dark:text-red-400"
              role="alert"
            >
              {status.message}
            </motion.p>
          )}
        </AnimatePresence>
        <p className="mt-3 text-[11px] leading-5 text-slate-400">
          Wysyłając formularz, wyrażasz zgodę na przetwarzanie danych osobowych
          w celu kontaktu dotyczącego rezerwacji.
        </p>
      </div>
    </form>
  );
}

function Contacts() {
  return (
    <section id="contacts" className="bg-[#eef2f6] py-5 dark:bg-[#07101e]">
      <div
        id="booking"
        className="container-page overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-950/5 dark:bg-[#0f1b2d]"
      >
        <div className="grid lg:grid-cols-[.85fr_1.15fr]">
          <div className="relative overflow-hidden bg-slate-950 p-7 text-white md:p-12">
            <div className="orange-grid absolute inset-0 opacity-50" />
            <div className="relative z-10">
              <span className="eyebrow">Kontakt</span>
              <h2 className="mt-5 text-4xl font-extrabold leading-none tracking-[-0.05em] md:text-5xl">
                Przyjedź.
                <span className="block text-orange-500">Zajmiemy się resztą.</span>
              </h2>
              <div className="mt-10 space-y-6">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-start gap-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-orange-500">
                    <Phone className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Telefon</span>
                    <span className="mt-1 block font-extrabold">
                      {siteConfig.phoneDisplay}
                    </span>
                  </span>
                </a>
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-orange-500">
                    <MapPin className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Adres</span>
                    <span className="mt-1 block font-extrabold">
                      {siteConfig.address}
                    </span>
                  </span>
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-orange-500">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Email</span>
                    <span className="mt-1 block font-extrabold">
                      {siteConfig.email}
                    </span>
                  </span>
                </a>
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/5 text-orange-500">
                    <Clock3 className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">
                      Godziny otwarcia
                    </span>
                    {siteConfig.hours.map((item) => (
                      <span
                        key={item}
                        className="mt-1 block text-sm font-semibold"
                      >
                        {item}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
              <div className="mt-10 flex gap-3">
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-orange-500 hover:text-orange-500"
                  aria-label="Instagram"
                >
                  <Instagram className="size-4" />
                </a>
                <a
                  href={siteConfig.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-orange-500 hover:text-orange-500"
                  aria-label="Telegram"
                >
                  <MessageCircle className="size-4" />
                </a>
                <a
                  href="#"
                  className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-orange-500 hover:text-orange-500"
                  aria-label="Facebook"
                >
                  <Facebook className="size-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="p-7 md:p-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-500">
              Rezerwacja online
            </span>
            <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.04em]">
              Wybierz dogodny termin
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Zostaw dane kontaktowe — nasz doradca ustali szczegóły
              i potwierdzi rezerwację.
            </p>
            <BookingForm />
          </div>
        </div>
        <div className="h-[360px] border-t border-slate-200 dark:border-white/10">
          <iframe
            title="ECONOM AUTO SERVICE na mapie"
            src={siteConfig.mapEmbed}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale-[.75] transition hover:grayscale-0"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#07101e] pb-28 pt-14 text-white md:pb-8">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Profesjonalna naprawa i serwis samochodów we Wrocławiu.
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-sm font-extrabold text-slate-300 transition hover:text-orange-500"
          >
            Wróć na górę
            <span className="grid size-10 place-items-center rounded-full border border-white/15">
              <ArrowUp className="size-4" />
            </span>
          </a>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-slate-600 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} ECONOM AUTO SERVICE</p>
          <p>Diagnostyka. Naprawa. Pewność.</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-5 left-4 right-4 z-40 flex gap-2 rounded-2xl border border-white/10 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-xl md:hidden">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-xs font-extrabold text-white"
        >
          <Phone className="size-4" /> Zadzwoń
        </a>
        <a
          href={siteConfig.telegram}
          target="_blank"
          rel="noreferrer"
          className="grid size-11 place-items-center rounded-xl bg-white/10 text-white"
          aria-label="Napisz na Telegramie"
        >
          <MessageCircle className="size-5" />
        </a>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-7 right-7 z-40 hidden flex-col gap-3 md:flex"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full bg-emerald-500 text-white shadow-xl transition hover:-translate-y-1"
              aria-label="Napisz na WhatsAppie"
            >
              <MessageCircle className="size-5" />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="grid size-12 place-items-center rounded-full bg-slate-950 text-white shadow-xl transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
              aria-label="Wróć na górę"
            >
              <ArrowUp className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Site() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Reasons />
        <Process />
        <Gallery />
        <Reviews />
        <Faq />
        <Contacts />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
