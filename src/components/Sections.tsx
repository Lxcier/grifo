"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";
import Logo from "./Logo";
import styles from "./sections.module.css";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

/** Revelação suave ao rolar; sem animação quando o usuário prefere movimento reduzido. */
function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const figureRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1, 0.98]);

  return (
    <header className={styles.hero} id="topo">
      <ThreeScene />
      <div className={styles.heroInner}>
        <div className={styles.heroTop}>
          <Logo light width={110} />
          <nav className={styles.heroNav} aria-label="Navegação principal">
            <a href="#historia">A história</a>
            <a href="#tecnologia">Tecnologia</a>
            <a href="#uso">Na rua</a>
            <a href="#preco">Preço</a>
          </nav>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="kicker kicker--light">Grifo 01 · Tênis tech</p>
          <h1 className={styles.heroTitle} style={{ marginTop: "1rem" }}>
            Nasceu de um sonho. <em>Foi feito para a rua.</em>
          </h1>
          <p className={styles.heroSub}>
            Um tigre que voava desceu girando e virou tênis. O Grifo 01 guarda
            essa origem: escamas integradas, solado robusto e uma faixa azul
            sólida. Sem eletrônica. Sem exagero. Só o tênis.
          </p>
          <div className={styles.heroCtas}>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href="#preco">
              Garantir o Grifo 01
            </a>
            <a className={`${styles.btn} ${styles.btnGhost}`} href="#historia">
              Conhecer a história
            </a>
          </div>
          <p className={styles.priceChip}>
            Lançamento <strong>R$ 899,90</strong> ou 10x de R$ 89,99
          </p>
        </motion.div>
      </div>

      <motion.figure
        ref={figureRef}
        className={styles.heroFigure}
        style={{ y, scale }}
      >
        <Image
          src="/images/grifo-01-hero.webp"
          alt="Grifo 01, o tênis definitivo: cabedal cinza claro com painéis-escama integrados, solado robusto esculpido, gaiola de calcanhar e faixa azul sólida"
          width={1920}
          height={1280}
          priority
        />
        <figcaption>Grifo 01 — a versão definitiva. O tênis não muda.</figcaption>
      </motion.figure>
    </header>
  );
}

export function Story() {
  return (
    <section className={`section ${styles.story}`} id="historia" aria-labelledby="historia-titulo">
      <div className="wrap">
        <Reveal>
          <figure className={styles.tigerStrip}>
            <Image
              src="/images/tigre-voando.webp"
              alt="O tigre que voa, a criatura do sonho que deu origem ao Grifo — tigre robótico branco e cinza voando no céu"
              width={2736}
              height={912}
              loading="lazy"
            />
          </figure>
        </Reveal>
        <div className={styles.storyGrid}>
          <Reveal>
            <p className="kicker">A origem</p>
            <h2 id="historia-titulo" className={styles.storyTitle} style={{ marginTop: "0.75rem" }}>
              Tudo começou num sonho: ele desceu girando e virou tênis.
            </h2>
          </Reveal>
          <Reveal>
            <div className={styles.storyText}>
              <p>
                No sonho, um ser robótico voava no céu. Parecia um tigre —
                branco, meio cinza, com faixas azuis. Ao som de um assovio, ele
                fechou as asas, se encolheu, desceu girando e pousou ao lado.
                Depois, se transformou num tênis.
              </p>
              <p>
                <strong>O nome é Grifo. A criatura, não.</strong> Ela é um
                tigre que voa — focinho de tigre, listras, orelhas de tigre.
                Sem bico, sem cabeça de águia. No tênis, as escamas que abriam
                como asas viraram painéis de TPU integrados ao cabedal, e o
                apoio do calcanhar virou uma gaiola rígida.
              </p>
              <p>
                No mesmo sonho, três marcas fundas ficaram nas costas —
                parecendo arranhão de garra, com sangue escorrendo. É dessa
                imagem que nasce o símbolo da Grifo.
              </p>
            </div>
            <div className={styles.logoRule}>
              <Logo width={96} />
              <p>
                <strong>Três arranhões. Só o do meio sangra.</strong> Menor em
                cima, maior no meio, um embaixo — e só o do meio carrega o fio
                vermelho com uma única gota. Não é um chicote: é um arranhão.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const SPECS = [
  {
    n: "01",
    title: "Escamas integradas",
    text: "Painéis-escama de TPU flexível fosco, termocolados em fileiras sobrepostas na lateral. Planos, integrados ao cabedal: flexionam com o pé e dão suporte lateral.",
  },
  {
    n: "02",
    title: "Frente flexível",
    text: "Knit técnico cinza claro, aberto sobre os dedos. Dobra na caminhada sem apertar, com trama mais fechada no calcanhar.",
  },
  {
    n: "03",
    title: "Calcanhar estável",
    text: "Gaiola rígida externa em TPU, no desenho esculpido da referência, com colarinho acolchoado. É o apoio que, no sonho, eram as aletas.",
  },
  {
    n: "04",
    title: "Faixa azul sólida",
    text: "Uma faixa azul aplicada na lateral e no contorno da entressola. É cor e acabamento — não é LED, não acende, não tem bateria.",
  },
  {
    n: "05",
    title: "Solado robusto",
    text: "Entressola de EVA injetado robusto, desenho chunky esculpido, solado de borracha com tração urbana. Feito para o dia a dia e a caminhada.",
  },
  {
    n: "06",
    title: "Peso de referência",
    text: "Cerca de 320 g no tamanho 40 — mais pesado que um runner leve, de propósito, pela estrutura. Grade do 34 ao 44.",
  },
];

export function Tech() {
  return (
    <section className={`section ${styles.tech}`} id="tecnologia" aria-labelledby="tecnologia-titulo">
      <div className="wrap">
        <Reveal>
          <p className="kicker kicker--light">Tecnologia</p>
          <h2 id="tecnologia-titulo" className={styles.techTitle} style={{ marginTop: "0.75rem" }}>
            Robusto no visual, simples de construir.
          </h2>
          <p className={styles.techLead}>
            A diferença para um tênis comum está no desenho robusto e na
            proporção — não numa tecnologia impossível. Materiais padrão de
            mercado, construção conhecida.
          </p>
        </Reveal>
        <div className={styles.specGrid}>
          {SPECS.map((spec) => (
            <Reveal key={spec.n}>
              <article className={styles.specCard}>
                <span className={styles.num}>{spec.n}</span>
                <h3>{spec.title}</h3>
                <p>{spec.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className={styles.noList}>
            <h3>O que ele não tem</h3>
            <p>
              Sem motor, sem bateria, sem LED, sem asas para fora e sem peças
              que abrem sozinhas. O visual tech vem do desenho, não de
              eletrônica. O Grifo 01 funciona 100% sem nada disso.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SHOTS = [
  {
    src: "/images/uso-rua-noite.webp",
    alt: "Pessoa usando o Grifo 01 na rua à noite",
    title: "Na rua, à noite",
    text: "A faixa azul e o solado chunky segurando a presença depois que o dia acaba.",
  },
  {
    src: "/images/uso-corrida.webp",
    alt: "Close do Grifo 01 em uso, numa corrida leve",
    title: "Corrida leve",
    text: "O knit cede onde precisa e as escamas seguram o meio do pé em curva.",
  },
  {
    src: "/images/uso-lifestyle.webp",
    alt: "Pessoa sentada usando o Grifo 01, em momento de descanso",
    title: "No dia a dia",
    text: "Conforto de calce para usar o dia inteiro — não só para treinar.",
  },
];

export function Gallery() {
  return (
    <section className="section" id="uso" aria-labelledby="uso-titulo">
      <div className="wrap">
        <Reveal>
          <p className="kicker">Na rua</p>
          <h2 id="uso-titulo" className={styles.sectionTitle} style={{ marginTop: "0.75rem" }}>
            Feito para usar. Não para guardar.
          </h2>
          <p className={styles.sectionLead}>
            O mesmo tênis, o mesmo padrão visual — na rua, na corrida leve e
            no descanso. Nenhum outro modelo entra.
          </p>
        </Reveal>
        <div className={styles.galleryGrid}>
          {SHOTS.map((shot) => (
            <Reveal key={shot.src}>
              <figure className={styles.shot}>
                <Image src={shot.src} alt={shot.alt} width={1920} height={1280} loading="lazy" />
                <figcaption>
                  <h3>{shot.title}</h3>
                  <p>{shot.text}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Price() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) setDone(true);
  };

  return (
    <section className={`section ${styles.price}`} id="preco" aria-labelledby="preco-titulo">
      <div className="wrap">
        <Reveal>
          <p className="kicker">Lançamento</p>
          <h2 id="preco-titulo" className={styles.sectionTitle} style={{ marginTop: "0.75rem" }}>
            Grifo 01
          </h2>
          <div className={styles.priceCard}>
            <p className={styles.priceValue}>R$ 899,90</p>
            <p className={styles.priceInstallments}>ou 10x de R$ 89,99 sem juros</p>
            <p className={styles.priceNote}>
              Preço de lançamento — posicionamento premium tech urbano. Não é
              o preço final de produção: o valor cobre os painéis-escama de
              TPU, a gaiola de calcanhar e a entressola robusta, sem cobrar
              por eletrônica que ele não tem.
            </p>
            {done ? (
              <p className={styles.notifyOk} role="status">
                Anotado! Você será avisado quando o Grifo 01 estiver disponível.
              </p>
            ) : (
              <form className={styles.notifyForm} onSubmit={onSubmit}>
                <label htmlFor="notify-email" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  Seu e-mail
                </label>
                <input
                  id="notify-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu e-mail para ser avisado"
                />
                <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                  Avisar-me
                </button>
              </form>
            )}
            <p className={styles.specsLine}>Grade 34 ao 44 · cerca de 320 g (tam. 40) · uso diário e caminhada</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <Logo light width={110} />
          <p>Um tigre que voa. Um tênis que ficou.</p>
        </div>
        <nav className={styles.footerLinks} aria-label="Links do rodapé">
          <a href="https://github.com/Lxcier/grifo" target="_blank" rel="noreferrer">
            Repositório do projeto no GitHub
          </a>
          <a href="https://cier.vercel.app" target="_blank" rel="noreferrer">
            Portfólio CIER
          </a>
          <a href="https://cier.vercel.app/portfolio" target="_blank" rel="noreferrer">
            Ver outros projetos da CIER
          </a>
        </nav>
      </div>
      <div className={styles.footerBottom}>
        <span>© 2026 Grifo — projeto do portfólio CIER.</span>
        <span>Preço de lançamento, sujeito a alteração até a produção.</span>
      </div>
    </footer>
  );
}
