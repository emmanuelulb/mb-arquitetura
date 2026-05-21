# SDD — Site Institucional MB Arquitetura

**Versão:** 1.0
**Data:** 2026-05-21
**Status:** Rascunho técnico para aprovação
**Documento de origem:** [PRD_MB_Arquitetura.md](./docs/PRD_MB_Arquitetura.md)

> Este documento traduz o PRD em decisões técnicas executáveis. Não introduz requisitos novos — apenas especifica COMO cada requisito do PRD será implementado.

---

## 1. Decisões Arquiteturais (Fechadas)

| Decisão | Escolha | Justificativa |
|---|---|---|
| Stack | Next.js 14+ (App Router) com `output: 'export'` | SSG, rotas dinâmicas para projetos, image optimization em build, SEO sólido, escalável se a v2 pedir CMS |
| Linguagem | TypeScript | Segurança em refactor, autocompletar nos dados de projeto, baixo custo em projeto pequeno |
| Estilização | CSS Modules + CSS Variables (design tokens) | Sem dependência pesada (Tailwind/UI lib), escopo automático, fácil para refinamento visual editorial |
| Fontes | `next/font` (Google Fonts self-hosted no build) | Sem requisição externa em runtime, evita CLS, compliance LGPD |
| Hospedagem | Vercel (com `output: 'export'` apontando para `out/`) | CI/CD via Git, HTTPS, edge network, integração nativa com Next |
| Formulário | Web3Forms (POST direto via fetch) | 250 envios/mês free, hCaptcha integrado, sem back-end próprio |
| Gestão de imagens | `next/image` com `loader: 'default'` em build estático + WebP/AVIF | Otimização automática, lazy load, srcset |
| Dados dos projetos | Arquivos TypeScript estáticos em `src/data/projects.ts` | Sem CMS na v1 (fora do escopo), fonte única tipada |
| Domínio | A contratar pelo cliente (PRD §7.1) | Apontamento DNS para Vercel no go-live |

---

## 2. Estrutura de Diretórios

```
mb-arquitetura/
├── public/
│   ├── images/
│   │   ├── projects/
│   │   │   ├── projeto-1/        ← capa.jpg + galeria-01.jpg ... galeria-08.jpg
│   │   │   ├── projeto-2/
│   │   │   └── ...
│   │   ├── hero/                 ← imagem hero da home
│   │   └── team/                 ← foto equipe/escritório
│   ├── icons/                    ← SVGs dos pilares (Por que a MB?)
│   ├── logo/                     ← logo SVG (clara, escura, símbolo)
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx            ← Header + Footer + metadata global
│   │   ├── page.tsx              ← Home (/)
│   │   ├── globals.css           ← reset + tokens
│   │   ├── not-found.tsx         ← 404 customizada
│   │   ├── portfolio/
│   │   │   ├── page.tsx          ← /portfolio (grid)
│   │   │   └── [slug]/
│   │   │       └── page.tsx      ← /portfolio/projeto-X (dinâmica via generateStaticParams)
│   │   └── contato/
│   │       └── page.tsx          ← /contato
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Container.tsx     ← max-width 1200px wrapper
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── Sobre.tsx
│   │   │   ├── PortfolioPreview.tsx
│   │   │   ├── Pilares.tsx
│   │   │   └── CtaFinal.tsx
│   │   ├── portfolio/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectGrid.tsx
│   │   │   ├── ProjectGallery.tsx
│   │   │   └── ProjectFichaTecnica.tsx
│   │   ├── contato/
│   │   │   ├── ContactForm.tsx
│   │   │   └── ContactInfo.tsx   ← WhatsApp + e-mail
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Link.tsx          ← wrapper de next/link com tracking opcional
│   │       └── SectionTitle.tsx
│   ├── data/
│   │   ├── projects.ts           ← array tipado com os 5 projetos
│   │   ├── pillars.ts            ← os 3-4 pilares
│   │   └── site.ts               ← e-mail, WhatsApp, redes (constantes globais)
│   ├── lib/
│   │   ├── seo.ts                ← geração de metadata helper
│   │   └── form.ts               ← cliente Web3Forms
│   ├── styles/
│   │   ├── tokens.css            ← design tokens (cores, tipografia, espaçamento)
│   │   └── reset.css
│   └── types/
│       └── project.ts            ← interface Project
├── .env.local                    ← WEB3FORMS_ACCESS_KEY (em build)
├── .env.example
├── next.config.mjs               ← output: 'export', images: { unoptimized: true } se necessário
├── tsconfig.json
├── package.json
└── README.md
```

---

## 3. Modelagem de Dados

### 3.1 Type `Project` (`src/types/project.ts`)

```ts
export type ProjectStatus = "concluido" | "em-andamento";

export interface ProjectImage {
  src: string;          // ex: "/images/projects/projeto-1/galeria-01.jpg"
  alt: string;          // descrição acessível obrigatória
  width: number;
  height: number;
}

export interface Project {
  slug: string;                    // url-friendly: "residencial-aurora"
  nome: string;                    // "Residencial Aurora"
  localizacao: string;             // "João Pessoa, PB"
  areaTotalM2: number;             // 4200
  tipo: string;                    // "Edificação Multifamiliar Residencial"
  status: ProjectStatus;
  capa: ProjectImage;
  galeria: ProjectImage[];         // 3-8 imagens
  // Campos opcionais (placeholder no PRD §5.3)
  unidades?: number;
  ano?: number;
  descricao?: string;              // texto descritivo curto p/ página individual
}
```

### 3.2 Fonte de dados `src/data/projects.ts`

Array exportado `projects: Project[]` com os 5 projetos. **Bloqueador:** depende do cliente fornecer nomes/dados (PRD §10).

### 3.3 Constantes globais `src/data/site.ts`

```ts
export const site = {
  nome: "MB Arquitetura",
  email: "contato@mbarquitetura.com.br",      // PLACEHOLDER
  whatsapp: "+5583999999999",                  // PLACEHOLDER, formato internacional
  whatsappDisplay: "(83) 99999-9999",          // PLACEHOLDER, formato exibição
  url: "https://mbarquitetura.com.br",         // PLACEHOLDER
};
```

---

## 4. Especificação por Página

### 4.1 Home (`/`)

**Renderização:** SSG.
**Metadata:** `title: "MB Arquitetura — Projetos Multifamiliares com Agilidade e Honestidade"`, description ~155 chars, OG image dedicada.

**Composição:**
1. `<Hero />` — full-width, altura ~85vh em desktop / 100vh em mobile. Imagem de fundo `priority` (LCP). Headline H1 + subheadline + botão primário.
2. `<Sobre />` — seção 2 colunas em desktop (texto + foto), empilhada em mobile.
3. `<PortfolioPreview />` — busca 3 primeiros projetos de `projects.ts` (ou flag `destaque: true` se decidirmos adicionar). Grid 3 colunas desktop / 1 mobile.
4. `<Pilares />` — 3-4 cards em linha (desktop) ou stack (mobile).
5. `<CtaFinal />` — banner com headline + botão linkando para `/contato`.

**Critérios de aceite:**
- LCP < 2.5s em conexão 4G simulada
- Headline visível sem scroll em viewport 1366x768
- CTA do header continua acessível ao rolar (sticky)

### 4.2 Portfólio (`/portfolio`)

**Renderização:** SSG.
**Componente principal:** `<ProjectGrid projects={projects} />`.

**Layout:** Grid CSS `repeat(auto-fit, minmax(420px, 1fr))` com gap de 32px. Em viewport < 768px colapsa para 1 coluna.

**`<ProjectCard />`:** imagem 4:3 com hover sutil (scale 1.02 + overlay opcional), nome (H3), localização, área (badge).

**Critérios de aceite:**
- Card inteiro é clicável (anchor envolvendo o conteúdo, não apenas botão)
- Imagens com `loading="lazy"` exceto as 2 primeiras
- Sem CLS visível ao carregar (width/height definidos)

### 4.3 Página de Projeto (`/portfolio/[slug]`)

**Renderização:** SSG via `generateStaticParams()` retornando os slugs de `projects.ts`.

**Layout:**
- Topo: nome do projeto (H1) + breadcrumb (`Portfólio › Nome do Projeto`)
- `<ProjectGallery />` — galeria principal: imagem grande + thumbnails. Em mobile vira carousel horizontal com snap.
- `<ProjectFichaTecnica />` — ficha em grid de 2 colunas (rótulo / valor)
- CTA final: bloco "Gostou do projeto? Solicite um orçamento" → `/contato`

**Critérios de aceite:**
- 404 customizada se slug inexistente
- Galeria navegável por teclado (Tab + Setas)
- Cada imagem da galeria com `alt` específico (não genérico tipo "imagem 1")

### 4.4 Fale Conosco (`/contato`)

**Renderização:** SSG.

**`<ContactForm />`:**
- Submit via `fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })`
- `access_key` lido de `process.env.NEXT_PUBLIC_WEB3FORMS_KEY` (resolvido em build)
- Honeypot field `botcheck` (oculto via CSS)
- `subject` pré-preenchido: `"Novo contato pelo site - MB Arquitetura"`
- Estados: idle → submitting (botão disabled + spinner) → success (mensagem inline verde) → error (mensagem inline vermelha com fallback de e-mail/WhatsApp)
- Validação client-side: HTML5 `required` + `pattern` no e-mail + JS para mín. 20 chars na mensagem

**`<ContactInfo />`:**
- WhatsApp como link `https://wa.me/{site.whatsapp}` (target _blank, rel noopener)
- E-mail como `mailto:{site.email}`
- Texto auxiliar: horário de atendimento (a definir com cliente)

**Critérios de aceite:**
- Submit funciona sem JavaScript habilitado? **Não.** Decisão consciente: Web3Forms aceita form action direto, mas perdemos UX de inline-success. Assumimos JS habilitado (público-alvo B2B em desktop).
- Mensagem de sucesso visível por pelo menos 8 segundos
- Em erro de rede, exibir fallback com WhatsApp em destaque

---

## 5. Sistema de Design

### 5.1 Design Tokens (`src/styles/tokens.css`)

```css
:root {
  /* Cores — PRD §6.1 */
  --color-primary: #1B3A5C;
  --color-primary-hover: #2D6EAA;
  --color-text: #1F2937;
  --color-text-muted: #6B7280;
  --color-surface: #FFFFFF;
  --color-surface-alt: #F3F4F6;
  --color-border: #E5E7EB;

  /* Tipografia — PRD §6.2 */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', -apple-system, system-ui, sans-serif;

  /* Escala tipográfica (escala 1.25 — major third) */
  --fs-xs: 0.8rem;
  --fs-sm: 0.875rem;
  --fs-base: 1rem;
  --fs-lg: 1.25rem;
  --fs-xl: 1.563rem;
  --fs-2xl: 1.953rem;
  --fs-3xl: 2.441rem;
  --fs-4xl: 3.052rem;

  /* Espaçamento (escala 4px) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;

  /* Layout */
  --container-max: 1200px;
  --radius-sm: 4px;
  --radius-md: 8px;

  /* Motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 150ms;
  --duration-base: 300ms;
}
```

### 5.2 Breakpoints (PRD §7.2)

```css
/* mobile-first em código, embora design seja desktop-first em decisão visual */
@media (min-width: 768px)  { /* tablet */ }
@media (min-width: 1024px) { /* laptop */ }
@media (min-width: 1200px) { /* desktop */ }
```

### 5.3 Componentes UI base

**`<Button />`** — variantes: `primary | secondary | ghost`, tamanhos `md | lg`. Estados hover/focus/disabled. Focus ring visível (outline-offset).

**`<Container />`** — wrapper centralizado, `max-width: var(--container-max)`, padding lateral responsivo (clamp).

**`<SectionTitle />`** — eyebrow opcional + H2 + subtítulo opcional. Padrão para todas as seções.

---

## 6. SEO e Metadata

### 6.1 Por página

Cada `page.tsx` exporta `metadata` (Next 14 App Router) com:
- `title` específico
- `description` 140-160 chars
- `openGraph` (title, description, images, type, locale: pt_BR)
- `twitter` (card: summary_large_image)
- `alternates: { canonical }`

### 6.2 Globais (`app/layout.tsx`)

- `metadataBase: new URL(site.url)`
- `lang="pt-BR"` no `<html>`
- JSON-LD `Organization` no `<head>` (nome, logo, contato, área de atuação)

### 6.3 Sitemap e Robots

- `src/app/sitemap.ts` — gera sitemap.xml estático com todas as rotas (/, /portfolio, /contato, /portfolio/[slug] × 5)
- `public/robots.txt` — `User-agent: *  Allow: /` + linha do sitemap

---

## 7. Acessibilidade (PRD §7.4)

| Critério | Implementação |
|---|---|
| Contraste AA (WCAG 2.1) | Validar combinação `#1B3A5C` sobre `#FFFFFF` ✅ (ratio 11.2). Textos secundários `#6B7280` sobre branco = 4.83 ✅ |
| Alt em imagens | Schema `ProjectImage.alt` obrigatório no tipo. Lint de build alerta se vazio |
| Navegação por teclado | Skip-link "Ir para conteúdo" no início do body. Focus visible em todos os interativos |
| Estrutura semântica | 1 `<h1>` por página, `<main>`, `<nav>`, `<footer>`, `<section>` com aria-labelledby |
| Forms acessíveis | Cada input com `<label>` associado (não placeholder-only). Erros com `aria-live="polite"` |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` desabilita transições não essenciais |

---

## 8. Performance (PRD §7.3)

| Item | Alvo | Como atingir |
|---|---|---|
| LCP | < 2.5s | Hero image com `priority`, `fetchpriority="high"`, preload da fonte display |
| CLS | < 0.1 | width/height em todas as imagens, fontes com `font-display: swap` e `next/font` |
| INP | < 200ms | Sem JS pesado, eventos passivos, animações via CSS |
| Bundle JS | < 80kb gzipped | Sem libs UI, sem framework de animação. App Router já tree-shake agressivo |
| Imagens | WebP/AVIF, ≤ 150kb cards | Pipeline `sharp` em build (script `scripts/optimize-images.mjs`) ou exportar pré-otimizado |

---

## 9. Variáveis de Ambiente

**`.env.example`** (versionado):

```
NEXT_PUBLIC_WEB3FORMS_KEY=          # access key Web3Forms (público — não é segredo)
NEXT_PUBLIC_SITE_URL=https://mbarquitetura.com.br
```

A chave do Web3Forms é resolvida em build e exposta no cliente — não é um segredo (a Web3Forms valida domínio de origem no dashboard).

---

## 10. Pipeline de Deploy

1. Push em `main` → Vercel detecta → roda `next build` → publica `out/`.
2. Preview deploys para cada PR.
3. Variáveis de ambiente configuradas no dashboard Vercel.
4. Domínio customizado apontado via DNS (CNAME para `cname.vercel-dns.com`).
5. Headers de segurança em `next.config.mjs`:
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 11. Fora do Escopo (reafirma PRD §9)

- Sem CMS / painel admin
- Sem analytics em v1 (sugestão: incluir Plausible ou GA4 em v1.1)
- Sem chat widget
- Sem versão em outro idioma
- Sem animações complexas (Framer Motion etc.)

---

## 12. Riscos e Bloqueadores

| Risco | Impacto | Mitigação |
|---|---|---|
| Conteúdo pendente (PRD §10) | Bloqueia páginas individuais e Sobre | Listar no RoadMap como Fase 0 — pré-requisito |
| Logo ainda não existe | Bloqueia Header | Usar wordmark provisório em `<span>` durante dev; trocar quando SVG chegar |
| Imagens dos projetos sem alt definido | Bloqueia acessibilidade | Cliente deve fornecer descrição curta por imagem (ou geramos via revisão técnica) |
| Web3Forms quota | Estouro de 250/mês degrada UX | Monitorar dashboard; em caso de risco, migrar para plano pago (US$ 9/mês) |

---

## 13. Critérios Globais de Aceite (Go-Live)

- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 (mobile e desktop)
- [ ] Formulário entrega e-mail real em endereço de teste
- [ ] Todos os 5 projetos com dados reais (nome, localização, área, status, galeria)
- [ ] HTTPS ativo no domínio final
- [ ] sitemap.xml acessível e válido
- [ ] OG image renderiza corretamente em preview do WhatsApp e LinkedIn
- [ ] Testado em Chrome, Safari, Firefox (desktop e mobile iOS/Android)
- [ ] Sem console errors em produção

---

*SDD derivado do PRD v1.0. Revisar com cliente antes de iniciar implementação.*
