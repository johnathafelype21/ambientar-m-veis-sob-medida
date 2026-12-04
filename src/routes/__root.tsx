import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="system-page">
      <div className="system-page-card">
        <h1>404</h1>
        <h2>Página não encontrada</h2>
        <p>
          A página que você procura não existe ou foi movida.
        </p>
        <div className="system-page-actions">
          <Link to="/" className="system-page-button">
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="system-page">
      <div className="system-page-card">
        <h1>Não foi possível carregar esta página</h1>
        <p>
          Ocorreu um problema inesperado. Você pode tentar novamente.
        </p>
        <div className="system-page-actions">
          <button onClick={() => { router.invalidate(); reset(); }} className="system-page-button">
            Tentar novamente
          </button>
          <a href="/" className="system-page-button system-page-button--secondary">
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Ambientar Móveis sob Medida | Móveis Planejados em Goiânia" },
      { name: "description", content: "Marcenaria especializada em Goiânia. Cozinhas planejadas a partir de R$ 9.990,00 em até 12x, quartos e ambientes sob medida com design sofisticado e montagem especializada." },
      { name: "keywords", content: "móveis planejados Goiânia, marcenaria sob medida Goiânia, cozinha planejada Goiânia, Ambientar Móveis Planejados, marcenaria especializada Goiânia, armários embutidos Goiânia, móveis sob medida Goiás" },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Ambientar Móveis sob Medida" },
      { property: "og:title", content: "Ambientar Móveis sob Medida | Móveis Planejados em Goiânia" },
      { property: "og:description", content: "Cozinhas planejadas a partir de R$ 9.990,00 em até 12x. Projetos personalizados para cozinhas, quartos, banheiros e ambientes completos em Goiânia." },
      { property: "og:image", content: "/og-ambientar.svg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ambientar Móveis sob Medida | Móveis Planejados em Goiânia" },
      { name: "twitter:description", content: "Projetos personalizados de marcenaria em Goiânia e região. Orçamento gratuito via WhatsApp." },
      { name: "theme-color", content: "#f5f2eb" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
