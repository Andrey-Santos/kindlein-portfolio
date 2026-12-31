import * as Sentry from "@sentry/nextjs";

// Os erros vão para o painel Kindlein Health. Sem o DSN (dev local), fica desligado.
export function register() {
  Sentry.init({ dsn: process.env.NEXT_PUBLIC_SENTRY_DSN, tracesSampleRate: 0 });
}

export const onRequestError = Sentry.captureRequestError;
