import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  ClipboardList,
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
  "Olá! Vim pelo site da Ambientar Móveis Sob Medida e gostaria de solicitar um orçamento gratuito. Quero conversar sobre meu projeto.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const INSTAGRAM_URL = "https://www.instagram.com/marcenaria_especializada/";
const EMAIL = "ambientararmariosecozinhas@gmail.com";
const PHONE_LABEL = "(62) 99459-6143";

const services = [
  {
    number: "01",
    title: "Cozinhas planejadas",
    description:
      "Ergonomia, ferragens de alta durabilidade e integração cuidadosa dos eletrodomésticos. Cada centímetro pensado para a sua rotina.",
    action: "Planejar minha cozinha",
    Icon: Ruler,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=88",
    alt: "Cozinha contemporânea com marcenaria em madeira e bancada em pedra — imagem de referência",
    className: "service-card--featured",
  },
  {
    number: "02",
    title: "Dormitórios & closets",
    description:
      "Organização inteligente, iluminação integrada e marcenaria desenhada para trazer conforto ao seu dia a dia.",
    action: "Planejar meu quarto",
    Icon: BedDouble,
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=88",
    alt: "Dormitório contemporâneo em tons naturais — imagem de referência",
    className: "",
  },
  {
    number: "03",
    title: "Banheiros & lavabos",
    description:
      "Mobiliário com soluções adequadas ao ambiente, acabamentos refinados e nichos desenhados sob medida.",
    action: "Planejar meu banheiro",
    Icon: Bath,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=88",
    alt: "Banheiro contemporâneo com bancada e marcenaria integrada — imagem de referência",
    className: "",
  },
  {
    number: "04",
    title: "Salas & ambientes integrados",
    description:
      "Painéis, estantes e soluções completas para conectar living, jantar e varanda gourmet com unidade visual.",
    action: "Planejar ambientes completos",
    Icon: Sofa,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=88",
    alt: "Sala de estar contemporânea com materiais naturais — imagem de referência",
    className: "",
  },
];

const steps = [
  {
    number: "01",
    title: "Primeiro contato",
    text: "Conte o que você imagina e envie sua planta, fotos ou medidas. O orçamento inicial é gratuito.",
    Icon: MessageCircle,
  },
  {
    number: "02",
    title: "Projeto personalizado",
    text: "Definimos a solução para o seu espaço, com escolha de materiais, acabamentos e cores.",
    Icon: DraftingCompass,
  },
  {
    number: "03",
    title: "Fabricação sob medida",
    text: "Os móveis são produzidos de acordo com o projeto aprovado e as dimensões do ambiente.",
    Icon: ClipboardList,
  },
  {
    number: "04",
    title: "Entrega e montagem",
    text: "A equipe especializada realiza a montagem para levar o projeto até a sua casa.",
    Icon: Truck,
  },
];

const faqs = [
  {
    question: "Quanto custa uma cozinha planejada?",
    answer:
      "Nossos projetos de cozinhas planejadas sob medida começam a partir de R$ 9.990,00, com possibilidade de parcelamento em até 12x no cartão de crédito. O valor final varia conforme as medidas, os materiais e os acabamentos escolhidos. Consulte as condições para o seu ambiente.",
  },
  {
    question: "Como posso solicitar um orçamento?",
    answer:
      "É simples e gratuito: clique em um dos botões de WhatsApp e envie a planta baixa, fotos do espaço ou medidas aproximadas. Nossa equipe inicia a conversa para entender suas necessidades e preparar uma proposta personalizada.",
  },
  {
    question: "Quais regiões vocês atendem?",
    answer:
      "Atendemos Goiânia – GO e região metropolitana. Entre em contato para confirmar o atendimento à sua localização.",
  },
  {
    question: "Os projetos são realmente personalizados?",
    answer:
      "Sim. Cada projeto é desenvolvido de acordo com as dimensões do ambiente, suas necessidades de organização, sua rotina e o estilo que deseja para a casa.",
  },
  {
    question: "Vocês possuem showroom ou fábrica aberta a visitas?",
    answer:
      "A disponibilidade de visitas técnicas e atendimento no local de fabricação deve ser confirmada diretamente com a equipe. Fale conosco pelo WhatsApp para verificar as possibilidades.",
  },
  {
    question: "O valor anunciado inclui frete e montagem?",
    answer:
      "As condições de frete e montagem devem ser confirmadas conforme o projeto e a região de atendimento. Envie as informações do seu ambiente para receber os detalhes na proposta.",
  },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand ${footer ? "brand--footer" : ""}`}
      href="#inicio"
      aria-label="Ambientar Móveis sob Medida — início"
    >
      <span className="brand-word">ambientar<span>.</span></span>
      <span className="brand-caption">MÓVEIS SOB MEDIDA</span>
    </a>
  );
}

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.59 5.95L.07 24l6.32-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.33 11.89-11.88 0-3.18-1.24-6.17-3.47-8.43ZM12.1 21.76h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        { threshold: 0.1, rootMargin: "0px 0px -36px 0px" },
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

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${menuOpen ? "site-header--open" : ""}`}
      >
        <div className="header-inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav
            id="main-navigation"
            className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}
            aria-label="Navegação principal"
          >
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#servicos" onClick={closeMenu}>Serviços</a>
            <a href="#cozinha" onClick={closeMenu}>Cozinha R$ 9.990</a>
            <a href="#sobre" onClick={closeMenu}>Sobre</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a href="#contato" onClick={closeMenu}>Contato</a>
            <a
              className="button button--olive nav-cta"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <WhatsAppIcon size={17} />
              Orçamento gratuito
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-inner page-shell">
            <div className="hero-copy" data-reveal>
              <Eyebrow>Marcenaria sob medida · Goiânia e região</Eyebrow>
              <h1 id="hero-title">
                Móveis planejados sob medida que transformam <em>a sua casa em Goiânia.</em>
              </h1>
              <p className="hero-description">
                Design sofisticado, aproveitamento inteligente de espaço e
                montagem especializada. Cada detalhe pensado para acompanhar
                o seu jeito de viver.
              </p>
              <div className="hero-price-note">
                <span className="price-note-line" />
                <span>
                  Cozinhas planejadas a partir de <strong>R$ 9.990,00</strong>
                  <small>Em até 12x no cartão · Orçamento gratuito</small>
                </span>
              </div>
              <div className="hero-actions">
                <a
                  className="button button--olive"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  Solicitar orçamento gratuito
                  <ArrowUpRight size={17} />
                </a>
                <a className="button button--text" href="#servicos">
                  Ver ambientes
                  <ArrowDown size={16} />
                </a>
              </div>
              <div className="hero-local">
                <MapPin size={15} />
                Goiânia – GO e região metropolitana
              </div>
            </div>

            <div className="hero-visual" data-reveal>
              <div className="hero-image-main">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=90"
                  alt="Cozinha contemporânea com marcenaria em madeira e tons naturais — imagem ilustrativa"
                  fetchPriority="high"
                />
              </div>
              <div className="hero-image-detail">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=88"
                  alt="Detalhe de acabamento de marcenaria em ambiente residencial — imagem ilustrativa"
                />
              </div>
              <div className="hero-visual-caption">
                <span className="caption-mark">A.</span>
                <span>
                  <strong>Seu espaço, sua identidade.</strong>
                  <small>Projetos desenhados para você.</small>
                </span>
              </div>
              <span className="hero-vertical-label">DESIGN · MARCENARIA · PERSONALIDADE</span>
            </div>
          </div>
          <div className="hero-bottom page-shell">
            <span>Da ideia ao ambiente pronto, com cuidado em cada etapa.</span>
            <a href="#sobre" aria-label="Conheça a Ambientar">
              Descubra a Ambientar <ArrowDown size={14} />
            </a>
          </div>
        </section>

        <section className="proof-strip" aria-label="Diferenciais da Ambientar">
          <div className="page-shell proof-grid">
            <div><Sparkles size={19} /><span>Projeto 100% personalizado</span></div>
            <div><Ruler size={19} /><span>Aproveitamento inteligente</span></div>
            <div><Truck size={19} /><span>Entrega e montagem especializada</span></div>
            <div><MessageCircle size={19} /><span>Orçamento gratuito via WhatsApp</span></div>
          </div>
        </section>

        <section className="about-section section-pad" id="sobre">
          <div className="page-shell about-grid">
            <div className="about-visual" data-reveal>
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1300&q=88"
                alt="Ambiente residencial com materiais naturais e marcenaria planejada — imagem ilustrativa"
                loading="lazy"
              />
              <div className="about-image-label">
                <span>AMBIENTAR</span>
                <small>MÓVEIS SOB MEDIDA</small>
              </div>
            </div>
            <div className="about-copy" data-reveal>
              <Eyebrow>Sobre a Ambientar</Eyebrow>
              <h2>O seu espaço merece <em>um projeto pensado em cada detalhe.</em></h2>
              <p>
                A Ambientar Móveis sob Medida alia marcenaria especializada e
                design exclusivo em Goiânia e região. Criamos cada ambiente
                com acabamento refinado, cuidando para que o seu projeto saia
                do papel de acordo com o que foi planejado.
              </p>
              <p>
                Da consultoria inicial à fabricação e montagem especializada,
                cada escolha considera suas necessidades, as características
                do espaço e a harmonia do conjunto.
              </p>
              <div className="about-signature">
                <span className="signature-line" />
                <span>
                  <strong>Ambientar</strong>
                  <small>Design que encontra a sua maneira de viver.</small>
                </span>
              </div>
              <a className="text-underline-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Converse sobre seu projeto <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="servicos">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <div>
                <Eyebrow>Ambientes planejados</Eyebrow>
                <h2>Um projeto para cada <em>forma de viver.</em></h2>
              </div>
              <p>
                Soluções sob medida para diferentes ambientes, com desenho
                personalizado e atenção ao uso de cada espaço.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.Icon;
                return (
                  <article
                    className={`service-card ${service.className}`}
                    key={service.number}
                    data-reveal
                  >
                    <a
                      className="service-image"
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={service.action}
                    >
                      <img src={service.image} alt={service.alt} loading="lazy" />
                      <span className="service-number">{service.number}</span>
                      <span className="service-image-arrow"><ArrowUpRight size={20} /></span>
                    </a>
                    <div className="service-content">
                      <div className="service-title-row">
                        <h3>{service.title}</h3>
                        <Icon size={21} strokeWidth={1.45} />
                      </div>
                      <p>{service.description}</p>
                      <a className="service-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                        {service.action} <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="image-disclaimer">
              As fotografias desta página são imagens ilustrativas de referência estética.
              O portfólio de projetos executados será atualizado após o envio de imagens reais pela empresa.
            </p>
          </div>
        </section>

        <section className="offer-section" id="cozinha">
          <div className="offer-photo">
            <img
              src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2000&q=90"
              alt="Cozinha contemporânea com marcenaria sob medida — imagem ilustrativa"
              loading="lazy"
            />
          </div>
          <div className="offer-shade" />
          <div className="page-shell offer-inner">
            <div className="offer-copy" data-reveal>
              <Eyebrow light>Condição especial · Cozinha planejada</Eyebrow>
              <p className="offer-kicker">Um novo capítulo começa na cozinha.</p>
              <h2>Feita para a sua rotina. <em>Desenhada para você.</em></h2>
              <p className="offer-description">
                Planejamento inteligente, composição personalizada e cada
                detalhe pensado para transformar o coração da sua casa.
              </p>
              <div className="offer-price-card">
                <span className="offer-price-label">Projetos a partir de</span>
                <strong>R$ 9.990<span>,00</span></strong>
                <span className="offer-installments">Em até 12x no cartão</span>
                <span className="offer-price-rule" />
                <small>Valor inicial informado pela empresa. Consulte condições e detalhes do seu projeto.</small>
              </div>
              <a className="button button--cream" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                Quero planejar minha cozinha
                <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="offer-side-note" aria-hidden="true">
              <span>01</span>
              <i />
              <span>AMBIENTES COM IDENTIDADE</span>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="processo">
          <div className="page-shell">
            <div className="process-heading" data-reveal>
              <div>
                <Eyebrow>O método Ambientar</Eyebrow>
                <h2>Do primeiro contato <em>ao seu ambiente pronto.</em></h2>
              </div>
              <p>
                Um processo claro para que você acompanhe as decisões e saiba
                o que acontece em cada etapa do projeto.
              </p>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => {
                const Icon = step.Icon;
                return (
                  <article className="process-step" key={step.number} data-reveal>
                    <div className="process-topline">
                      <span>{step.number}</span>
                      <Icon size={22} strokeWidth={1.45} />
                    </div>
                    <div className="process-rule"><i style={{ transitionDelay: `${index * 120}ms` }} /></div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                );
              })}
            </div>
            <div className="process-footnote">
              <Check size={16} />
              <span>O orçamento inicial é gratuito e sem compromisso.</span>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Começar uma conversa <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contato">
          <div className="page-shell contact-grid">
            <div className="contact-copy" data-reveal>
              <Eyebrow>Atendimento em Goiânia e região</Eyebrow>
              <h2>Vamos conversar sobre <em>o espaço que você imagina?</em></h2>
              <p>
                Envie sua planta, fotos ou medidas aproximadas. Nossa equipe
                conversa com você para entender o projeto e preparar um
                orçamento gratuito.
              </p>
              <a className="button button--olive" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                Falar com a Ambientar
                <ArrowUpRight size={17} />
              </a>
              <div className="contact-region"><MapPin size={17} /> Goiânia – GO e região metropolitana</div>
            </div>
            <div className="contact-card" data-reveal>
              <span className="contact-card-kicker">CONTATO DIRETO</span>
              <div className="contact-detail">
                <span className="contact-icon"><WhatsAppIcon size={20} /></span>
                <span><small>WhatsApp e telefone</small><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{PHONE_LABEL}</a></span>
                <ArrowUpRight size={17} />
              </div>
              <div className="contact-detail">
                <span className="contact-icon"><Mail size={19} /></span>
                <span><small>E-mail</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
                <ArrowUpRight size={17} />
              </div>
              <div className="contact-detail">
                <span className="contact-icon"><Instagram size={19} /></span>
                <span><small>Instagram</small><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@marcenaria_especializada</a></span>
                <ArrowUpRight size={17} />
              </div>
              <div className="contact-card-note">
                <span className="contact-note-dot" />
                Orçamento inicial gratuito pelo WhatsApp
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-shell faq-grid">
            <div className="faq-intro" data-reveal>
              <Eyebrow>Perguntas frequentes</Eyebrow>
              <h2>Informação clara. <em>Escolhas tranquilas.</em></h2>
              <p>
                Reunimos algumas respostas para ajudar você a dar o primeiro
                passo no seu projeto.
              </p>
              <a className="text-underline-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Ainda tem dúvidas? Fale conosco <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="faq-list" data-reveal>
              {faqs.map((item, index) => (
                <div className={`faq-item ${openFaq === index ? "faq-item--open" : ""}`} key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={openFaq === index}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-toggle" aria-hidden="true">
                        <Plus size={19} />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-answer"
                    id={`faq-answer-${index}`}
                    aria-hidden={openFaq !== index}
                  >
                    <div className="faq-answer-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand-block">
            <Brand footer />
            <p>
              Móveis planejados sob medida, criados para valorizar seus
              espaços e acompanhar a sua maneira de viver.
            </p>
          </div>
          <div className="footer-column">
            <span className="footer-label">Explore</span>
            <a href="#inicio">Início</a>
            <a href="#servicos">Serviços</a>
            <a href="#cozinha">Cozinha especial</a>
            <a href="#sobre">Sobre a Ambientar</a>
            <a href="#faq">Dúvidas frequentes</a>
          </div>
          <div className="footer-column">
            <span className="footer-label">Fale com a gente</span>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{PHONE_LABEL}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@marcenaria_especializada <ArrowUpRight size={13} /></a>
            <span>Goiânia – GO e região</span>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <span>© {new Date().getFullYear()} Ambientar Móveis sob Medida. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao início ↑</a>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Solicitar orçamento gratuito pelo WhatsApp"
      >
        <WhatsAppIcon size={23} />
      </a>

      <div className="mobile-action-bar">
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={19} />
          Orçamento gratuito no WhatsApp
          <ArrowUpRight size={17} />
        </a>
      </div>
    </>
  );
}

export default App;
