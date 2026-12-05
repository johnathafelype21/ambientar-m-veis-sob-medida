import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Bath, BedDouble, Check, DraftingCompass, Instagram, Mail, MapPin, Menu, MessageCircle, Plus, Ruler, Sofa, Truck, X } from "lucide-react";

const WHATSAPP_NUMBER = "5562994596143";
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Ambientar Móveis sob Medida e gostaria de solicitar um orçamento gratuito para meu projeto.";
const WHATSAPP_URL = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
const INSTAGRAM_URL = "https://www.instagram.com/marcenaria_especializada/";
const EMAIL = "ambientararmariosecozinhas@gmail.com";
const PHONE = "(62) 99459-6143";

const photos = {
  hero: "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&w=2200&q=88",
  kitchen: "https://images.unsplash.com/photo-1764526624453-db32c24eca55?auto=format&fit=crop&w=1100&q=86",
  closet: "https://images.unsplash.com/photo-1791140842017-ff731195de5c?auto=format&fit=crop&w=1100&q=86",
  bathroom: "https://images.unsplash.com/photo-1763485957127-5645e9348426?auto=format&fit=crop&w=1100&q=86",
  living: "https://images.unsplash.com/photo-1759735218086-67f9f853ab8b?auto=format&fit=crop&w=1600&q=88",
  kitchenFeature: "https://images.unsplash.com/photo-1751806524621-b03f61e83fb9?auto=format&fit=crop&w=1800&q=88",
  detail: "https://images.unsplash.com/photo-1770987685744-630d3c2494bd?auto=format&fit=crop&w=900&q=84",
};

const services = [
  { number: "01", title: "Cozinhas planejadas", description: "Armários, bancadas e soluções que acompanham sua rotina.", image: photos.kitchen, alt: "Cozinha contemporânea com armários de madeira sob medida e ilha central", Icon: Ruler },
  { number: "02", title: "Quartos & closets", description: "Guarda-roupas, nichos e espaços pensados para organizar.", image: photos.closet, alt: "Closet planejado em madeira com prateleiras, gavetas e iluminação integrada", Icon: BedDouble },
  { number: "03", title: "Banheiros & lavabos", description: "Gabinetes e armazenamento com aproveitamento inteligente.", image: photos.bathroom, alt: "Banheiro contemporâneo com gabinete de madeira e espelho integrado", Icon: Bath },
  { number: "04", title: "Salas & painéis", description: "Painéis de TV, estantes e marcenaria para ambientes integrados.", image: photos.living, alt: "Sala de estar com painel de TV e marcenaria planejada em madeira", Icon: Sofa },
];

const steps = [
  { number: "01", title: "Conversa inicial", text: "Conte o que você imagina e compartilhe fotos ou medidas do ambiente.", Icon: MessageCircle },
  { number: "02", title: "Projeto personalizado", text: "Pensamos em uma solução alinhada ao seu espaço, estilo e necessidades.", Icon: DraftingCompass },
  { number: "03", title: "Fabricação e montagem", text: "Com o projeto aprovado, cuidamos da fabricação, entrega e montagem.", Icon: Truck },
];

const faqs = [
  { question: "Quanto custa uma cozinha planejada?", answer: "Temos cozinhas planejadas a partir de R$ 9.990,00, com parcelamento em até 12x no cartão. O valor final depende das medidas, dos materiais e dos acabamentos escolhidos." },
  { question: "Como solicito um orçamento?", answer: "O orçamento inicial é gratuito. Fale com a nossa equipe pelo WhatsApp e, se tiver, envie fotos, planta ou medidas aproximadas do ambiente." },
  { question: "Onde a Ambientar atende?", answer: "Atendemos Goiânia – GO e região. Entre em contato para confirmar o atendimento à sua localização." },
  { question: "Os móveis são feitos sob medida?", answer: "Sim. Os projetos são desenvolvidos de acordo com as dimensões do ambiente, suas necessidades e o estilo que deseja para sua casa." },
  { question: "A Ambientar faz entrega e montagem?", answer: "Sim. A empresa oferece entrega e montagem especializada. Os detalhes são confirmados na proposta de cada projeto." },
];

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.59 5.95L.07 24l6.32-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.33 11.89-11.88 0-3.18-1.24-6.17-3.47-8.43ZM12.1 21.76h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.84 9.84 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.91 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" fill="currentColor"/></svg>;
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={"brand" + (footer ? " brand--footer" : "")} href="#inicio" aria-label="Ambientar — início">
    <svg className="brand-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path fill="currentColor" d="M3 40 21 7h6L9 40Zm24-27 18 27h-8L24 19Zm-9 17 13-7 3 5-20 10Z"/></svg>
    <span className="brand-copy"><strong>ambientar</strong><small>MÓVEIS SOB MEDIDA</small></span>
  </a>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={"eyebrow" + (light ? " eyebrow--light" : "")}>{children}</p>;
}

function Presentation() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const revealCopy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current;
    const panel = stage.current;
    const rail = track.current;
    if (!section || !panel || !rail) return;
    let frame = 0;
    let visualProgress = 0;
    let lastFrame = 0;
    let initialized = false;

    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const ease = (n: number) => { const x = clamp(n); return x * x * (3 - 2 * x); };
    const paint = (now: number) => {
      frame = 0;
      const range = Math.max(1, section.offsetHeight - panel.clientHeight);
      const targetProgress = clamp(-section.getBoundingClientRect().top / range);
      if (!initialized) {
        visualProgress = targetProgress;
        initialized = true;
      }
      const elapsed = lastFrame ? Math.min(64, now - lastFrame) : 16;
      lastFrame = now;
      const follow = 1 - Math.exp(-elapsed / 280);
      visualProgress += (targetProgress - visualProgress) * follow;
      if (Math.abs(targetProgress - visualProgress) < 0.00008) {
        visualProgress = targetProgress;
      }
      const progress = visualProgress;

      const logoFocus = ease(progress / .10);
      const logoOut = ease((progress - .10) / .12);
      const revealIn = ease((progress - .18) / .16);
      const galleryIn = ease((progress - .64) / .10);
      const revealOut = ease((progress - .55) / .12);

      panel.style.setProperty("--intro-logo-scale", String(1 + .10 * logoFocus - .52 * logoOut));
      panel.style.setProperty("--intro-logo-flight", String(logoOut));
      panel.style.setProperty("--intro-logo-opacity", String(1 - ease((progress - .20) / .07)));
      panel.style.setProperty("--intro-reveal-opacity", String(revealIn * (1 - revealOut)));
      panel.style.setProperty("--intro-reveal-scale", String(1.08 - .08 * revealIn));
      panel.style.setProperty("--intro-copy-opacity", String(ease((progress - .25) / .14) * (1 - revealOut)));
      panel.style.setProperty("--intro-gallery-opacity", String(galleryIn));
      panel.style.setProperty("--intro-light-opacity", String(progress > .16 && progress < .42 ? Math.sin(Math.PI * clamp((progress - .16) / .26)) * .68 : 0));
      panel.style.setProperty("--intro-light-x", (clamp((progress - .16) / .26) * 180 - 90) + "%");

      const maxTravel = Math.max(0, rail.scrollWidth - panel.clientWidth);
      rail.style.transform = "translate3d(" + (-maxTravel * ease((progress - .66) / .34)) + "px,0,0)";

      if (Math.abs(targetProgress - visualProgress) >= 0.00008) {
        frame = requestAnimationFrame(paint);
      } else {
        lastFrame = 0;
      }
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(schedule);
    resize.observe(section);
    resize.observe(panel);
    resize.observe(rail);
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <section ref={root} id="inicio" className="presentation" aria-label="Abertura da Ambientar Móveis sob Medida">
    <div className="presentation-stage" ref={stage}>
      <div className="presentation-grain" aria-hidden="true"/>
      <div className="presentation-logo" ref={logo}>
        <div className="presentation-lockup">
          <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M3 40 21 7h6L9 40Zm24-27 18 27h-8L24 19Zm-9 17 13-7 3 5-20 10Z"/></svg>
          <span><strong>ambientar</strong><small>MÓVEIS SOB MEDIDA</small></span>
        </div>
        
      </div>
      <div className="presentation-reveal" ref={reveal}>
        <img src={photos.kitchen} alt="" fetchPriority="high"/>
        <div className="presentation-reveal-shade"/>
        <div className="presentation-reveal-copy" ref={revealCopy}>
          <span>SEU ESPAÇO. SUA IDENTIDADE.</span>
          <h1>Ambientes que<br/><em>fazem sentido.</em></h1>
          <p>Móveis planejados sob medida, criados para valorizar cada detalhe da sua casa.</p>
        </div>
      </div>
      <div className="presentation-gallery">
        <div className="presentation-track" ref={track}>
          <div className="presentation-gallery-heading">
            <span>AMBIENTAR · SOB MEDIDA</span>
            <h2>Um projeto.<br/><em>Novas possibilidades.</em></h2>
            <p>Soluções personalizadas para cada ambiente da sua casa.</p>
          </div>
          {services.map((service) => <figure className="presentation-gallery-card" key={service.number}>
            <img src={service.image} alt={service.alt} loading="eager"/>
            <figcaption>{service.title}</figcaption>
          </figure>)}
        </div>
      </div>
      <div className="presentation-light" aria-hidden="true"/>
    </div>
  </section>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [brandVisible, setBrandVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const intro = document.querySelector<HTMLElement>(".presentation");
      const stage = intro?.querySelector<HTMLElement>(".presentation-stage");
      const range = intro && stage ? Math.max(1, intro.offsetHeight - stage.clientHeight) : 1;
      const progress = intro && stage ? Math.max(0, Math.min(1, -intro.getBoundingClientRect().top / range)) : 0;
      // A marca do cabeçalho entra durante o mesmo movimento em que a logo central termina de subir e desaparecer.
      setBrandVisible(progress >= .235);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>(".process-section");
    if (!section) return;
    section.classList.add("process-motion-ready");
    const observer = new IntersectionObserver(([entry]) => {
      section.classList.toggle("process-is-visible", entry.isIntersecting);
    }, { threshold: 0.22, rootMargin: "0px 0px -8% 0px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.classList.remove("menu-is-open"); window.removeEventListener("keydown", onKeyDown); };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className={"site-header" + (scrolled ? " site-header--scrolled" : "") + (brandVisible ? " site-header--brand-visible" : "") + (menuOpen ? " site-header--open" : "")}>
      <div className="header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={23}/> : <Menu size={23}/>}
        </button>
        <nav id="main-navigation" className={"main-nav" + (menuOpen ? " main-nav--open" : "")} aria-label="Navegação principal">
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#ambientes" onClick={closeMenu}>Ambientes</a>
          <a href="#conceito" onClick={closeMenu}>A Ambientar</a>
          <a href="#processo" onClick={closeMenu}>Como funciona</a>
          <a href="#faq" onClick={closeMenu}>Dúvidas</a>
          <a className="button button--header" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={closeMenu}><WhatsAppIcon size={16}/> Solicitar orçamento</a>
        </nav>
      </div>
    </header>

    <main id="conteudo">
      <Presentation/>

      <section className="concept-section section-pad" id="conceito">
        <div className="page-shell concept-grid">
          <div className="concept-visual">
            <div className="concept-photo"><img src={photos.kitchenFeature} alt="Cozinha com marcenaria planejada em madeira clara" loading="lazy"/></div>
            <div className="concept-inset"><img src={photos.detail} alt="Gabinete de banheiro com acabamento em madeira" loading="lazy"/></div>
            <div className="concept-caption"><span>AMBIENTAR</span><strong>Feito para pertencer.</strong></div>
          </div>
          <div className="concept-copy">
            <Eyebrow>Mais do que móveis. Um jeito de viver.</Eyebrow>
            <h2>Quando o design encontra <em>a sua rotina.</em></h2>
            <p>Cada ambiente começa com uma boa conversa e ganha forma em um projeto pensado para você.</p>
            <p>Aproveitamos cada medida para criar soluções funcionais, com materiais e acabamentos que combinam com a sua casa.</p>
            <div className="concept-signature"><span/><div><strong>Ambientar</strong><small>Goiânia · Goiás</small></div></div>
            <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Vamos conversar sobre seu projeto <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="services-section section-pad" id="ambientes">
        <div className="page-shell">
          <div className="section-heading">
            <div><Eyebrow>Ambientes planejados</Eyebrow><h2>Um espaço para cada <em>possibilidade.</em></h2></div>
            <p>Soluções sob medida para aproveitar melhor cada ambiente da sua casa.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.Icon;
              return <article className="service-card" key={service.number}>
                <a className="service-image" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={"Solicitar projeto de " + service.title}>
                  <img src={service.image} alt={service.alt} loading="lazy"/>
                  <span className="service-number">{service.number}</span><span className="service-arrow"><ArrowUpRight size={19}/></span>
                </a>
                <div className="service-copy">
                  <div className="service-title"><h3>{service.title}</h3><Icon size={21} strokeWidth={1.4}/></div>
                  <p>{service.description}</p>
                </div>
              </article>;
            })}
          </div>
          <p className="image-note">Fotografias ilustrativas de referência estética. Consulte a Ambientar para conhecer opções de materiais e acabamentos.</p>
        </div>
      </section>

      <section className="materials-section">
        <img className="materials-image" src={photos.living} alt="Ambiente integrado com painel de TV e marcenaria planejada" loading="lazy"/>
        <div className="materials-overlay"/>
        <div className="page-shell materials-inner">
          <div className="materials-copy">
            <Eyebrow light>Detalhes que fazem diferença</Eyebrow>
            <h2>Texturas, volumes<br/>e <em>harmonia.</em></h2>
            <p>A escolha dos materiais, das proporções e dos acabamentos dá personalidade ao ambiente.</p>
            <a className="text-link text-link--light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Fale sobre seu projeto <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="offer-section" id="cozinha">
        <img className="offer-image" src={photos.kitchen} alt="Cozinha planejada com armários em madeira e ilha" loading="lazy"/>
        <div className="offer-overlay"/>
        <div className="page-shell offer-inner">
          <div className="offer-copy">
            <Eyebrow light>Condição especial · Cozinha planejada</Eyebrow>
            <h2>Uma cozinha que combina <em>com você.</em></h2>
            <p>Planejamento inteligente e cada detalhe pensado para o espaço onde a vida acontece.</p>
            <div className="offer-price"><span>Projetos a partir de</span><strong>R$ 9.990<small>,00</small></strong><b>Em até 12x no cartão</b></div>
            <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon/> Quero planejar minha cozinha <ArrowUpRight size={16}/></a>
            <small className="offer-note">Valor inicial informado pela empresa. Consulte condições e detalhes do seu projeto.</small>
          </div>
        </div>
      </section>

      <section className="process-section section-pad" id="processo">
        <div className="page-shell">
          <div className="section-heading">
            <div><Eyebrow>Do primeiro contato à montagem</Eyebrow><h2>Um processo pensado <em>em cada etapa.</em></h2></div>
            <p>Você participa das escolhas. A Ambientar cuida dos próximos passos.</p>
          </div>
          <div className="process-grid">
            {steps.map((step) => {
              const Icon = step.Icon;
              return <article className="process-step" key={step.number}>
                <div className="process-step-top"><span>{step.number}</span><Icon size={24} strokeWidth={1.4}/></div>
                <h3>{step.title}</h3><p>{step.text}</p>
              </article>;
            })}
          </div>
          <div className="process-note"><Check size={17}/><span>O orçamento inicial é gratuito e sem compromisso.</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Começar uma conversa <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="page-shell faq-grid">
          <div className="faq-intro">
            <Eyebrow>Perguntas frequentes</Eyebrow><h2>Vamos deixar tudo <em>mais claro?</em></h2>
            <p>Informações para você começar a planejar seu ambiente com tranquilidade.</p>
            <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Converse com a Ambientar <ArrowUpRight size={16}/></a>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => <div className={"faq-item" + (openFaq === index ? " faq-item--open" : "")} key={item.question}>
              <h3><button type="button" aria-expanded={openFaq === index} aria-controls={"faq-answer-" + index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <span>{item.question}</span><span className="faq-toggle"><Plus size={19}/></span>
              </button></h3>
              <div className="faq-answer" id={"faq-answer-" + index} aria-hidden={openFaq !== index}><div><p>{item.answer}</p></div></div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div className="contact-image-wrap"><img src={photos.closet} alt="" loading="lazy" aria-hidden="true"/><div className="contact-image-overlay"/></div>
        <div className="page-shell contact-inner">
          <div className="contact-copy">
            <Eyebrow light>Seu próximo ambiente começa aqui</Eyebrow><h2>Vamos transformar<br/><em>o seu espaço?</em></h2>
            <p>Conte o que você imagina. Nossa equipe está pronta para conversar sobre seu projeto.</p>
            <a className="button button--sand" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon/> Solicitar orçamento gratuito <ArrowUpRight size={16}/></a>
          </div>
          <div className="contact-card">
            <span className="contact-card-title">FALE COM A AMBIENTAR</span>
            <a className="contact-row" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><span><WhatsAppIcon size={19}/></span><div><small>WhatsApp & telefone</small><strong>{PHONE}</strong></div><ArrowUpRight size={16}/></a>
            <a className="contact-row" href={"mailto:" + EMAIL}><span><Mail size={18}/></span><div><small>E-mail</small><strong>{EMAIL}</strong></div><ArrowUpRight size={16}/></a>
            <a className="contact-row" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><span><Instagram size={18}/></span><div><small>Instagram</small><strong>@marcenaria_especializada</strong></div><ArrowUpRight size={16}/></a>
            <div className="contact-location"><MapPin size={15}/> Goiânia – GO e região</div>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-brand"><Brand footer/><p>Móveis planejados sob medida, criados para valorizar seus espaços e acompanhar sua maneira de viver.</p></div>
        <div className="footer-column"><span>Explore</span><a href="#inicio">Início</a><a href="#ambientes">Ambientes</a><a href="#conceito">A Ambientar</a><a href="#processo">Como funciona</a><a href="#faq">Dúvidas frequentes</a></div>
        <div className="footer-column"><span>Contato</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{PHONE}</a><a href={"mailto:" + EMAIL}>{EMAIL}</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@marcenaria_especializada</a><small>Goiânia – GO e região</small></div>
      </div>
      <div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} Ambientar Móveis sob Medida. Todos os direitos reservados.</span><a href="#inicio">Voltar ao início ↑</a></div>
    </footer>

    <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Solicitar orçamento gratuito pelo WhatsApp"><WhatsAppIcon size={23}/><span>Orçamento gratuito</span></a>
    <div className="mobile-action-bar"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><WhatsAppIcon size={19}/> Solicitar orçamento gratuito <ArrowUpRight size={17}/></a></div>
  </>;
}

export default App;
