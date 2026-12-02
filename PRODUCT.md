# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Donos de pequenas empresas (salão, barbearia, estúdio, loja, produtor de eventos) que chegam por indicação, Instagram ou anúncio. Querem saber em poucos segundos qual ferramenta resolve o problema deles e testar ou chamar no WhatsApp.

## Product Purpose
Portfólio comercial da Kindlein (Andrey Kindlein). O foco é vender as ferramentas prontas, não prestar serviço sob medida:
- **Kindlein Booking**: agenda online com lista de espera e agenda pelo WhatsApp (booking.kindlein.business).
- **Kindlein Tickets**: venda de ingressos e portaria por QR code (tickets.kindlein.business).
- **Kindlein Stock**: estoque, caixa e site integrado (stock.kindlein.business).
- Automações de WhatsApp sob medida.
- Secundário: sites, landing pages, Google Meu Negócio e tráfego pago (seção "Sites e tráfego pago").
O Kindlein Wallet (finanças) é de uso pessoal e fica fora do site.
Sucesso = visitante cria conta de teste numa ferramenta ou chama no WhatsApp.

## Positioning
- Sistemas que já rodam negócios reais, não projeto do zero.
- Atendimento direto: o cliente fala com quem escreve o código.
- Experiência de mercado como desenvolvedor (backend e full-stack). Sem nomes de empresas nem datas.

## Operating Context
Visitante chega majoritariamente pelo celular, vindo de link compartilhado ou da bio do Instagram (`/bio`).

## Capabilities and Constraints
- Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui, só front-end estático; conteúdo em `lib/products.ts` (ferramentas), `lib/data.ts` (projetos e contato) e `lib/site-config.json` (textos de sites, tráfego, processo, dúvidas, bio).
- Contato por link de WhatsApp (mensagem pronta por ferramenta) e mailto. Cadastro de teste vai direto ao app.
- Métricas: eventos `whatsapp_click` (origem) e `trial_click` (ferramenta) no Vercel Analytics.
- Home: Hero, Ferramentas, Automações, Sites e tráfego pago (Problema, Serviços com seletor, Projetos), Processo, Dúvidas, Contato.
- `/sites` é uma página estática à parte (`public/sites.html`), com paleta própria.

## Brand Commitments
- Nome: Kindlein. Idioma: português do Brasil.
- Paleta: papel quente `#FAF7F2`, texto `#1C1917`, accent brasa `#C2410C` (`#FB7A35` nas faixas escuras). Faixas escuras (`#14110F`) usam a classe `dark`, que só troca os tokens de `globals.css`. Cada ferramenta tem a cor da própria marca só num ponto de identificação (Booking violeta, Tickets verde, Stock índigo).
- Tipografia: Bricolage Grotesque (títulos) e DM Sans (texto).
- Evitar gradiente roxo/azul genérico, ícones clichê, texto de preenchimento.

## Evidence on Hand
- Os três apps estão no ar, com planos reais: Booking R$ 39,99/mês (14 dias grátis), Stock a partir de R$ 79,90/mês no anual (30 dias grátis), Tickets sem mensalidade e 10% por ingresso pago.
- Projetos de site entregues: Studio Eliane Goetten, Kabum Puffs, Goetten Store, Fabula e Metálica 3W (os dois últimos são conceito).
- NÃO existem depoimentos de clientes nem métricas de resultado. Não inventar.

## Product Principles
1. Mostrar a ferramenta funcionando antes de falar de serviço.
2. Dois caminhos por bloco: testar no app ou chamar no WhatsApp.
3. Preço e prazo de teste sempre visíveis e iguais aos da página do app.
4. Falar como pessoa, não como agência: direto, sem jargão.

## Críticas de confiança (2026-12-02)
Avaliação como cliente que não conhece a Kindlein: a home ainda não passa confiança suficiente.
- Falta rosto e história de quem desenvolve (a seção Sobre saiu no redesign).
- "Rodam negócios reais" sem nome nem link que prove.
- Telas dos apps pequenas e hero com ilustração de IA, que parece banco de imagem.
- Sem resposta pra suporte, cancelamento e quem atende se der problema.
- Sinais de amadorismo: e-mail @gmail.com e sem identidade da empresa (CNPJ, endereço).
Pendências que dependem do Andrey: confirmar quem usa o Booking (nome publicável), e-mail com domínio próprio, CNPJ, depoimentos e prints atuais dos apps.
