import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  DraftingCompass,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Plus,
  Ruler,
  Sofa,
  Truck,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "5562994596143";
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Ambientar Móveis sob Medida e gostaria de solicitar um orçamento gratuito para meu projeto.";
const WHATSAPP_URL = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
const INSTAGRAM_URL = "https://www.instagram.com/marcenaria_especializada/";
const EMAIL = "ambientararmariosecozinhas@gmail.com";
const PHONE = "(62) 99459-6143";

const photos = {
  hero: "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&w=2200&q=88",
  kitchen: "https://images.unsplash.com/photo-1764526624453-db32c24eca55?auto=format&fit=crop&w=1200&q=86",
  bedroom: "https://images.unsplash.com/photo-1791140842017-ff731195de5c?auto=format&fit=crop&w=1200&q=86",
  bathroom: "https://images.unsplash.com/photo-1789352844163-a44a9fcc9070?auto=format&fit=crop&w=1200&q=86",
  living: "https://images.unsplash.com/photo-1724004546044-4ae6b58e383f?auto=format&fit=crop&w=1200&q=86",
};

const services = [
  {
    number: "01",
    title: "Cozinhas",
    detail: "Armários, bancadas e soluções para sua rotina.",
    image: photos.kitchen,
    alt: "Cozinha planejada com armários de madeira e ilha central — imagem ilustrativa",
    Icon: Ruler,
  },
  {
    number: "02",
    title: "Quartos & closets",
    detail: "Guarda-roupas, closets e organização sob medida.",
    image: photos.bedroom,
    alt: "Closet planejado com nichos, gavetas e iluminação — imagem ilustrativa",
    Icon: BedDouble,
  },
  {
    number: "03",
    title: "Banheiros",
    detail: "Gabinetes e marcenaria para aproveitar cada espaço.",
    image: photos.bathroom,
    alt: "Banheiro com gabinete de madeira sob a bancada — imagem ilustrativa",
    Icon: Bath,
  },
  {
    number: "04",
    title: "Salas & painéis",
    detail: "Painéis, racks e ambientes integrados.",
    image: photos.living,
    alt: "Sala com painel de TV e móvel planejado — imagem ilustrativa",
    Icon: Sofa,
  },
];

const steps = [
  { number: "01", title: "Conte sua ideia", text: "Converse com a nossa equipe e compartilhe as medidas ou fotos do ambiente.", Icon: MessageCircleIcon },
  { number: "02", title: "Projeto sob medida", text: "Pensamos em uma solução alinhada ao seu espaço, estilo e necessidades.", Icon: DraftingCompass },
  { number: "03", title: "Fabricação e montagem", text: "Produzimos, entregamos e montamos seus móveis com cuidado em cada detalhe.", Icon: Truck },
];

const faqs = [
  {
    question: "Quanto custa uma cozinha planejada?",
    answer: "Temos cozinhas planejadas a partir de R$ 9.990,00, com parcelamento em até 12x no cartão. O valor final depende das medidas e dos acabamentos escolhidos.",
  },
  {
    question: "Como solicito um orçamento?",
    answer: "É gratuito! Clique no botão do WhatsApp e conte um pouco sobre o ambiente que deseja planejar. Se tiver fotos ou medidas, pode enviar também.",
  },
  {
    question: "Onde a Ambientar atende?",
    answer: "Atendemos Goiânia – GO e região. Fale com a nossa equipe para confirmar o atendimento à sua localização.",
  },
];

function MessageCircleIcon({ size = 22 }: { size?: number }) {
  return <span aria-hidden="true" className="message-icon"><svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-3.8A8.2 8.2 0 1 1 20.2 11.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.5 9.2c.4 2.2 2.1 3.9 4.3 4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></span>;
}

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.59 5.95L.07 24l6.32-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.33 11.89-11.88 0-3.18-1.24-6.17-3.47-8.43ZM12.1 21.76h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" fill="currentColor" />
    </svg>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={"brand" + (footer ? " brand--footer" : "")} href="#inicio" aria-label="Ambientar — início">
      <span className="brand-symbol">a<span>.</span></span>
      <span className="brand-copy"><strong>ambientar</strong><small>MÓVEIS SOB MEDIDA</small></span>
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={"eyebrow" + (light ? " eyebrow--light" : "")}>{children}</p>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className={"site-header" + (scrolled ? " site-header--scrolled" : "") + (menuOpen ? " site-header--open" : "")}>
        <div className="header-inner">
          <Brand />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav id="main-navigation" className={"main-nav" + (menuOpen ? " main-nav--open" : "")} aria-label="Navegação principal">
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#ambientes" onClick={closeMenu}>Ambientes</a>
            <a href="#processo" onClick={closeMenu}>Como funciona</a>
            <a href="#faq" onClick={closeMenu}>Dúvidas</a>
            <a className="button button--header" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
              <WhatsAppIcon size={16} /> Orçamento gratuito
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <img className="hero-image" src={photos.hero} alt="Cozinha contemporânea com armários planejados em madeira — imagem ilustrativa" fetchPriority="high" />
          <div className="hero-overlay" />
          <div className="page-shell hero-inner">
            <div className="hero-copy">
              <Eyebrow light>Marcenaria sob medida · Goiânia</Eyebrow>
              <h1 id="hero-title">Seu espaço,<br /><em>do seu jeito.</em></h1>
              <p>Móveis planejados com beleza, funcionalidade e cada detalhe pensado para você.</p>
              <div className="hero-actions">
                <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon /> Pedir orçamento grátis <ArrowUpRight size={17} /></a>
                <a className="hero-link" href="#ambientes">Conheça os ambientes <ArrowDown size={15} /></a>
              </div>
              <div className="hero-location"><MapPin size={15} /> Goiânia – GO e região</div>
            </div>
            <div className="hero-price">
              <span>COZINHA PLANEJADA</span>
              <strong>A partir de R$ 9.990</strong>
              <small>Em até 12x no cartão</small>
            </div>
          </div>
          <div className="hero-bottom"><span>Projeto personalizado</span><i /><span>Fabricação sob medida</span><i /><span>Entrega e montagem</span></div>
        </section>

        <section className="services-section section-pad" id="ambientes">
          <div className="page-shell">
            <div className="section-heading">
              <div><Eyebrow>Ambientes planejados</Eyebrow><h2>Feitos para <em>viver bem.</em></h2></div>
              <p>Da cozinha ao quarto, criamos móveis que aproveitam melhor cada espaço.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.Icon;
                return (
                  <article className="service-card" key={service.number}>
                    <a className="service-image" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={"Solicitar projeto de " + service.title}>
                      <img src={service.image} alt={service.alt} loading="lazy" />
                      <span className="service-number">{service.number}</span>
                      <span className="service-arrow"><ArrowUpRight size={19} /></span>
                    </a>
                    <div className="service-copy">
                      <div className="service-title"><h3>{service.title}</h3><Icon size={21} strokeWidth={1.5} /></div>
                      <p>{service.detail}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="image-note">Imagens ilustrativas de referência. Consulte a Ambientar para conhecer opções de projetos e acabamentos.</p>
          </div>
        </section>

        <section className="about-section section-pad">
          <div className="page-shell about-grid">
            <div className="about-image">
              <img src={photos.bedroom} alt="Marcenaria planejada para closet com nichos e gavetas — imagem ilustrativa" loading="lazy" />
              <span className="about-image-caption">Cada detalhe tem seu lugar.</span>
            </div>
            <div className="about-copy">
              <Eyebrow>Feito para a sua casa</Eyebrow>
              <h2>Mais espaço.<br /><em>Mais identidade.</em></h2>
              <p>Seu projeto é desenvolvido de forma personalizada, respeitando as medidas do ambiente e o jeito que você vive.</p>
              <ul>
                <li><Check size={17} /> Projeto 100% personalizado</li>
                <li><Check size={17} /> Fabricação sob medida</li>
                <li><Check size={17} /> Entrega e montagem especializada</li>
              </ul>
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Converse com a nossa equipe <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="offer-section" id="cozinha">
          <img className="offer-image" src={photos.kitchen} alt="Cozinha planejada com armários em madeira — imagem ilustrativa" loading="lazy" />
          <div className="offer-overlay" />
          <div className="page-shell offer-inner">
            <div className="offer-copy">
              <Eyebrow light>Condição especial</Eyebrow>
              <h2>Sua cozinha,<br /><em>sob medida.</em></h2>
              <p>Um projeto pensado para sua rotina, seu espaço e seu estilo.</p>
              <div className="offer-price">
                <small>A partir de</small>
                <strong>R$ 9.990<small>,00</small></strong>
                <span>Em até 12x no cartão</span>
              </div>
              <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon /> Quero fazer meu projeto <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="processo">
          <div className="page-shell">
            <div className="section-heading">
              <div><Eyebrow>Simples do começo ao fim</Eyebrow><h2>Como <em>funciona.</em></h2></div>
              <p>Você conta o que precisa. A Ambientar cuida de cada etapa.</p>
            </div>
            <div className="process-grid">
              {steps.map((step) => {
                const Icon = step.Icon;
                return (
                  <article className="process-step" key={step.number}>
                    <span className="step-number">{step.number}</span>
                    <Icon size={25} strokeWidth={1.4} />
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-shell faq-grid">
            <div className="faq-intro">
              <Eyebrow>Ficou com dúvida?</Eyebrow>
              <h2>A gente ajuda <em>você.</em></h2>
              <p>Se preferir, fale diretamente com a nossa equipe pelo WhatsApp.</p>
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Tirar uma dúvida <ArrowUpRight size={16} /></a>
            </div>
            <div className="faq-list">
              {faqs.map((item, index) => (
                <div className={"faq-item" + (openFaq === index ? " faq-item--open" : "")} key={item.question}>
                  <h3><button type="button" aria-expanded={openFaq === index} aria-controls={"faq-answer-" + index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    <span>{item.question}</span><span className="faq-toggle"><Plus size={19} /></span>
                  </button></h3>
                  <div className="faq-answer" id={"faq-answer-" + index} aria-hidden={openFaq !== index}><div><p>{item.answer}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="page-shell contact-inner">
            <div className="contact-copy">
              <Eyebrow light>Vamos começar?</Eyebrow>
              <h2>Seu projeto<br /><em>começa aqui.</em></h2>
              <p>Peça seu orçamento gratuito pelo WhatsApp. Será um prazer conhecer sua ideia.</p>
              <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon /> Falar pelo WhatsApp <ArrowUpRight size={16} /></a>
            </div>
            <div className="contact-details">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon /><span><small>WhatsApp e telefone</small><strong>{PHONE}</strong></span><ArrowUpRight size={16} /></a>
              <a href={"mailto:" + EMAIL}><Mail /><span><small>E-mail</small><strong>{EMAIL}</strong></span><ArrowUpRight size={16} /></a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram /><span><small>Instagram</small><strong>@marcenaria_especializada</strong></span><ArrowUpRight size={16} /></a>
              <div className="contact-location"><MapPin size={16} /> Goiânia – GO e região</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand"><Brand footer /><p>Móveis planejados sob medida para viver melhor em cada ambiente.</p></div>
          <div className="footer-links"><span>Explore</span><a href="#ambientes">Ambientes</a><a href="#processo">Como funciona</a><a href="#faq">Dúvidas frequentes</a></div>
          <div className="footer-links"><span>Contato</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{PHONE}</a><a href={"mailto:" + EMAIL}>{EMAIL}</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@marcenaria_especializada</a></div>
        </div>
        <div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} Ambientar Móveis sob Medida.</span><a href="#inicio">Voltar ao início ↑</a></div>
      </footer>

      <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Pedir orçamento pelo WhatsApp"><WhatsAppIcon size={23} /></a>
      <div className="mobile-action-bar"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon size={19} /> Pedir orçamento grátis <ArrowUpRight size={17} /></a></div>
    </>
  );
}

export default App;
