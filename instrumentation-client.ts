import * as Sentry from "@sentry/nextjs";

// Os erros vão para o painel Kindlein Health. Sem o DSN (dev local), fica desligado.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0,
  // O painel só usa erros: sem isso, cada visita mandaria um aviso de sessão.
  integrations: (defaults) => defaults.filter(({ name }) => name !== "BrowserSession"),
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
