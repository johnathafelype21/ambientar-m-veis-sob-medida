import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "5562994596143";
const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Ambientar Móveis Sob Medida e gostaria de solicitar um orçamento gratuito.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const INSTAGRAM_URL = "https://www.instagram.com/marcenaria_especializada/";
const EMAIL = "ambientararmariosecozinhas@gmail.com";

function ArrowUpRight() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg>;
}

function ArrowRight() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" /></svg>;
}

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.59 5.95L.07 24l6.32-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.33 11.89-11.88 0-3.18-1.24-6.17-3.47-8.43ZM12.1 21.76h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const spaces = [
  {
    number: "01",
    title: "Cozinhas",
    description: "Organização inteligente, circulação fluida e acabamentos que tornam a rotina mais agradável.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85",
    alt: "Referência visual de cozinha contemporânea com materiais naturais e luz suave",
    className: "space-card--large",
  },
  {
    number: "02",
    title: "Quartos",
    description: "Soluções pensadas para aproveitar cada espaço e criar uma atmosfera acolhedora.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
    alt: "Referência visual de quarto contemporâneo em tons neutros",
    className: "",
  },
  {
    number: "03",
    title: "Banheiros",
    description: "Mobiliário sob medida que une praticidade, proporção e elegância nos detalhes.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    alt: "Referência visual de banheiro com materiais naturais e marcenaria integrada",
    className: "",
  },
];

const steps = [
  { number: "01", title: "Conversa inicial", text: "Entendemos seu ambiente, suas necessidades e o estilo que você deseja." },
  { number: "02", title: "Projeto personalizado", text: "Pensamos em uma solução sob medida para aproveitar melhor cada espaço." },
  { number: "03", title: "Fabricação", text: "Os móveis são produzidos de acordo com o projeto definido." },
  { number: "04", title: "Entrega e montagem", text: "A etapa final leva o projeto para dentro da sua casa, com montagem especializada." },
];

const questions = [
  {
    question: "Quanto custa uma cozinha planejada?",
    answer: "As cozinhas planejadas têm opções a partir de R$ 9.990,00, com parcelamento em até 12x no cartão. O valor final depende das dimensões, dos materiais e das escolhas do projeto.",
  },
  {
    question: "Como posso solicitar um orçamento?",
    answer: "É simples: fale com a Ambientar pelo WhatsApp. O orçamento é gratuito. Se puder, envie fotos e medidas aproximadas do ambiente para ajudar na conversa inicial.",
  },
  {
    question: "Quais regiões vocês atendem?",
    answer: "O atendimento é realizado em Goiânia – GO e região.",
  },
  {
    question: "Os móveis são personalizados?",
    answer: "Sim. O projeto é 100% personalizado e a fabricação é feita sob medida para o ambiente e as necessidades de cada cliente.",
  },
  {
    question: "Vocês fazem a entrega e a montagem?",
    answer: "Sim. A entrega e a montagem especializada fazem parte dos serviços informados pela Ambientar.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.querySelector<HTMLElement>(".hero");
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      if (hero && !reducedMotion) {
        const bounds = hero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
        hero.style.setProperty("--hero-parallax", `${(progress - 0.5) * 44}px`);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add("is-visible");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
      );
      revealItems.forEach((item) => observer.observe(item));
      return () => {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      };
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${menuOpen ? "site-header--open" : ""}`}>
        <div className="header-inner">
          <a className="wordmark" href="#inicio" aria-label="Ambientar Móveis Sob Medida — início" onClick={closeMenu}>
            <span className="wordmark-name">ambientar<span>.</span></span>
            <span className="wordmark-caption">MÓVEIS SOB MEDIDA</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>

          <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Navegação principal">
            <a href="#ambientes" onClick={closeMenu}>Ambientes</a>
            <a href="#sobre" onClick={closeMenu}>A Ambientar</a>
            <a href="#processo" onClick={closeMenu}>Como fazemos</a>
            <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
            <a className="nav-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Solicitar orçamento <ArrowUpRight />
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <img
              className="hero-poster"
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
              alt=""
              fetchPriority="high"
            />
            <video className="hero-video" autoPlay muted loop playsInline preload="none" poster="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90">
              <source src="/videos/ambientar-hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
              <source src="/videos/ambientar-hero.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content page-shell">
            <p className="eyebrow eyebrow--light"><span /> Goiânia · Móveis planejados sob medida</p>
            <h1 id="hero-title">Sua casa.<br /><em>Do seu jeito.</em></h1>
            <p className="hero-copy">Ambientes pensados para a sua rotina, desenhados com personalidade e feitos para caber perfeitamente na sua vida.</p>
            <div className="hero-actions">
              <a className="button button--light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Peça seu orçamento grátis <ArrowUpRight />
              </a>
              <a className="text-link text-link--light" href="#ambientes">Explore os ambientes <ArrowRight /></a>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>Design que acolhe. Funcionalidade que permanece.</span>
            <a href="#sobre" aria-label="Rolar para conhecer a Ambientar"><span className="scroll-line" /> Role para descobrir</a>
          </div>
          <div className="hero-index" aria-hidden="true">AMBIENTAR <span>—</span> 01 / 04</div>
        </section>

        <section className="intro-section section-pad" id="sobre">
          <div className="page-shell intro-grid">
            <div className="intro-aside" data-reveal>
              <p className="eyebrow"><span /> A Ambientar</p>
              <span className="intro-index">01 <i /> 04</span>
            </div>
            <div className="intro-main" data-reveal>
              <h2>Mais do que preencher espaços, <em>criamos lugares para viver.</em></h2>
              <div className="intro-bottom">
                <p>Acreditamos que cada ambiente tem seu próprio ritmo. Por isso, a Ambientar desenvolve móveis planejados sob medida, unindo estética, funcionalidade e escolhas que fazem sentido para quem vive ali.</p>
                <a className="underlined-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Vamos conversar <ArrowUpRight /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="spaces-section section-pad" id="ambientes">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow"><span /> Ambientes planejados</p>
                <h2>Um espaço para cada<br /><em>forma de viver.</em></h2>
              </div>
              <p className="section-heading-copy">Cada projeto começa com você: suas medidas, suas escolhas e a maneira como gosta de aproveitar a casa.</p>
            </div>

            <div className="spaces-grid">
              {spaces.map((space) => (
                <article className={`space-card ${space.className}`} key={space.number} data-reveal>
                  <div className="space-image-wrap">
                    <img src={space.image} alt={space.alt} loading="lazy" />
                    <span className="space-number">{space.number}</span>
                    <a className="space-arrow" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`Solicitar orçamento para ${space.title.toLowerCase()}`}>
                      <ArrowUpRight />
                    </a>
                  </div>
                  <div className="space-caption">
                    <h3>{space.title}</h3>
                    <p>{space.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="image-note">Imagens ilustrativas de referência visual. Os projetos são desenvolvidos de forma personalizada para cada cliente.</p>
          </div>
        </section>

        <section className="offer-section">
          <div className="offer-image" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1500&q=85" alt="" loading="lazy" />
          </div>
          <div className="offer-overlay" />
          <div className="page-shell offer-content" data-reveal>
            <p className="eyebrow eyebrow--light"><span /> Uma oportunidade para transformar</p>
            <p className="offer-kicker">Cozinha planejada</p>
            <h2>Seu novo jeito<br />de viver a cozinha.</h2>
            <div className="offer-price">
              <span>A partir de</span>
              <strong>R$ 9.990<span>,00</span></strong>
              <small>Em até 12x no cartão</small>
            </div>
            <a className="button button--light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Quero fazer meu orçamento <ArrowUpRight /></a>
            <p className="offer-legal">Valor inicial informado pela empresa. Consulte condições e detalhes do projeto.</p>
          </div>
          <span className="offer-stamp" aria-hidden="true">FEITO<br />PARA<br />VOCÊ</span>
        </section>

        <section className="details-section section-pad">
          <div className="page-shell details-grid">
            <div className="details-visual" data-reveal>
              <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85" alt="Detalhe de ambiente residencial com materiais naturais e marcenaria integrada" loading="lazy" />
              <div className="visual-note"><span>01 / 01</span><p>O cuidado aparece<br />em cada detalhe.</p></div>
            </div>
            <div className="details-copy" data-reveal>
              <p className="eyebrow"><span /> Personalização de verdade</p>
              <h2>O melhor projeto é aquele que <em>faz sentido para você.</em></h2>
              <p>Do primeiro contato à montagem, cada etapa considera o espaço disponível, suas prioridades e o estilo que você quer levar para casa.</p>
              <ul className="benefit-list">
                <li><span className="benefit-check">✓</span><span><strong>Projeto 100% personalizado</strong><small>Uma solução pensada para o seu ambiente.</small></span></li>
                <li><span className="benefit-check">✓</span><span><strong>Fabricação sob medida</strong><small>Dimensões e escolhas alinhadas ao projeto.</small></span></li>
                <li><span className="benefit-check">✓</span><span><strong>Entrega e montagem especializada</strong><small>Mais praticidade para concluir seu ambiente.</small></span></li>
              </ul>
              <a className="underlined-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Converse com a Ambientar <ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="processo">
          <div className="page-shell">
            <div className="process-heading" data-reveal>
              <p className="eyebrow"><span /> Do primeiro contato à sua casa</p>
              <h2>Um caminho claro.<br /><em>Um projeto com a sua identidade.</em></h2>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => (
                <article className="process-step" key={step.number} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
                  <span className="process-number">{step.number}</span>
                  <span className="process-line" />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="duvidas">
          <div className="page-shell faq-grid">
            <div className="faq-intro" data-reveal>
              <p className="eyebrow"><span /> Dúvidas frequentes</p>
              <h2>Vamos deixar<br /><em>tudo claro?</em></h2>
              <p>Se sua dúvida não estiver aqui, fale diretamente com a nossa equipe.</p>
              <a className="underlined-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Pergunte pelo WhatsApp <ArrowUpRight /></a>
            </div>
            <div className="faq-list" data-reveal>
              {questions.map((item, index) => (
                <details className="faq-item" key={item.question} open={index === 0}>
                  <summary><span>{item.question}</span><i aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="contact-background" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85" alt="" loading="lazy" />
          </div>
          <div className="contact-shade" />
          <div className="page-shell contact-content" data-reveal>
            <p className="eyebrow eyebrow--light"><span /> Seu próximo ambiente começa aqui</p>
            <h2>Vamos criar algo<br /><em>com a sua cara?</em></h2>
            <p>Conte para a gente o que você imaginou. O primeiro passo é uma conversa.</p>
            <a className="button button--light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Solicitar orçamento grátis <ArrowUpRight /></a>
            <span className="contact-location">Goiânia – GO <i /> Atendemos Goiânia e região</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand">
            <a className="wordmark wordmark--footer" href="#inicio" aria-label="Ambientar — voltar ao início">
              <span className="wordmark-name">ambientar<span>.</span></span>
              <span className="wordmark-caption">MÓVEIS SOB MEDIDA</span>
            </a>
            <p>Ambientes planejados com intenção, personalidade e cuidado em cada detalhe.</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">Navegue</span>
            <a href="#ambientes">Ambientes</a>
            <a href="#sobre">A Ambientar</a>
            <a href="#processo">Como fazemos</a>
            <a href="#duvidas">Dúvidas frequentes</a>
          </div>
          <div className="footer-column">
            <span className="footer-label">Fale com a gente</span>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">(62) 99459-6143</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
            <span>Goiânia – GO e região</span>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <span>© {new Date().getFullYear()} Ambientar Móveis Sob Medida. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>

      <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Solicitar orçamento pelo WhatsApp">
        <WhatsAppMark />
        <span>Fale conosco</span>
      </a>
    </>
  );
}

export default App;
