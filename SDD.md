# SDD — Site Institucional MB Arquitetura

**Versão:** 2.0
**Data:** 2026-05-21
**Status:** Rascunho técnico para aprovação
**Documento de origem:** [PRD_MB_Arquitetura.md](./docs/PRD_MB_Arquitetura.md)

> Este documento traduz o PRD em decisões técnicas executáveis. Não introduz requisitos novos — apenas especifica COMO cada requisito do PRD será implementado.
>
> **Changelog v2.0:** Stack migrada de Next.js para Astro após revisão crítica de arquitetura. Justificativa em §1. Adicionados Plausible Analytics, Lighthouse CI e smoke test E2E desde fases iniciais. Schema.org refinado para LocalBusiness.

---

## 1. Decisões Arquiteturais (Fechadas)

| Decisão | Escolha | Justificativa |
|---|---|---|
| Framework | **Astro 4+** (output `static`) | Zero JS por padrão (envia ~0–30kb vs 80–150kb do Next), Content Collections nativas (cliente pode editar projetos em Markdown), pipeline de imagens com sharp em build sem fricção, build 2-3x mais rápido. Nenhuma feature do Next.js seria usada neste projeto |
| Linguagem | TypeScript | Segurança em refactor, schema Zod das Content Collections, autocompletar nos dados de projeto |
| Componentes interativos | Apenas Vanilla JS dentro de `<script>` Astro | Sem framework de cliente (React/Vue/Svelte) — não precisamos. Reduz bundle a zero JS na maior parte das páginas |
| Estilização | CSS escopado por componente (`<style>` do Astro) + tokens em CSS Variables | Escopo automático sem build extra, casa bem com visual editorial. Sem Tailwind (homogeneizaria estética) |
| Fontes | `@fontsource/playfair-display` + `@fontsource/inter` (self-hosted) | Sem requisição externa em runtime, evita CLS, compliance LGPD |
| Hospedagem | Vercel (com adapter `@astrojs/vercel/static`) | CI/CD via Git, HTTPS, edge network, preview deploy por PR |
| Formulário | Web3Forms (POST direto via fetch) | 250 envios/mês free, hCaptcha integrado, sem back-end próprio |
| Imagens | Componente `<Image />` do Astro (sharp em build) | Otimização automática para WebP/AVIF, srcset, lazy load — zero config |
| Conteúdo dos projetos | **Astro Content Collections** em `src/content/projects/*.md` com schema Zod | Cliente edita Markdown via GitHub web UI ou IDE; preparado para receber Decap CMS na v2 sem refazer estrutura |
| Analytics | **Plausible Cloud** ($9/mês) | Sem cookies, sem banner LGPD necessário, 100% dos visitantes cobertos. Coerente com proposta de "honestidade" do escritório |
| QA em CI | Lighthouse CI + 1 smoke test Playwright (form) | Captura regressões cedo, não acumula débito para a Fase 9 |
| Domínio | A contratar pelo cliente (PRD §7.1) | Apontamento DNS para Vercel no go-live |

---

## 2. Estrutura de Diretórios

```
mb-arquitetura/
├── public/
│   ├── images/
│   │   ├── hero/                 ← imagem hero da home
│   │   └── team/                 ← foto equipe/escritório
│   ├── icons/                    ← SVGs dos pilares (Por que a MB?)
│   ├── logo/                     ← logo SVG (clara, escura, símbolo)
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── content/
│   │   ├── config.ts             ← define collection 'projects' com schema Zod
│   │   └── projects/
│   │       ├── residencial-aurora.md
│   │       ├── edificio-praca-central.md
│   │       └── ... (5 arquivos)
│   ├── assets/                   ← imagens dos projetos (otimizadas em build)
│   │   └── projects/
│   │       ├── residencial-aurora/
│   │       │   ├── capa.jpg
│   │       │   ├── galeria-01.jpg
│   │       │   └── ...
│   │       └── ...
│   ├── pages/
│   │   ├── index.astro                    ← Home (/)
│   │   ├── 404.astro
│   │   ├── portfolio/
│   │   │   ├── index.astro                ← /portfolio (grid)
│   │   │   └── [slug].astro               ← /portfolio/projeto-X (via getStaticPaths)
│   │   └── contato/
│   │       └── index.astro                ← /contato
│   ├── layouts/
│   │   ├── BaseLayout.astro               ← Header + Footer + metadata global + Plausible
│   │   └── ProjectLayout.astro            ← layout específico das páginas de projeto
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── Container.astro            ← max-width 1200px wrapper
│   │   ├── home/
│   │   │   ├── Hero.astro
│   │   │   ├── Sobre.astro
│   │   │   ├── PortfolioPreview.astro
│   │   │   ├── Pilares.astro
│   │   │   └── CtaFinal.astro
│   │   ├── portfolio/
│   │   │   ├── ProjectCard.astro
│   │   │   ├── ProjectGrid.astro
│   │   │   ├── ProjectGallery.astro       ← componente único com <script> p/ teclado
│   │   │   └── ProjectFichaTecnica.astro
│   │   ├── contato/
│   │   │   ├── ContactForm.astro          ← <script> client-side p/ submit
│   │   │   └── ContactInfo.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── SectionTitle.astro
│   │       └── Logo.astro
│   ├── data/
│   │   ├── site.ts                        ← e-mail, WhatsApp, redes (constantes globais)
│   │   └── pillars.ts                     ← 3-4 pilares (estáticos)
│   ├── lib/
│   │   ├── seo.ts                         ← geração de metadata + JSON-LD LocalBusiness
│   │   └── form.ts                        ← cliente Web3Forms
│   └── styles/
│       ├── tokens.css                     ← design tokens
│       ├── reset.css
│       └── global.css                     ← imports + estilos base
├── tests/
│   └── form.spec.ts                       ← Playwright smoke test do formulário
├── .lighthouserc.json                     ← Lighthouse CI config
├── .github/
│   └── workflows/
│       └── ci.yml                         ← Lighthouse CI + Playwright em PR
├── .env.example
├── .env                                   ← gitignored
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

## 3. Modelagem de Conteúdo

### 3.1 Schema da collection `projects` (`src/content/config.ts`)

```ts
import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    nome: z.string(),                                  // "Residencial Aurora"
    localizacao: z.string(),                           // "João Pessoa, PB"
    areaTotalM2: z.number().positive(),                // 4200
    tipo: z.string().default('Edificação Multifamiliar Residencial'),
    status: z.enum(['concluido', 'em-andamento']),
    capa: image(),                                     // referência tipada à imagem
    capaAlt: z.string().min(10),                       // alt obrigatório
    galeria: z.array(z.object({
      src: image(),
      alt: z.string().min(10),
    })).min(3).max(8),                                 // PRD §5.3: 3-8 imagens
    unidades: z.number().int().positive().optional(),  // opcional (PRD placeholder)
    ano: z.number().int().min(2000).max(2030).optional(),
    destaque: z.boolean().default(false),              // home exibe os 3 primeiros com destaque=true
    ordem: z.number().int().default(99),               // controla ordem no grid
  }),
});

export const collections = {
  projects: projectsCollection,
};
```

**Vantagens deste modelo:**
- Validação em build: arquivo de projeto com campo faltando quebra o build (erro claro)
- Tipo inferido automaticamente em todas as queries
- `image()` resolve referências de imagem com width/height em build
- Cliente edita um arquivo `.md` e o site atualiza no próximo deploy

### 3.2 Exemplo de arquivo de projeto (`src/content/projects/residencial-aurora.md`)

```yaml
---
nome: Residencial Aurora
localizacao: João Pessoa, PB
areaTotalM2: 4200
tipo: Edificação Multifamiliar Residencial
status: concluido
capa: ../../assets/projects/residencial-aurora/capa.jpg
capaAlt: Fachada noturna do Residencial Aurora vista da praça
galeria:
  - src: ../../assets/projects/residencial-aurora/galeria-01.jpg
    alt: Vista frontal do edifício ao entardecer
  - src: ../../assets/projects/residencial-aurora/galeria-02.jpg
    alt: Detalhe do hall de entrada com pé-direito duplo
  # ...
unidades: 48
ano: 2024
destaque: true
ordem: 1
---

Descrição livre do projeto em Markdown. Aparece na página individual abaixo
da ficha técnica. Cliente pode escrever parágrafos, listas, etc.
```

### 3.3 Constantes globais `src/data/site.ts`

```ts
export const site = {
  nome: "MB Arquitetura",
  email: "contato@mbarquitetura.com.br",      // PLACEHOLDER
  whatsapp: "+5583999999999",                  // PLACEHOLDER, formato internacional
  whatsappDisplay: "(83) 99999-9999",          // PLACEHOLDER, formato exibição
  url: "https://mbarquitetura.com.br",         // PLACEHOLDER
  cidade: "João Pessoa",                       // PLACEHOLDER — usado em LocalBusiness schema
  estado: "PB",
};
```

---

## 4. Especificação por Página

### 4.1 Home (`/`)

**Renderização:** estática.
**Metadata:** `title: "MB Arquitetura — Projetos Multifamiliares com Agilidade e Honestidade"`, description ~155 chars, OG image dedicada.

**Composição:** `BaseLayout` envolvendo `<Hero />`, `<Sobre />`, `<PortfolioPreview />`, `<Pilares />`, `<CtaFinal />`.

**`<PortfolioPreview />`:**
```astro
---
import { getCollection } from 'astro:content';
const destaques = (await getCollection('projects'))
  .filter(p => p.data.destaque)
  .sort((a, b) => a.data.ordem - b.data.ordem)
  .slice(0, 3);
---
```

**Critérios de aceite:**
- LCP < 2.0s em conexão 4G simulada (alvo mais agressivo possível com Astro)
- Headline visível sem scroll em viewport 1366×768
- Header sticky funcionando ao rolar
- Zero JS no bundle inicial exceto Plausible (~1kb gzipped)

### 4.2 Portfólio (`/portfolio`)

**Renderização:** estática.
**Componente principal:** `<ProjectGrid />` consumindo `getCollection('projects')`.

**Layout:** Grid CSS `repeat(auto-fit, minmax(420px, 1fr))` com gap de 32px. Em viewport < 768px colapsa para 1 coluna.

**`<ProjectCard />`:** `<Image />` 4:3 com hover sutil (scale 1.02 + overlay opcional), nome (H3), localização, área (badge).

**Critérios de aceite:**
- Card inteiro clicável (anchor envolvendo o conteúdo)
- Astro `<Image />` gera WebP/AVIF + srcset automaticamente
- Sem CLS visível ao carregar

### 4.3 Página de Projeto (`/portfolio/[slug]`)

**Renderização:** estática via `getStaticPaths()`.

```astro
---
// src/pages/portfolio/[slug].astro
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const projects = await getCollection('projects');
  return projects.map(project => ({
    params: { slug: project.slug },
    props: { project },
  }));
}

const { project } = Astro.props;
const { Content } = await project.render();
---
```

**Layout:**
- Topo: nome do projeto (H1) + breadcrumb
- `<ProjectGallery />` com navegação por teclado (Tab + Setas) — implementada com `<script>` Astro vanilla
- `<ProjectFichaTecnica />` em grid de 2 colunas
- `<Content />` renderiza descrição em Markdown se houver
- CTA final: "Gostou do projeto? Solicite um orçamento" → `/contato`

**Critérios de aceite:**
- 404 customizada se slug inexistente (Astro retorna 404 automaticamente)
- Galeria navegável por teclado
- Cada imagem com `alt` específico (validado pelo schema Zod: `min(10)`)

### 4.4 Fale Conosco (`/contato`)

**Renderização:** estática.

**`<ContactForm />`:** Componente Astro com `<script>` client-side vanilla.
- Submit via `fetch('https://api.web3forms.com/submit', ...)`
- `access_key` lido de `import.meta.env.PUBLIC_WEB3FORMS_KEY`
- Honeypot field `botcheck` (oculto via CSS)
- `subject` pré-preenchido: `"Novo contato pelo site - MB Arquitetura"`
- Estados: idle → submitting (botão disabled + spinner) → success → error
- Validação HTML5 nativa + JS para mín. 20 chars na mensagem

**`<ContactInfo />`:**
- WhatsApp como `https://wa.me/{site.whatsapp}` (target _blank, rel noopener)
- E-mail como `mailto:{site.email}`

**Critérios de aceite:**
- Submit funciona com JS habilitado (público B2B em desktop — decisão consciente)
- Mensagem de sucesso visível por pelo menos 8 segundos
- Em erro de rede, fallback com WhatsApp em destaque
- **Smoke test E2E (Playwright):** preenche o form, intercepta o POST para Web3Forms, valida estado de sucesso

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
@media (min-width: 768px)  { /* tablet */ }
@media (min-width: 1024px) { /* laptop */ }
@media (min-width: 1200px) { /* desktop */ }
```

### 5.3 Estilização em componentes Astro

Astro provê `<style>` escoped por padrão:

```astro
---
// Button.astro
interface Props { variant?: 'primary' | 'secondary' | 'ghost'; }
const { variant = 'primary' } = Astro.props;
---
<button class={`btn btn--${variant}`}>
  <slot />
</button>

<style>
  .btn { /* estilos escopados automaticamente */ }
</style>
```

Para estilos globais, importar `src/styles/global.css` em `BaseLayout.astro`.

---

## 6. SEO e Metadata

### 6.1 Por página

`BaseLayout.astro` recebe props `{ title, description, ogImage, canonical }` e renderiza:
- `<title>` específico
- `<meta name="description">` 140-160 chars
- Open Graph (title, description, images, type, locale: pt_BR)
- Twitter card (summary_large_image)
- `<link rel="canonical">`

### 6.2 Globais

- Atributo `lang="pt-BR"` no `<html>`
- JSON-LD `LocalBusiness` (subtipo `ProfessionalService`) no `<head>` — mais apropriado que `Organization` puro para SEO local de escritório de arquitetura regional

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "MB Arquitetura",
  "description": "Escritório de arquitetura especializado em projetos multifamiliares",
  "url": "https://mbarquitetura.com.br",
  "logo": "https://mbarquitetura.com.br/logo/logo.svg",
  "telephone": "+5583999999999",
  "email": "contato@mbarquitetura.com.br",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "João Pessoa",
    "addressRegion": "PB",
    "addressCountry": "BR"
  },
  "areaServed": "BR"
}
```

### 6.3 Sitemap e Robots

- `@astrojs/sitemap` integration → gera `sitemap-index.xml` automático em build
- `public/robots.txt`:
  ```
  User-agent: *
  Allow: /
  Sitemap: https://mbarquitetura.com.br/sitemap-index.xml
  ```

---

## 7. Acessibilidade (PRD §7.4)

| Critério | Implementação |
|---|---|
| Contraste AA (WCAG 2.1) | `#1B3A5C` sobre `#FFFFFF` = ratio 11.2 ✅. `#6B7280` sobre branco = 4.83 ✅ |
| Alt em imagens | Schema Zod obriga `min(10)` chars no alt. Build falha se vazio |
| Navegação por teclado | Skip-link "Ir para conteúdo" no início. Focus visible em todos interativos |
| Estrutura semântica | 1 `<h1>` por página, `<main>`, `<nav>`, `<footer>`, `<section>` com aria-labelledby |
| Forms acessíveis | `<label>` associado, erros com `aria-live="polite"` |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` desabilita transições não essenciais |
| Auditoria contínua | Lighthouse CI em todo PR + axe-core dentro do Playwright smoke test |

---

## 8. Performance (PRD §7.3)

| Item | Alvo | Como atingir |
|---|---|---|
| LCP | < 2.0s | Hero image com `loading="eager"` + `fetchpriority="high"`, fontes self-hosted via `@fontsource` |
| CLS | < 0.05 | `<Image />` do Astro define width/height automaticamente, `font-display: swap` |
| INP | < 100ms | Bundle JS quase zero — não há hidratação para travar a thread |
| Bundle JS por página | < 10kb gzipped (exceto Plausible) | Astro envia zero JS por padrão; `<script>` só onde necessário |
| Imagens | WebP/AVIF, srcset | `<Image />` faz tudo em build via sharp |
| Lighthouse CI threshold | Performance ≥ 95, A11y ≥ 95, SEO ≥ 95 | Falha PR se cair abaixo |

---

## 9. Variáveis de Ambiente

**`.env.example`** (versionado):

```
PUBLIC_WEB3FORMS_KEY=                              # access key Web3Forms (público — validado por origem)
PUBLIC_SITE_URL=https://mbarquitetura.com.br
PUBLIC_PLAUSIBLE_DOMAIN=mbarquitetura.com.br       # domínio cadastrado no Plausible
```

No Astro, variáveis prefixadas com `PUBLIC_` ficam disponíveis no client. Nenhuma delas é segredo de fato — `PUBLIC_WEB3FORMS_KEY` é validada por domínio no dashboard da Web3Forms; Plausible domain é público por natureza.

---

## 10. Analytics — Plausible

### 10.1 Setup

1. Conta Plausible Cloud cadastrada com o domínio `mbarquitetura.com.br`
2. Snippet inserido no `<head>` via `BaseLayout.astro`:
   ```html
   <script defer data-domain={import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN}
           src="https://plausible.io/js/script.outbound-links.js"></script>
   ```
3. Goal customizado configurado: **"Form Submit Success"** — disparado via `plausible('Form Submit Success')` no callback de sucesso do ContactForm

### 10.2 Métricas que vamos acompanhar

- Pageviews totais e por página
- Top fontes de tráfego (Google, LinkedIn direto, etc.)
- Taxa de conversão do formulário (Form Submit Success ÷ Pageviews de `/contato`)
- Cliques em outbound links (WhatsApp em particular — outro indicador de conversão)
- Dispositivo (desktop/mobile/tablet) e browser

### 10.3 Compliance LGPD

Plausible não usa cookies nem armazena dados pessoais. IP é processado em memória apenas para gerar hash diário anônimo, nunca persistido. **Não requer banner de consentimento** — auditado contra GDPR/CCPA/PECR.

---

## 11. Pipeline de Deploy

1. Push em `main` → Vercel detecta → roda `npm run build` → publica `dist/`
2. Preview deploys para cada PR
3. Variáveis de ambiente configuradas no dashboard Vercel
4. Domínio customizado apontado via DNS (CNAME para `cname.vercel-dns.com`)
5. Headers de segurança em `astro.config.mjs` (via integration ou middleware):
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains`

---

## 12. CI/CD e Qualidade Contínua

### 12.1 GitHub Actions (`.github/workflows/ci.yml`)

Roda em todo PR:
1. **Build check:** `npm run build` precisa concluir sem erros nem warnings
2. **TypeScript:** `astro check` (equivalente a `tsc --noEmit` para Astro)
3. **Lighthouse CI:** roda contra preview deploy da Vercel, valida thresholds (Perf ≥ 95, A11y ≥ 95, SEO ≥ 95, Best Practices ≥ 90)
4. **Playwright smoke test:** valida fluxo do formulário ponta-a-ponta

### 12.2 Critério de merge

PR só pode ser mergeado em `main` se:
- Todos os checks acima passaram
- Pelo menos 1 revisão (mesmo que seja autoaprovação consciente — força revisar o próprio diff antes do merge)
- Preview deploy da Vercel acessível e validado visualmente

---

## 13. Fora do Escopo (reafirma PRD §9)

- Sem CMS / painel admin na v1 (Content Collections em Markdown já prepara o terreno para Decap CMS na v2)
- Sem chat widget
- Sem versão em outro idioma
- Sem animações complexas (Framer Motion etc.)

---

## 14. Riscos e Bloqueadores

| Risco | Impacto | Mitigação |
|---|---|---|
| Conteúdo pendente (PRD §10) | Bloqueia páginas individuais e Sobre | Listar no RoadMap como Fase 0 — pré-requisito |
| Logo ainda não existe | Bloqueia Header | Wordmark provisório em `<span>` durante dev; troca quando SVG chegar |
| Web3Forms quota | Estouro de 250/mês degrada UX | Monitorar dashboard; em risco, migrar para plano pago ($9/mês) |
| Web3Forms domain validation em dev | Form não envia em localhost | Cadastrar `localhost:4321` como origem permitida no Plausible dashboard durante dev |
| Imagens originais pesadas (renders) | Repo Git incha | NÃO commitar PSDs/originais. Manter em Google Drive compartilhado com cliente; só JPG otimizado vai pro repo |
| Cliente quer editar projetos sozinho na v1 | Curva de aprendizado em Markdown + Git | Documentar fluxo em `docs/como-editar-projetos.md`; alternativa: instalar Decap CMS na v1.1 |

---

## 15. Critérios Globais de Aceite (Go-Live)

- [ ] Lighthouse Performance ≥ 95, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 90 (mobile e desktop)
- [ ] Playwright smoke test do form passando em CI
- [ ] Formulário entrega e-mail real em endereço de teste
- [ ] Todos os 5 projetos com dados reais (nome, localização, área, status, galeria)
- [ ] HTTPS ativo no domínio final
- [ ] sitemap-index.xml acessível e válido
- [ ] OG image renderiza corretamente em preview do WhatsApp e LinkedIn
- [ ] Plausible recebendo eventos e meta "Form Submit Success" configurada
- [ ] Testado em Chrome, Safari, Firefox (desktop e mobile iOS/Android)
- [ ] Sem console errors em produção

---

*SDD v2.0 derivado do PRD v1.0. Revisar com cliente antes de iniciar implementação.*
