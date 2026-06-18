import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CirclePlay,
  Menu,
  Play,
  Star,
  X
} from "lucide-react";
import { backdropImages, benefits, categories, fallbackPosters, faqs, plans, steps } from "./content";
import { loadCatalog, type MediaItem } from "./tmdb";

const quiz = [
  { question: "Você já utiliza o Telegram?", options: ["Sim", "Ainda não"] },
  { question: "Com que frequência você assiste filmes ou séries?", options: ["Todos os dias", "Algumas vezes por semana", "Apenas finais de semana"] },
  { question: "Você gosta de receber indicações diárias de filmes e séries?", options: ["Sim", "Claro"] },
  { question: "Onde pretende assistir?", options: ["Celular", "Smart TV", "Ambos"] }
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Quiz", href: "#quiz" },
    { label: "Experiência", href: "#vendas" },
    { label: "Catálogo", href: "#catalogo" },
    { label: "Planos", href: "#planos" },
    { label: "FAQ", href: "#faq" }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/55 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 font-black tracking-wide">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ember text-lg shadow-glow">42</span>
          <span>Poltrona 42</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-white/72 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <a href="#quiz" className="hidden rounded-full bg-white px-5 py-2 text-sm font-extrabold text-black transition hover:bg-ember hover:text-white md:block">
          Começar
        </a>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Abrir menu">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-night/95 px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-white/80" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function HeroPosterRows() {
  const rows = [0, 1, 2, 3, 4].map((row) => [...fallbackPosters.slice(row), ...fallbackPosters.slice(0, row), ...fallbackPosters]);

  return (
    <div className="absolute inset-0 -rotate-6 scale-110 overflow-hidden opacity-50 blur-[1px]">
      {rows.map((posters, index) => (
        <div key={index} className="poster-track mb-5" style={{ marginLeft: index % 2 ? "-9rem" : "-2rem" }}>
          {[...posters, ...posters].map((poster, posterIndex) => (
            <img
              key={`${poster}-${posterIndex}`}
              src={poster}
              alt=""
              loading="eager"
              className="h-44 w-28 rounded-md object-cover shadow-2xl sm:h-56 sm:w-36 lg:h-64 lg:w-44"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 190]);

  return (
    <section id="hero" className="noise relative flex min-h-screen items-center justify-center overflow-hidden bg-night px-5 pt-16">
      <motion.div className="absolute inset-0" style={{ y }}>
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center blur-2xl"
          style={{ backgroundImage: `url(${backdropImages[0]})` }}
        />
        <HeroPosterRows />
      </motion.div>
      <div className="hero-mask absolute inset-0" />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <div className="mx-auto mb-8 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-white/84 backdrop-blur-md">
          <CirclePlay size={18} className="text-ember" />
          Poltrona 42
        </div>
        <h1 className="mx-auto max-w-5xl text-balance text-5xl font-black uppercase leading-[0.92] tracking-normal text-white sm:text-7xl lg:text-8xl">
          Assista filmes e séries pelo Telegram
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg font-medium leading-relaxed text-white/78 sm:text-2xl">
          Assista em segundos. Sem anúncios. Atualizações todos os dias.
        </p>
        <div className="mt-10 flex justify-center">
          <a href="#quiz" className="glow-button group inline-flex items-center gap-3 rounded-full bg-ember px-8 py-4 text-sm font-black uppercase tracking-wide text-white shadow-glow transition hover:scale-[1.03] sm:px-10">
            Começar agora
            <ArrowRight size={19} className="transition group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function Quiz() {
  const [step, setStep] = useState(0);
  const progress = ((step + 1) / 5) * 100;

  return (
    <section id="quiz" className="relative min-h-screen overflow-hidden bg-night px-5 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,0,60,.18),transparent_38%)]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-12rem)] max-w-4xl flex-col justify-center">
        <div className="mb-12 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-ember shadow-glow" animate={{ width: `${progress}%` }} />
        </div>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.45 }}
          className="red-border rounded-[2rem] p-7 shadow-panel sm:p-12"
        >
          {step < 4 ? (
            <>
              <span className="text-sm font-black uppercase text-ember">Pergunta {step + 1}</span>
              <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">{quiz[step].question}</h2>
              <div className="mt-10 grid gap-4">
                {quiz[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setStep((value) => Math.min(value + 1, 4))}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[.045] p-5 text-left text-lg font-bold transition hover:-translate-y-1 hover:border-ember/80 hover:bg-ember/12"
                  >
                    <span className="flex items-center gap-4">
                      <span className="grid h-6 w-6 place-items-center rounded-full border border-white/25 transition group-hover:border-ember">
                        <span className="h-2.5 w-2.5 rounded-full bg-ember opacity-0 transition group-hover:opacity-100" />
                      </span>
                      {option}
                    </span>
                    <ArrowRight size={18} className="text-white/40 transition group-hover:translate-x-1 group-hover:text-white" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="py-10 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ember text-white shadow-glow">
                <Check size={30} />
              </span>
              <h2 className="mt-8 text-4xl font-black sm:text-6xl">Tudo pronto!</h2>
              <p className="mx-auto mt-5 max-w-xl text-xl text-white/72">Encontramos a melhor experiência para o seu perfil.</p>
              <a href="#vendas" className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black uppercase text-black transition hover:bg-ember hover:text-white">
                Continuar
                <ArrowRight size={18} />
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mx-auto mb-12 max-w-3xl text-center">
      <span className="text-sm font-black uppercase tracking-[.22em] text-ember">{eyebrow}</span>
      <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-white/64">{text}</p>}
    </motion.div>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-night px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Simples e rápido" title="Como funciona" text="Do acesso ao play, a experiência foi pensada para eliminar fricção." />
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((item, index) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.55 }}
              className="red-border rounded-3xl p-8 transition duration-300 hover:-translate-y-2"
            >
              <item.icon className="mb-8 h-12 w-12 text-ember" />
              <h3 className="text-2xl font-black">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-white/62">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PosterCard({ item }: { item: MediaItem }) {
  return (
    <div className="group relative aspect-[2/3] overflow-hidden rounded-lg bg-white/5">
      <img src={item.poster} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/25 to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="flex items-center gap-2 text-xs font-bold text-white/90">
          <Star size={13} className="fill-ember text-ember" />
          {item.rating}
          <span className="text-white/45">•</span>
          {item.year}
        </div>
        <h3 className="mt-1 line-clamp-2 text-sm font-black">{item.title}</h3>
      </div>
    </div>
  );
}

function Catalog() {
  const [rows, setRows] = useState<Array<{ title: string; reverse: boolean; items: MediaItem[] }>>([]);

  useEffect(() => {
    let mounted = true;
    loadCatalog().then((catalog) => {
      if (mounted) setRows(catalog);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const skeleton = useMemo(
    () =>
      fallbackPosters.map((poster, index) => ({
        id: index,
        title: "Poltrona 42",
        poster,
        backdrop: poster,
        rating: "9.0",
        year: "2026"
      })),
    []
  );

  const safeRows = rows.length ? rows : [{ title: "Carregando catálogo", reverse: false, items: skeleton }];

  return (
    <section id="catalogo" className="overflow-hidden bg-night py-24">
      <div className="px-5">
        <SectionTitle eyebrow="Catálogo vivo" title="Capas, estreias e favoritos em movimento" text="Carrosséis carregados automaticamente pela TMDB, com destaque para tendências, filmes, séries e animes." />
      </div>
      <div className="space-y-12">
        {safeRows.map((row, index) => (
          <div key={row.title}>
            <div className="mx-auto mb-4 max-w-7xl px-5">
              <h3 className="text-xl font-black sm:text-2xl">{row.title}</h3>
            </div>
            <Swiper
              modules={[Autoplay, FreeMode]}
              slidesPerView={2.25}
              spaceBetween={14}
              loop
              freeMode
              speed={index % 2 ? 7000 : 6200}
              autoplay={{ delay: 0, disableOnInteraction: false, reverseDirection: row.reverse }}
              breakpoints={{
                640: { slidesPerView: 3.4, spaceBetween: 18 },
                1024: { slidesPerView: 5.8, spaceBetween: 20 },
                1440: { slidesPerView: 7.4, spaceBetween: 22 }
              }}
              className="catalog-swiper px-5"
            >
              {[...row.items, ...row.items].map((item, itemIndex) => (
                <SwiperSlide key={`${row.title}-${item.id}-${itemIndex}`}>
                  <PosterCard item={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-night px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Tudo incluso" title="Uma assinatura feita para assistir sem esforço" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
          {benefits.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.035 }}
              className="red-border flex min-h-36 flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-1"
            >
              <item.icon className="h-8 w-8 text-ember" />
              <h3 className="text-base font-black">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="bg-night px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Escolha o clima" title="Categorias para todos os momentos" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article key={category.title} className="group relative h-64 overflow-hidden rounded-3xl">
              <img src={category.image} alt={category.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <h3 className="absolute bottom-6 left-6 text-3xl font-black">{category.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="planos" className="relative bg-night px-5 py-24">
      <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_50%_10%,rgba(255,0,60,.26),transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle eyebrow="Planos" title="Como você prefere assistir?" text="Escolha pela experiência, não apenas pelo preço." />
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <motion.article
              key={plan.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative rounded-[2rem] p-7 shadow-panel transition hover:-translate-y-2 ${plan.featured || plan.premium ? "border border-ember/70 bg-ember/10 shadow-glow" : "red-border"}`}
            >
              {plan.featured && <div className="absolute -top-4 left-7 rounded-full bg-ember px-4 py-2 text-xs font-black uppercase">Mais escolhido</div>}
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-white/10 px-4 py-2 text-xs font-black uppercase text-white/72">{plan.label}</span>
                <plan.icon className="h-10 w-10 text-ember" />
              </div>
              <h3 className="mt-8 text-3xl font-black">{plan.title}</h3>
              <p className="mt-5 text-6xl font-black">{plan.price}</p>
              <ul className="mt-8 space-y-3 text-white/74">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check size={18} className="text-ember" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href={plan.href} target="_blank" rel="noreferrer" className="mt-9 flex min-h-14 items-center justify-center rounded-full bg-white px-5 text-center text-sm font-black uppercase leading-tight text-black transition hover:bg-ember hover:text-white">
                {plan.button}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="bg-night px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="rounded-2xl border border-white/10 bg-white/[.04]">
              <button onClick={() => setActive(active === index ? -1 : index)} className="flex w-full items-center justify-between gap-5 p-6 text-left text-lg font-black">
                {question}
                <ChevronDown className={`shrink-0 transition ${active === index ? "rotate-180 text-ember" : "text-white/50"}`} />
              </button>
              <motion.div animate={{ height: active === index ? "auto" : 0, opacity: active === index ? 1 : 0 }} className="overflow-hidden">
                <p className="px-6 pb-6 leading-relaxed text-white/64">{answer}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-white/55 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3 font-black text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ember">42</span>
            Poltrona 42
          </div>
          <p className="mt-3 text-sm">Copyright 2026 Poltrona 42. Todos os direitos reservados.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm">
          <a href="#catalogo" className="hover:text-white">Catálogo</a>
          <a href="#planos" className="hover:text-white">Planos</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
          <a href="#" className="hover:text-white">Política</a>
          <a href="#" className="hover:text-white">Termos</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-night text-white">
      <Header />
      <main>
        <Hero />
        <Quiz />
        <div id="vendas">
          <HowItWorks />
          <Catalog />
          <Benefits />
          <Categories />
          <Plans />
        </div>
        <Faq />
      </main>
      <Footer />
      <a href="#quiz" className="fixed bottom-5 right-5 z-40 hidden rounded-full bg-ember p-4 text-white shadow-glow transition hover:scale-105 sm:grid" aria-label="Começar">
        <Play size={20} className="fill-white" />
      </a>
    </div>
  );
}
