# RoadMap — Site Institucional MB Arquitetura

**Versão:** 2.0
**Data:** 2026-05-21
**Documentos relacionados:** [PRD](./docs/PRD_MB_Arquitetura.md) · [SDD](./SDD.md)

> **Changelog v2.0:** Stack migrada de Next.js para Astro (ver SDD §1). Lighthouse CI + Playwright smoke test antecipados para a Fase 3. Plausible Analytics adicionado na Fase 10.

---

## Como ler este roadmap

Cada etapa contém:
- **Objetivo** — o que será entregue
- **Tarefas** — checklist concreto
- **Complexidade** — Baixa / Média / Alta (esforço cognitivo, não tempo)
- **Modelo recomendado** — Haiku, Sonnet ou Opus, com justificativa
- **Dependências** — etapas que precisam estar concluídas antes

### Critério para escolha de modelo

| Modelo | Quando usar |
|---|---|
| **Haiku 4.5** | Tarefas mecânicas: scaffolding, boilerplate, renomeações, edições pontuais com instrução clara, geração de listas/dados estruturados, formatação |
| **Sonnet 4.6** | Maior parte do desenvolvimento: implementar componentes, integrar APIs, escrever CSS, debugar erros comuns, refatorar trechos médios |
| **Opus 4.7** | Decisões arquiteturais, design system do zero, debugging difícil, otimização de performance/acessibilidade, revisão crítica, code review profundo |

> Regra prática: comece com o **mais barato que resolve**. Se o resultado vier raso ou errado em 2 tentativas, escale para o próximo nível.

---

## Fase 0 — Pré-Desenvolvimento (Bloqueadores de Conteúdo)

**Objetivo:** Resolver todos os placeholders do PRD §10 antes de escrever uma linha de código.

**Tarefas (responsabilidade do cliente):**
- [ ] Definir nome final do CTA principal ("Solicitar Orçamento"?)
- [ ] Entregar logo em SVG (versão clara e escura)
- [ ] Confirmar e-mail institucional
- [ ] Confirmar número de WhatsApp (formato internacional e exibição)
- [ ] Definir nomes genéricos dos 5 projetos
- [ ] Entregar dados técnicos de cada projeto (área, localização, status, ano opcional, unidades opcional)
- [ ] Entregar textos da seção "Sobre" e Hero (headline + subheadline)
- [ ] Contratar domínio
- [ ] Cadastrar conta Web3Forms e gerar access key
- [ ] Cadastrar conta Plausible Cloud com o domínio
- [ ] Decidir se endereço físico será exibido na página de contato
- [ ] Entregar imagens otimizadas dos projetos (renders) com alt-text sugerido
- [ ] Confirmar cidade/estado para schema LocalBusiness

**Complexidade:** N/A — coordenação, não desenvolvimento.
**Modelo recomendado:** **Haiku 4.5** para gerar checklists/templates de briefing. **Sonnet 4.6** para refinar copy entregue pelo cliente.
**Dependências:** Nenhuma. Começa imediatamente após aprovação do SDD.

> ⚠️ **Saída desta fase desbloqueia toda Fase 4 em diante.**

---

## ✅ Fase 1 — Setup do Projeto — *Concluída em 2026-05-21*

**Objetivo:** Projeto Astro inicializado, integrations configuradas, ambiente de dev rodando, deploy Vercel automático no push.

**Tarefas:**
- [x] Instalar Astro 6 com template minimal e TypeScript strict
- [x] Adicionar integrations: `@astrojs/vercel` e `@astrojs/sitemap`
- [x] Instalar fontes: `@fontsource/playfair-display` e `@fontsource/inter`
- [x] Configurar `astro.config.mjs` (site URL, integrations, adapter Vercel)
- [x] Configurar `tsconfig.json` strict
- [x] Criar estrutura de pastas conforme SDD §2
- [x] `.env.example` versionado, `.gitignore` atualizado para `.env`
- [x] Conectar Vercel ao repositório — GitHub integration ativa
- [x] Validar primeiro deploy automático — `mb-arquitetura.vercel.app` no ar ✓

**Complexidade:** Baixa — comandos `astro add` resolvem 90% do setup.
**Modelo recomendado:** **Haiku 4.5** — scaffolding canônico.
**Dependências:** Nenhuma.

---

## ✅ Fase 2 — Design System Base — *Concluída em 2026-05-21*

**Objetivo:** Tokens, fontes, reset, componentes UI primitivos (`Button`, `Container`, `SectionTitle`, `Logo`) prontos.

**Tarefas:**
- [x] Criar `src/styles/tokens.css` com variáveis do SDD §5.1
- [x] Criar `src/styles/reset.css` (modern CSS reset + prefers-reduced-motion)
- [x] Criar `src/styles/global.css` importando reset + tokens + fontes
- [x] Criar `BaseLayout.astro` com head completo (OG, Twitter Card, Plausible, canonical, skip-link)
- [x] Implementar `<Button />` com variantes `primary | secondary | ghost`
- [x] Implementar `<Container />` responsivo
- [x] Implementar `<SectionTitle />` (eyebrow + h2 + sub)
- [x] Implementar `<Logo />` (wordmark provisório — aguarda SVG do cliente)
- [ ] Validar contraste com axe ou WebAIM contrast checker *(pendente — tokens já atendem WCAG AA conforme SDD §7)*
- [x] Criar página `/dev-system` com showcase completo (cores, tipografia, espaçamento, componentes)
- [x] Adicionar `/dev-system` ao `robots.txt`

**Complexidade:** Média — decisões visuais que reverberam em todo o projeto.
**Modelo recomendado:** **Sonnet 4.6**. Para refinamento visual editorial mais sofisticado (microespaçamento, ritmo tipográfico), invocar a skill **emil-design-eng** ou **impeccable** em cima do output.
**Dependências:** Fase 1.

---

## ✅ Fase 3 — Layout Global + Infraestrutura de QA — *Concluída em 2026-05-22*

**Objetivo:** Header fixo, Footer, 404, BaseLayout aplicado em todas as rotas + Lighthouse CI e Playwright smoke test rodando.

**Tarefas (Layout):**
- [x] `<Header />` com logo + nav + CTA "Solicitar Orçamento" + hamburger drawer mobile
- [x] Estado scrolled (background opaco após 80px via IntersectionObserver + scroll event)
- [x] `<Footer />` com logo, nav, WhatsApp, e-mail, copyright e localização
- [x] `BaseLayout.astro` atualizado com Header + Footer + skip-link
- [x] `src/pages/404.astro` com CTAs para Home e Portfólio
- [x] Skip-link de acessibilidade no início do `<body>` *(feito na Fase 2)*

**Tarefas (CI/QA):**
- [x] `.github/workflows/ci.yml` com jobs: build+check, Lighthouse CI, Playwright
- [x] Lighthouse CI com `@lhci/cli` via `lhci autorun`
- [x] `.lighthouserc.json` com thresholds (Perf ≥ 95, A11y ≥ 95, SEO ≥ 95, Best Practices ≥ 90)
- [x] Playwright instalado (`@playwright/test`) e `playwright.config.ts` criado
- [x] `src/data/site.ts` com constantes globais (email, WhatsApp, nav, cidade)
- [ ] Configurar branch protection em `main` *(pendente — configurar em GitHub → Settings → Branches)*

**Complexidade:** Média-Alta — drawer mobile + estado scroll + CI setup em uma fase. CI sobe a complexidade.
**Modelo recomendado:** **Sonnet 4.6** para Layout. **Opus 4.7** para o setup de CI/CD se houver dificuldade configurando Lighthouse CI contra preview deploys da Vercel.
**Dependências:** Fase 2.

---

## ✅ Fase 4 — Página Home — *Concluída em 2026-05-22*

**Objetivo:** Home completa com todas as seções do PRD §5.1.

**Tarefas:**
- [x] `<Hero />` com headline H1, subheadline, CTA duplo *(fundo provisório — substituir por `<Image />` quando foto real chegar)*
- [x] `<Sobre />` 2 colunas (texto + placeholder de imagem) *(conteúdo provisório)*
- [x] `<PortfolioPreview />` consumindo `getCollection('projects')` filtrando `destaque: true` *(placeholder visual enquanto projetos não chegam)*
- [x] `<Pilares />` consumindo `src/data/pillars.ts` *(conteúdo provisório — 4 pilares)*
- [x] `<CtaFinal />` com link para `/contato`
- [x] Metadata da página (title, description)
- [ ] Validar LCP < 2.0s no Lighthouse *(pendente — executar na Fase 8)*

**Complexidade:** Média — várias seções, mas cada uma direta. Hero requer cuidado com LCP.
**Modelo recomendado:** **Sonnet 4.6**. **Opus 4.7** para revisão final de tipografia/ritmo se resultado parecer genérico.
**Dependências:** Fases 2, 3, e Fase 0 (textos do Hero e Sobre).

---

## ✅ Fase 5 — Portfólio (Listagem + Páginas Dinâmicas) — *Concluída em 2026-05-22*

**Objetivo:** `/portfolio` com grid dos 5 projetos + 5 páginas individuais geradas estaticamente via Content Collections.

**Tarefas:**
- [x] Criar `src/content.config.ts` com schema Zod completo (Astro 6 format com glob loader)
- [x] Criar 5 arquivos `.md` em `src/content/projects/` com conteúdo provisório temático
- [x] Criar imagens SVG placeholder em `public/images/projects/` (24 SVGs — capa + galeria por projeto)
- [x] Implementar `<ProjectCard />`
- [x] Implementar `<ProjectGrid />` responsivo
- [x] Implementar página `/portfolio/index.astro` listando todos
- [x] Implementar `src/pages/portfolio/[slug].astro` com `getStaticPaths()`
- [x] Implementar `<ProjectGallery />` com navegação por teclado (Tab + Setas, fechar com Esc, focus trap)
- [x] Implementar `<ProjectFichaTecnica />` em grid
- [x] Renderizar `<Content />` (Markdown do projeto via `render()` do astro:content)
- [x] Breadcrumb na página individual
- [x] CTA final na página individual linkando para `/contato`
- [x] Metadata dinâmica por projeto (title, description, ogImage)
- [ ] Substituir imagens SVG por fotos reais quando cliente entregar *(pendente — Fase 0)*

**Complexidade:** Alta — galeria com acessibilidade por teclado + Content Collections + metadata dinâmica.
**Modelo recomendado:** **Sonnet 4.6** para a maior parte. **Opus 4.7** especificamente para a `<ProjectGallery />` se quisermos uma implementação polida com transições suaves, suporte completo a teclado, e snap-scroll bem afinado.
**Dependências:** Fases 2, 3, e Fase 0 (dados + imagens dos 5 projetos).

---

## ✅ Fase 6 — Página Contato + Formulário — *Concluída em 2026-05-22*

**Objetivo:** `/contato` com formulário funcional integrado ao Web3Forms entregando e-mail real + Plausible goal disparado.

**Tarefas:**
- [x] Implementar `<ContactForm />` com estados idle/submitting/success/error
- [x] Integrar Web3Forms via fetch em `<script>` Astro
- [x] Honeypot anti-spam (`_honey` field oculto)
- [x] Validação client-side (e-mail, min 2 chars nome, min 20 chars mensagem)
- [x] Mensagens de erro acessíveis (aria-live="polite" por campo, aria-live="assertive" global)
- [x] Implementar `<ContactInfo />` (WhatsApp wa.me + mailto + localização)
- [ ] Configurar `PUBLIC_WEB3FORMS_KEY` no Vercel *(pendente — fazer em Settings → Env Vars)*
- [x] Disparar evento `plausible('Form Submit Success')` no callback de sucesso
- [ ] Teste manual end-to-end: enviar form de produção e confirmar e-mail recebido *(pendente — validar após deploy)*
- [x] **Playwright smoke tests** (`tests/form.spec.ts`) — 4 testes: carregamento, validação, sucesso (POST mock), reset
- [x] Metadata da página (title, description)
- [x] Fix: `[hidden] { display: none !important }` no reset.css (CSS de componente sobrescrevia o atributo)

**Complexidade:** Média — integração simples, mas UX de erros + smoke test merecem cuidado.
**Modelo recomendado:** **Sonnet 4.6** para implementação + teste.
**Dependências:** Fases 2, 3, e Fase 0 (e-mail, WhatsApp, Web3Forms key, Plausible cadastrado).

---

## ✅ Fase 7 — SEO, Sitemap e Metadata — *Concluída em 2026-05-22*

**Objetivo:** Site indexável corretamente, com preview decente em redes sociais.

**Tarefas:**
- [x] Implementar `src/lib/seo.ts` (helper com tipos, defaults, `buildTitle()` e `buildLocalBusinessSchema()`)
- [x] Aplicar metadata em todas as páginas (todas já tinham; 404 recebeu `noindex`; Home recebeu OG específico)
- [x] Criar OG image (1200×630) para Home (`og-home.svg`) e genérica (`og-default.svg`) com grid blueprint e tipografia de marca
- [x] `@astrojs/sitemap` configurado em `astro.config.mjs` — gera `sitemap-index.xml` na build *(validar URL em produção)*
- [x] `public/robots.txt` já existia desde Fase 2 — correto (`Disallow: /dev-system`, sitemap apontado)
- [x] Adicionar JSON-LD `ProfessionalService` + `LocalBusiness` no BaseLayout via `buildLocalBusinessSchema()`
- [ ] Validar com Rich Results Test do Google *(pendente — fazer após deploy com domínio definitivo)*
- [ ] Validar OG preview em opengraph.dev ou metatags.io *(pendente — fazer após deploy)*

**Complexidade:** Média — várias peças, cada uma mecânica.
**Modelo recomendado:** **Sonnet 4.6**. **Haiku 4.5** se já houver template e for só preencher por página.
**Dependências:** Fases 4, 5, 6.

---

## Fase 8 — Performance, Imagens e Otimização

**Objetivo:** Lighthouse ≥ 95 em todas as categorias relevantes, bundle enxuto.

**Tarefas:**
- [ ] Auditar uso do `<Image />` em todas as instâncias (priority correto, sizes, formats)
- [ ] Validar dimensões e qualidade visual após compressão sharp
- [ ] Rodar Lighthouse mobile + desktop em todas as páginas, corrigir gaps
- [ ] Analisar bundle final com `astro build --verbose`, remover deps não usadas
- [ ] Configurar headers de cache via `astro.config.mjs` ou Vercel `vercel.json`
- [ ] Validar Core Web Vitals em PageSpeed Insights com URL de produção
- [ ] Subir threshold do Lighthouse CI se a margem permitir

**Complexidade:** Alta — debugging de performance é não-linear. Com Astro a barra inicial é mais alta, mas refinar de 92 para 98 ainda exige raciocínio.
**Modelo recomendado:** **Opus 4.7** — diagnóstico fino é onde modelos menores caem na sugestão genérica.
**Dependências:** Fases 4-7.

---

## Fase 9 — Acessibilidade e QA Cross-Browser

**Objetivo:** Site aprovado em WCAG 2.1 AA, navegável por teclado, testado em browsers/devices reais.

**Tarefas:**
- [ ] Auditoria com axe DevTools em todas as páginas (complementa o que CI já valida)
- [ ] Teste manual com teclado puro (Tab, Enter, Esc) em todas as interações
- [ ] Teste com leitor de tela (NVDA no Windows, VoiceOver no macOS)
- [ ] Testar em Chrome, Firefox, Safari (desktop)
- [ ] Testar em iOS Safari e Android Chrome
- [ ] Validar contraste em todos os pares texto/fundo
- [ ] Validar `prefers-reduced-motion`
- [ ] Corrigir gaps identificados

> ⚠️ **Nota v2.0:** A maior parte das regressões de a11y já foi capturada pelo Lighthouse CI ao longo das fases 3-8. Esta fase é **validação humana final** com ferramentas assistivas reais — coisa que máquina não pega.

**Complexidade:** Alta — requer raciocínio sobre comportamento real de usuários e ferramentas assistivas.
**Modelo recomendado:** **Opus 4.7** para auditoria e correções de fundo. **Sonnet 4.6** para corrigir apontamentos já diagnosticados.
**Dependências:** Fase 8.

---

## Fase 10 — Deploy de Produção e Go-Live

**Objetivo:** Site no ar no domínio definitivo, formulário funcionando em produção, indexação no Google.

> **Decisão registrada:** Plausible Analytics foi adiado — será ativado apenas quando o cliente decidir que analytics é necessário. Não bloqueia o go-live. Ver Fase 11 para detalhes.

**Tarefas:**
- [ ] Configurar variáveis de ambiente no Vercel *(Settings → Environment Variables)*:
  - `PUBLIC_WEB3FORMS_KEY` — valor em `.env` local *(bloqueador do formulário em produção)*
  - `PUBLIC_SITE_URL` — `https://mbarquitetura.com.br` após domínio contratado
  - `PUBLIC_PLAUSIBLE_DOMAIN` — deixar vazio por ora
- [ ] Acionar redeploy após salvar as env vars *(Vercel → Deployments → Redeploy)*
- [ ] Validar formulário em produção: enviar mensagem de teste e confirmar chegada no e-mail
- [ ] *(Aguarda cliente)* Contratar domínio `mbarquitetura.com.br` em registro.br (~R$ 40/ano)
- [ ] Apontar DNS do domínio para Vercel (CNAME → `cname.vercel-dns.com`)
- [ ] Adicionar domínio no Vercel: *Settings → Domains → Add Domain*
- [ ] Validar HTTPS ativo e certificado emitido (automático pelo Vercel/Let's Encrypt)
- [ ] Configurar redirecionamento `www` ↔ não-www no Vercel
- [ ] Atualizar `PUBLIC_SITE_URL` no Vercel para o domínio definitivo + redeploy
- [ ] Validar `sitemap-index.xml` acessível em `mbarquitetura.com.br/sitemap-index.xml`
- [ ] Submeter sitemap ao Google Search Console
- [ ] Smoke test final em todas as páginas no domínio definitivo
- [ ] Checklist de aceite global do SDD §15

**Complexidade:** Baixa-Média — sequência de passos; o difícil é não pular nada.
**Modelo recomendado:** **Sonnet 4.6** para acompanhar o processo.
**Dependências:** Fases 1-9.

---

## Fase 11 — Pós-Go-Live (v1.1 — opcional)

**Sugestões fora do escopo da v1:**
- **Plausible Analytics** — analytics privacy-friendly sem banner LGPD. Ativar quando o cliente quiser medir tráfego/conversões. Setup: cadastro em plausible.io ($9/mês), adicionar `PUBLIC_PLAUSIBLE_DOMAIN` nas env vars da Vercel, descomentar snippet no `BaseLayout.astro`
- Decap CMS para o cliente editar projetos visualmente (Content Collections já está pronta — instalar é trivial)
- OG image gerada dinamicamente por projeto via `@vercel/og`
- Página `/sobre` dedicada
- Blog/Insights
- Integração com CRM (HubSpot, Pipedrive) recebendo leads do form
- A/B test de headlines do Hero
- View Transitions API (transições suaves entre páginas — uma linha no Astro)

**Complexidade:** Variável.
**Modelo recomendado:** Depende da iniciativa.

---

## Resumo executivo — Tabela de Etapas

| Fase | Etapa | Complexidade | Modelo | Bloqueia? | Status |
|---|---|---|---|---|---|
| 0 | Pré-desenvolvimento (conteúdo) | N/A | Haiku/Sonnet (apoio) | Sim | 🔄 Em andamento |
| 1 | Setup do projeto Astro | Baixa | **Haiku 4.5** | Não | ✅ Concluída |
| 2 | Design System base | Média | **Sonnet 4.6** | Sim | ✅ Concluída |
| 3 | Layout global + CI/QA | Média-Alta | **Sonnet 4.6** (CI com **Opus** se travar) | Sim | ✅ Concluída |
| 4 | Página Home | Média | **Sonnet 4.6** (+ Opus revisão) | Não | ✅ Concluída |
| 5 | Portfólio + Content Collections | Alta | **Sonnet 4.6** (Galeria com **Opus 4.7**) | Não | ✅ Concluída |
| 6 | Contato + form + smoke test | Média | **Sonnet 4.6** | Não | ✅ Concluída |
| 7 | SEO + Sitemap | Média | **Sonnet 4.6** | Não | ⬜ Pendente |
| 8 | Performance | Alta | **Opus 4.7** | Sim | ⬜ Pendente |
| 9 | A11y + QA cross-browser | Alta | **Opus 4.7** | Sim | ⬜ Pendente |
| 10 | Deploy + Plausible + go-live | Baixa-Média | **Sonnet 4.6** | — | ⬜ Pendente |
| 11 | Pós-go-live (v1.1) | Variável | Variável | — | ⬜ Pendente |

---

## Caminho crítico sugerido

```
Fase 0 ─────────────────────────────────┐
                                        │
Fase 1 → Fase 2 → Fase 3 ───────────┬───┴──→ Fase 4 ┐
                                    │                ├──→ Fase 7 → Fase 8 → Fase 9 → Fase 10
                                    ├──→ Fase 5 ────┤
                                    └──→ Fase 6 ────┘
```

Fases 4, 5 e 6 podem rodar em paralelo desde que Fases 1-3 estejam fechadas.

---

*RoadMap v2.0 derivado do SDD v2.0. Atualizar conforme decisões mudam.*
