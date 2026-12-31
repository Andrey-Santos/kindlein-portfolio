"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    // Com digest, o erro nasceu no servidor e já foi avisado por lá.
    if (!error.digest) Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="pt-BR">
      <body style={{ display: "grid", placeContent: "center", minHeight: "100svh", margin: 0, gap: 16, textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
        <h1 style={{ fontSize: 20, margin: 0 }}>Algo deu errado.</h1>
        <button type="button" onClick={() => window.location.reload()} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Tentar de novo
        </button>
      </body>
    </html>
  );
}
