import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  ChevronDown,
  DraftingCompass,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  Ruler,
  Sofa,
  Sparkles,
  Truck,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "5562994596143";
const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Ambientar Móveis sob Medida e gostaria de solicitar um orçamento gratuito. Quero conversar sobre meu projeto.";
const WHATSAPP_URL = \`https://wa.me/\${WHATSAPP_NUMBER}?text=\${encodeURIComponent(WHATSAPP_MESSAGE)}\`;
const INSTAGRAM_URL = "https://www.instagram.com/marcenaria_especializada/";
const EMAIL = "ambientararmariosecozinhas@gmail.com";
const PHONE = "(62) 99459-6143";

const photos = {
  hero: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90",
  kitchen: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=88",
  bedroom: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=88",
  bathroom: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=88",
  living: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=88",
  detail: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=88",
  kitchenDetail: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90",
};

const services = [
  {
    number: "01",
    title: "Cozinhas planejadas",
    description: "Ergonomia, armazenamento inteligente e integração cuidadosa dos eletrodomésticos. Cada centímetro pensado para a sua rotina.",
    action: "Planejar minha cozinha",
    Icon: Ruler,
    image: photos.kitchen,
    alt: "Cozinha contemporânea com marcenaria em madeira — imagem ilustrativa",
    featured: true,
  },
  {
    number: "02",
    title: "Quartos & closets",
    description: "Organização inteligente, iluminação integrada e marcenaria desenhada para transformar descanso em conforto.",
    action: "Planejar meu quarto",
    Icon: BedDouble,
    image: photos.bedroom,
    alt: "Dormitório contemporâneo em tons naturais — imagem ilustrativa",
  },
  {
    number: "03",
    title: "Banheiros & lavabos",
    description: "Mobiliário sob medida, acabamentos refinados e soluções que aproveitam o espaço com leveza.",
    action: "Planejar meu banheiro",
    Icon: Bath,
    image: photos.bathroom,
    alt: "Banheiro contemporâneo com bancada e marcenaria integrada — imagem ilustrativa",
  },
  {
    number: "04",
    title: "Salas & ambientes",
    description: "Painéis, estantes e ambientes integrados com unidade visual, personalidade e funcionalidade.",
    action: "Planejar meus ambientes",
    Icon: Sofa,
    image: photos.living,
    alt: "Sala de estar contemporânea com materiais naturais — imagem ilustrativa",
  },
];

const steps = [
  { number: "01", title: "Conversa inicial", text: "Conte o que você imagina. Envie fotos, planta ou medidas aproximadas para começarmos a entender seu espaço.", Icon: MessageCircle },
  { number: "02", title: "Projeto personalizado", text: "Desenhamos uma solução de acordo com as dimensões, necessidades, materiais e estilo que você deseja.", Icon: DraftingCompass },
  { number: "03", title: "Fabricação sob medida", text: "Com o projeto aprovado, os móveis são fabricados respeitando cada detalhe e medida definida.", Icon: Ruler },
  { number: "04", title: "Entrega & montagem", text: "A etapa final leva o projeto até sua casa, com entrega e montagem especializada.", Icon: Truck },
];

const faqs = [
  {
    question: "Quanto custa uma cozinha planejada?",
    answer: "Os projetos de cozinha planejada começam a partir de R$ 9.990,00, com possibilidade de parcelamento em até 12x no cartão. O valor final depende das medidas, dos materiais e dos acabamentos escolhidos. Consulte as condições para o seu ambiente.",
  },
  {
    question: "Como posso solicitar um orçamento?",
    answer: "O orçamento inicial é gratuito. Clique em um dos botões de WhatsApp e envie fotos do espaço, planta baixa ou medidas aproximadas. A equipe conversa com você para entender o projeto e orientar os próximos passos.",
  },
  {
    question: "Quais regiões vocês atendem?",
    answer: "A Ambientar atende Goiânia – GO e região. Entre em contato para confirmar o atendimento à sua localização.",
  },
  {
    question: "Os projetos são realmente personalizados?",
    answer: "Sim. Cada projeto é desenvolvido sob medida, considerando as dimensões do ambiente, suas necessidades, sua rotina e o estilo que deseja para a casa.",
  },
  {
    question: "A Ambientar faz entrega e montagem?",
    answer: "Sim. A empresa oferece entrega e montagem especializada. As condições e os detalhes são confirmados na proposta de cada projeto.",
  },
];

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.59 5.95L.07 24l6.32-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.33 11.89-11.88 0-3.18-1.24-6.17-3.47-8.43ZM12.1 21.76h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" fill="currentColor" />
    </svg>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={\`brand \${footer ? "brand--footer" : ""}\`} href="#inicio" aria-label="Ambientar — início">
      <span className="brand-symbol">a<span>.</span></span>
      <span className="brand-copy"><strong>ambientar</strong><small>MÓVEIS SOB MEDIDA</small></span>
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={\`eyebrow \${light ? "eyebrow--light" : ""}\`}><span />{children}</p>;
}

function handleTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  event.currentTarget.style.setProperty("--tilt-x", \`\${x * 5}deg\`);
  event.currentTarget.style.setProperty("--tilt-y", \`\${y * -5}deg\`);
  event.currentTarget.style.setProperty("--glow-x", \`\${(x + 0.5) * 100}%\`);
  event.currentTarget.style.setProperty("--glow-y", \`\${(y + 0.5) * 100}%\`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setIntroVisible(false), 1450);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
      revealItems.forEach((item) => observer.observe(item));
      return () => {
        window.clearTimeout(introTimer);
        observer.disconnect();
      };
    }
    return () => window.clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("menu-is-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const moveHeroLight = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", \`\${event.clientX - rect.left}px\`);
    event.currentTarget.style.setProperty("--pointer-y", \`\${event.clientY - rect.top}px\`);
  };

  return (
    <>
      <div className={\`intro-loader \${introVisible ? "" : "intro-loader--out"}\`} aria-hidden="true">
        <div className="intro-loader-inner">
          <span className="intro-monogram">a<span>.</span></span>
          <span className="intro-name">AMBIENTAR</span>
          <span className="intro-rule"><i /></span>
          <small>MÓVEIS SOB MEDIDA</small>
        </div>
      </div>

      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className={\`site-header \${scrolled ? "site-header--scrolled" : ""} \${menuOpen ? "site-header--open" : ""}\`}>
        <div className="header-inner">
          <Brand />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="main-navigation" className={\`main-nav \${menuOpen ? "main-nav--open" : ""}\`} aria-label="Navegação principal">
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#ambientes" onClick={closeMenu}>Ambientes</a>
            <a href="#conceito" onClick={closeMenu}>Conceito</a>
            <a href="#processo" onClick={closeMenu}>Processo</a>
            <a href="#faq" onClick={closeMenu}>Dúvidas</a>
            <a className="button button--header" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
              <WhatsAppIcon size={16} /> Solicitar orçamento <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" onPointerMove={moveHeroLight} aria-labelledby="hero-title">
          <div className="hero-image" aria-hidden="true">
            <img src={photos.hero} alt="" fetchPriority="high" />
          </div>
          <div className="hero-image-overlay" />
          <div className="hero-light-orb" />
          <div className="hero-grain" />
          <div className="hero-inner page-shell">
            <div className="hero-copy" data-reveal>
              <Eyebrow light>Marcenaria autoral · Goiânia e região</Eyebrow>
              <p className="hero-overline">A casa ganha forma quando cada detalhe faz sentido.</p>
              <h1 id="hero-title">O seu espaço.<br /><em>Do seu jeito.</em></h1>
              <p className="hero-description">
                Móveis planejados sob medida que unem estética, funcionalidade e cuidado em cada escolha. Ambientes criados para acompanhar a sua maneira de viver.
              </p>
              <div className="hero-actions">
                <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> Solicitar orçamento gratuito <ArrowUpRight size={17} />
                </a>
                <a className="hero-text-link" href="#ambientes">Explorar ambientes <ArrowDown size={15} /></a>
              </div>
              <div className="hero-location"><MapPin size={14} /> Goiânia – GO e região</div>
            </div>

            <div className="hero-side" data-reveal>
              <div className="hero-side-top"><span>01 / 04</span><i /></div>
              <div className="hero-side-caption">
                <span className="hero-caption-mark">A.</span>
                <div><strong>Design com intenção.</strong><small>Marcenaria feita para pertencer.</small></div>
              </div>
              <span className="hero-vertical">AMBIENTAR · MÓVEIS SOB MEDIDA</span>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>Projetos personalizados. Fabricação sob medida. Montagem especializada.</span>
            <a href="#conceito">Conheça a Ambientar <ArrowDown size={14} /></a>
          </div>
          <div className="hero-price-stamp" data-reveal>
            <span>COZINHA PLANEJADA</span><strong>A partir de <b>R$ 9.990</b></strong><small>Em até 12x no cartão</small>
          </div>
        </section>

        <div className="marquee-band" aria-label="Ambientar, móveis sob medida, design e funcionalidade">
          <div className="marquee-track">
            {Array.from({ length: 4 }).map((_, index) => (
              <span className="marquee-group" key={index}>
                <span>AMBIENTES COM IDENTIDADE</span><i /> <span>MARCENARIA SOB MEDIDA</span><i /> <span>DESIGN QUE ACOLHE</span><i /> <span>FEITO PARA VOCÊ</span><i />
              </span>
            ))}
          </div>
        </div>

        <section className="concept-section section-pad" id="conceito">
          <div className="page-shell concept-grid">
            <div className="concept-visual" data-reveal onPointerMove={handleTilt} onPointerLeave={resetTilt}>
              <div className="concept-photo"><img src={photos.detail} alt="Detalhe de acabamento em ambiente planejado — imagem ilustrativa" loading="lazy" /></div>
              <div className="concept-inset"><img src={photos.kitchen} alt="Cozinha com materiais naturais — imagem ilustrativa" loading="lazy" /></div>
              <div className="concept-index"><span>01</span><i /><small>ESSÊNCIA AMBIENTAR</small></div>
              <div className="concept-sticker"><span>feito</span><strong>sob<br />medida</strong></div>
            </div>
            <div className="concept-copy" data-reveal>
              <Eyebrow>Mais do que móveis. Um jeito de viver.</Eyebrow>
              <h2>Quando o design encontra <em>a sua rotina.</em></h2>
              <p>A Ambientar Móveis sob Medida cria ambientes com design exclusivo, qualidade premium e estilo único. Cada projeto nasce da combinação entre o que você precisa, o que valoriza e a forma como deseja viver.</p>
              <p>Da cozinha ao quarto, do banheiro aos ambientes integrados, cada detalhe é pensado para aproveitar melhor o espaço e criar uma composição que faça sentido para você.</p>
              <div className="concept-signature"><span className="signature-line" /><div><strong>Ambientar</strong><small>Goiânia · Goiás</small></div></div>
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Vamos desenhar seu projeto <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="ambientes">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <div><Eyebrow>Ambientes planejados</Eyebrow><h2>Um espaço para cada <em>possibilidade.</em></h2></div>
              <p>Projetos 100% personalizados para transformar ambientes em espaços funcionais, elegantes e cheios de personalidade.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.Icon;
                return (
                  <article className={\`service-card \${service.featured ? "service-card--featured" : ""}\`} key={service.number} data-reveal onPointerMove={handleTilt} onPointerLeave={resetTilt}>
                    <a className="service-image" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={service.action}>
                      <img src={service.image} alt={service.alt} loading="lazy" />
                      <span className="service-image-number">{service.number}</span>
                      <span className="service-image-arrow"><ArrowUpRight size={19} /></span>
                    </a>
                    <div className="service-content">
                      <div className="service-title-row"><h3>{service.title}</h3><Icon size={21} strokeWidth={1.4} /></div>
                      <p>{service.description}</p>
                      <a className="service-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">{service.action} <ArrowRight size={15} /></a>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="image-disclaimer">As fotografias desta página são imagens ilustrativas de referência estética. O portfólio de projetos executados poderá ser atualizado com imagens reais fornecidas pela empresa.</p>
          </div>
        </section>

        <section className="materials-section">
          <div className="materials-image"><img src={photos.living} alt="Ambiente contemporâneo com materiais naturais — imagem ilustrativa" loading="lazy" /></div>
          <div className="materials-content">
            <Eyebrow light>Detalhes que fazem diferença</Eyebrow>
            <h2>Texturas, volumes<br />e <em>harmonia.</em></h2>
            <p>O equilíbrio entre materiais, proporções e acabamentos transforma o ambiente em uma extensão da sua personalidade.</p>
            <a className="button button--outline-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Falar sobre acabamentos <ArrowUpRight size={16} /></a>
          </div>
          <div className="materials-number">02 <i /> 04</div>
        </section>

        <section className="offer-section" id="cozinha">
          <div className="offer-image"><img src={photos.kitchenDetail} alt="Cozinha contemporânea com marcenaria planejada — imagem ilustrativa" loading="lazy" /></div>
          <div className="offer-overlay" />
          <div className="page-shell offer-inner">
            <div className="offer-copy" data-reveal>
              <Eyebrow light>Condição especial · Cozinha planejada</Eyebrow>
              <p className="offer-kicker">O coração da casa merece atenção.</p>
              <h2>Uma cozinha que combina <em>com você.</em></h2>
              <p className="offer-description">Planejamento inteligente, composição personalizada e cada detalhe pensado para transformar o espaço onde a vida acontece.</p>
              <div className="offer-price-card">
                <span>Projetos a partir de</span>
                <strong>R$ 9.990<small>,00</small></strong>
                <b>Em até 12x no cartão</b>
                <i />
                <small>Valor inicial informado pela empresa. Consulte condições e detalhes do seu projeto.</small>
              </div>
              <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon /> Quero planejar minha cozinha <ArrowUpRight size={16} /></a>
            </div>
            <div className="offer-side-note"><span>03</span><i /><small>PROJETO · FABRICAÇÃO · MONTAGEM</small></div>
          </div>
        </section>

        <section className="process-section section-pad" id="processo">
          <div className="page-shell">
            <div className="section-heading process-heading" data-reveal>
              <div><Eyebrow>Do início ao ambiente pronto</Eyebrow><h2>Um processo pensado <em>em cada etapa.</em></h2></div>
              <p>Transparência e cuidado do primeiro contato à montagem final. Você acompanha as decisões e participa da criação do seu espaço.</p>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => {
                const Icon = step.Icon;
                return (
                  <article className="process-step" key={step.number} data-reveal>
                    <div className="process-top"><span>{step.number}</span><Icon size={23} strokeWidth={1.4} /></div>
                    <div className="process-line"><i style={{ transitionDelay: \`\${index * 130}ms\` }} /></div>
                    <h3>{step.title}</h3><p>{step.text}</p>
                  </article>
                );
              })}
            </div>
            <div className="process-note"><Check size={16} /><span>O orçamento inicial é gratuito e sem compromisso.</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Começar uma conversa <ArrowUpRight size={15} /></a></div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-shell faq-grid">
            <div className="faq-intro" data-reveal>
              <Eyebrow>Perguntas frequentes</Eyebrow>
              <h2>Vamos deixar tudo <em>mais claro?</em></h2>
              <p>As principais informações para você começar a planejar seu ambiente com tranquilidade.</p>
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Converse com a Ambientar <ArrowUpRight size={16} /></a>
            </div>
            <div className="faq-list" data-reveal>
              {faqs.map((item, index) => (
                <div className={\`faq-item \${openFaq === index ? "faq-item--open" : ""}\`} key={item.question}>
                  <h3><button type="button" aria-expanded={openFaq === index} aria-controls={\`faq-answer-\${index}\`} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    <span>{item.question}</span><span className="faq-toggle"><Plus size={18} /></span>
                  </button></h3>
                  <div className="faq-answer" id={\`faq-answer-\${index}\`} aria-hidden={openFaq !== index}><div><p>{item.answer}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-background"><img src={photos.bathroom} alt="" loading="lazy" /></div>
          <div className="contact-overlay" />
          <div className="page-shell contact-inner">
            <div className="contact-copy" data-reveal>
              <Eyebrow light>Seu próximo ambiente começa aqui</Eyebrow>
              <h2>Vamos transformar<br /><em>o seu espaço?</em></h2>
              <p>Conte o que você imagina. A equipe da Ambientar está pronta para conversar sobre seu projeto e preparar um orçamento gratuito.</p>
              <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon /> Solicitar orçamento gratuito <ArrowUpRight size={16} /></a>
            </div>
            <div className="contact-card" data-reveal>
              <span className="contact-card-kicker">FALE DIRETAMENTE COM A GENTE</span>
              <a className="contact-row" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><span><WhatsAppIcon size={19} /></span><div><small>WhatsApp & telefone</small><strong>{PHONE}</strong></div><ArrowUpRight size={16} /></a>
              <a className="contact-row" href={\`mailto:\${EMAIL}\`}><span><Mail size={18} /></span><div><small>E-mail</small><strong>{EMAIL}</strong></div><ArrowUpRight size={16} /></a>
              <a className="contact-row" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><span><Instagram size={18} /></span><div><small>Instagram</small><strong>@marcenaria_especializada</strong></div><ArrowUpRight size={16} /></a>
              <div className="contact-location"><MapPin size={15} /> Goiânia – GO e região</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand-block"><Brand footer /><p>Móveis planejados sob medida, criados para valorizar seus espaços e acompanhar a sua maneira de viver.</p></div>
          <div className="footer-column"><span>Explore</span><a href="#inicio">Início</a><a href="#ambientes">Ambientes</a><a href="#conceito">Conceito</a><a href="#processo">Processo</a><a href="#faq">Dúvidas frequentes</a></div>
          <div className="footer-column"><span>Contato</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{PHONE}</a><a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@marcenaria_especializada <ArrowUpRight size={13} /></a><small>Goiânia – GO e região</small></div>
        </div>
        <div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} Ambientar Móveis sob Medida. Todos os direitos reservados.</span><a href="#inicio">Voltar ao início ↑</a></div>
      </footer>

      <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Solicitar orçamento gratuito pelo WhatsApp"><WhatsAppIcon size={23} /><span>Orçamento gratuito</span></a>
      <div className="mobile-action-bar"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon size={19} /> Solicitar orçamento gratuito <ArrowUpRight size={17} /></a></div>
    </>
  );
}

export default App;
