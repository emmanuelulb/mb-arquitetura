# RoadMap — Site Institucional MB Arquitetura

**Versão:** 1.0
**Data:** 2026-05-21
**Documentos relacionados:** [PRD](./docs/PRD_MB_Arquitetura.md) · [SDD](./SDD.md)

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

**Tarefas (responsabilidade do cliente, não do dev):**
- [ ] Definir nome final do CTA principal ("Solicitar Orçamento"?)
- [ ] Entregar logo em SVG (versão clara e escura)
- [ ] Confirmar e-mail institucional
- [ ] Confirmar número de WhatsApp (formato internacional e exibição)
- [ ] Definir nomes genéricos dos 5 projetos
- [ ] Entregar dados técnicos de cada projeto (área, localização, status, ano opcional, unidades opcional)
- [ ] Entregar textos da seção "Sobre" e Hero (headline + subheadline)
- [ ] Contratar domínio
- [ ] Cadastrar conta Web3Forms e gerar access key
- [ ] Decidir se endereço físico será exibido na página de contato
- [ ] Entregar imagens otimizadas dos projetos (renders) com alt-text sugerido

**Complexidade:** N/A — esta fase é coordenação, não desenvolvimento.
**Modelo recomendado:** **Haiku 4.5** se precisar gerar checklists/templates de briefing para o cliente. **Sonnet 4.6** se precisar revisar e refinar copy entregue pelo cliente.
**Dependências:** Nenhuma. Esta fase começa imediatamente após aprovação do SDD.

> ⚠️ **Saída desta fase desbloqueia toda Fase 4 em diante.** Sem isso, o site fica em mock e não vai pra produção.

---

## Fase 1 — Setup do Projeto

**Objetivo:** Projeto Next.js inicializado, dependências instaladas, repositório versionado, ambiente de dev rodando.

**Tarefas:**
- [ ] `npx create-next-app@latest` com flags: `--ts --app --no-tailwind --no-src-dir false --import-alias "@/*"`
- [ ] Configurar `next.config.mjs` com `output: 'export'`
- [ ] Configurar `tsconfig.json` com paths
- [ ] Criar estrutura de pastas conforme SDD §2
- [ ] Adicionar `.gitignore`, `.env.example`, `README.md` mínimo
- [ ] Init git, primeiro commit
- [ ] Criar repositório remoto (GitHub) e push
- [ ] Conectar Vercel ao repositório (deploy automático já no primeiro push)

**Complexidade:** Baixa — passos bem documentados, sem decisões abertas.
**Modelo recomendado:** **Haiku 4.5** — scaffolding é o caso de uso canônico do Haiku.
**Dependências:** Nenhuma (pode rodar em paralelo com Fase 0).

---

## Fase 2 — Design System Base

**Objetivo:** Tokens, fontes, reset, componentes UI primitivos (`Button`, `Container`, `SectionTitle`) prontos.

**Tarefas:**
- [ ] Criar `src/styles/tokens.css` com variáveis do SDD §5.1
- [ ] Criar `src/styles/reset.css` (modern CSS reset)
- [ ] Importar fontes via `next/font` em `app/layout.tsx`
- [ ] Implementar `<Button />` com variantes primary/secondary/ghost
- [ ] Implementar `<Container />` responsivo
- [ ] Implementar `<SectionTitle />` (eyebrow + h2 + sub)
- [ ] Implementar `<Link />` wrapper
- [ ] Validar contraste de cores com ferramenta (axe ou WebAIM contrast checker)
- [ ] Criar página `/_dev/design-system` (não publicada) para visualizar componentes

**Complexidade:** Média — decisões visuais que reverberam em todo o projeto.
**Modelo recomendado:** **Sonnet 4.6** — CSS de qualidade com tokens bem estruturados está dentro da zona Sonnet. Se quiser refinamento visual editorial mais sofisticado (microespaçamento, ritmo tipográfico), invocar a skill **emil-design-eng** ou **impeccable** em cima do output do Sonnet.
**Dependências:** Fase 1.

---

## Fase 3 — Layout Global (Header + Footer)

**Objetivo:** Header fixo com logo + nav, Footer com contatos, layout aplicado em todas as rotas.

**Tarefas:**
- [ ] Implementar `<Header />` com:
  - Logo (SVG real se já entregue, wordmark provisório se não)
  - Nav: Home, Portfólio, Fale Conosco
  - CTA "Solicitar Orçamento" (desktop)
  - Menu mobile (hamburger → drawer)
  - Estado scrolled (background opaco após 80px de scroll)
- [ ] Implementar `<Footer />` com:
  - Logo
  - Links de nav
  - Contato (WhatsApp + e-mail)
  - Copyright + ano dinâmico
- [ ] Inserir em `app/layout.tsx`
- [ ] Skip-link de acessibilidade
- [ ] Implementar `not-found.tsx` (404 customizada)

**Complexidade:** Média — menu mobile responsivo e estado de scroll requerem atenção.
**Modelo recomendado:** **Sonnet 4.6** — componentes de UI com estado leve. Se animação do drawer precisar refinamento, **Sonnet** com referência da skill **emil-design-eng**.
**Dependências:** Fase 2.

---

## Fase 4 — Página Home

**Objetivo:** Home completa, com todas as seções do PRD §5.1, dados reais ou placeholders aprovados.

**Tarefas:**
- [ ] `<Hero />` com imagem priority, headline H1, CTA
- [ ] `<Sobre />` 2 colunas (texto + foto)
- [ ] `<PortfolioPreview />` consumindo `data/projects.ts` (3 primeiros)
- [ ] `<Pilares />` consumindo `data/pillars.ts`
- [ ] `<CtaFinal />` com link para `/contato`
- [ ] Metadata específica da página
- [ ] Validar LCP < 2.5s no Lighthouse

**Complexidade:** Média — várias seções, mas cada uma é direta. Hero precisa de cuidado com LCP.
**Modelo recomendado:** **Sonnet 4.6** para implementação. **Opus 4.7** para revisão final de tipografia/ritmo se o resultado parecer "AI-default" (genérico).
**Dependências:** Fase 2, Fase 3, e Fase 0 (textos do Hero e Sobre).

---

## Fase 5 — Portfólio (Listagem + Páginas Dinâmicas)

**Objetivo:** `/portfolio` exibindo grid dos 5 projetos + 5 páginas individuais geradas estaticamente.

**Tarefas:**
- [ ] Popular `src/data/projects.ts` com os 5 projetos (dados reais da Fase 0)
- [ ] Implementar `<ProjectCard />`
- [ ] Implementar `<ProjectGrid />` responsivo
- [ ] Implementar página `/portfolio` consumindo a lista
- [ ] Implementar `generateStaticParams()` em `[slug]/page.tsx`
- [ ] Implementar `<ProjectGallery />` com navegação por teclado e snap em mobile
- [ ] Implementar `<ProjectFichaTecnica />` em grid
- [ ] Breadcrumb na página individual
- [ ] CTA final na página individual linkando para `/contato`
- [ ] Metadata dinâmica por projeto (`generateMetadata`)
- [ ] Tratamento de slug inexistente (`notFound()`)

**Complexidade:** Alta — galeria com acessibilidade por teclado + geração estática + metadata dinâmica em paralelo.
**Modelo recomendado:** **Sonnet 4.6** para a maior parte. **Opus 4.7** especificamente para a `<ProjectGallery />` se quisermos uma implementação polida com transições suaves, suporte a teclado completo e snap-scroll bem afinado. Galerias parecem simples mas viram um ponto de drift fácil.
**Dependências:** Fase 2, Fase 3, e Fase 0 (dados dos 5 projetos + imagens).

---

## Fase 6 — Página Contato + Formulário

**Objetivo:** `/contato` com formulário funcional integrado ao Web3Forms entregando e-mail real.

**Tarefas:**
- [ ] Implementar `<ContactForm />` com estados idle/submitting/success/error
- [ ] Integrar Web3Forms via fetch
- [ ] Honeypot anti-spam
- [ ] Validação client-side (e-mail, min chars na mensagem)
- [ ] Mensagens de erro acessíveis (aria-live)
- [ ] Implementar `<ContactInfo />` com WhatsApp (wa.me) e mailto
- [ ] Configurar `NEXT_PUBLIC_WEB3FORMS_KEY` no Vercel
- [ ] Teste end-to-end: enviar form de produção e confirmar e-mail recebido
- [ ] Metadata da página

**Complexidade:** Média — integração simples, mas UX de erros e estados merece cuidado.
**Modelo recomendado:** **Sonnet 4.6** — integração com API simples e validação. **Haiku 4.5** se quiser delegar só a parte de markup do form.
**Dependências:** Fase 2, Fase 3, e Fase 0 (e-mail, WhatsApp, Web3Forms key).

---

## Fase 7 — SEO, Sitemap e Metadata

**Objetivo:** Site indexável corretamente, com preview decente em redes sociais.

**Tarefas:**
- [ ] Implementar `src/lib/seo.ts` (helper para gerar metadata)
- [ ] Aplicar metadata em todas as páginas
- [ ] Criar OG image (1200x630) para Home + uma genérica para projetos
- [ ] Implementar `src/app/sitemap.ts`
- [ ] Criar `public/robots.txt`
- [ ] Adicionar JSON-LD `Organization` no layout global
- [ ] Validar com Rich Results Test do Google
- [ ] Validar OG preview em opengraph.dev ou metatags.io

**Complexidade:** Média — várias peças, mas cada uma é mecânica.
**Modelo recomendado:** **Sonnet 4.6** — geração de metadata e helpers. **Haiku 4.5** se já tiver o template e for só preencher por página.
**Dependências:** Fases 4, 5, 6 (precisa das páginas existindo).

---

## Fase 8 — Performance, Imagens e Otimização

**Objetivo:** Lighthouse ≥ 90 em todas as categorias relevantes, imagens otimizadas, bundle enxuto.

**Tarefas:**
- [ ] Otimizar imagens originais para WebP/AVIF (script com sharp ou ferramenta externa)
- [ ] Validar dimensões e qualidade visual após compressão
- [ ] Auditar `next/image` em todas as instâncias (priority correto, sizes, srcset)
- [ ] Rodar Lighthouse mobile + desktop, corrigir gaps
- [ ] Analisar bundle com `@next/bundle-analyzer`, remover deps não usadas
- [ ] Configurar headers de cache no `next.config.mjs`
- [ ] Validar Core Web Vitals em PageSpeed Insights com URL real (após primeiro deploy de produção)

**Complexidade:** Alta — debugging de performance é não-linear e exige raciocínio sobre causas (CLS por fonte? LCP por imagem? hidratação?).
**Modelo recomendado:** **Opus 4.7** — performance e auditoria fina é exatamente onde a diferença entre modelos aparece. Sonnet costuma sugerir soluções genéricas; Opus diagnostica a causa correta.
**Dependências:** Fases 4-7 concluídas.

---

## Fase 9 — Acessibilidade e QA

**Objetivo:** Site aprovado em WCAG 2.1 AA, navegável por teclado, testado em browsers/devices reais.

**Tarefas:**
- [ ] Auditoria com axe DevTools em todas as páginas
- [ ] Auditoria com Lighthouse Accessibility
- [ ] Teste manual com teclado puro (Tab, Enter, Esc) em todas as interações
- [ ] Teste com leitor de tela (NVDA no Windows, VoiceOver no macOS)
- [ ] Testar em Chrome, Firefox, Safari (desktop)
- [ ] Testar em iOS Safari e Android Chrome
- [ ] Validar contraste em todos os pares texto/fundo
- [ ] Validar `prefers-reduced-motion`
- [ ] Corrigir gaps identificados

**Complexidade:** Alta — exige raciocínio sobre comportamento real de usuários e ferramentas assistivas.
**Modelo recomendado:** **Opus 4.7** para auditoria e correções de fundo. **Sonnet 4.6** para corrigir apontamentos pontuais já diagnosticados.
**Dependências:** Fase 8.

---

## Fase 10 — Deploy de Produção e Go-Live

**Objetivo:** Site no ar no domínio definitivo, monitoração básica ativa.

**Tarefas:**
- [ ] Apontar DNS do domínio para Vercel
- [ ] Validar HTTPS ativo e certificado emitido
- [ ] Validar formulário em produção (envio real → e-mail real)
- [ ] Validar sitemap.xml acessível em `dominio.com/sitemap.xml`
- [ ] Submeter sitemap ao Google Search Console
- [ ] Configurar redirecionamento `www` ↔ não-www
- [ ] Smoke test final em todas as páginas
- [ ] Checklist de aceite global do SDD §13

**Complexidade:** Baixa-Média — sequência de passos de checklist; o difícil é não pular nada.
**Modelo recomendado:** **Sonnet 4.6** para acompanhar o processo. **Haiku 4.5** se for só rodar comandos pré-definidos.
**Dependências:** Fases 1-9. Domínio contratado (Fase 0).

---

## Fase 11 — Pós-Go-Live (Opcional v1.1)

**Objetivo:** Melhorias incrementais após o site no ar.

**Sugestões fora do escopo da v1, mas vale antecipar:**
- Analytics privacy-friendly (Plausible ou GA4 com consentimento)
- Página `/sobre` dedicada (se Home não der espaço suficiente)
- Blog ou seção de "Insights" (pivot leve)
- Integração com CRM para receber leads do form
- A/B test de headlines do Hero

**Complexidade:** Variável.
**Modelo recomendado:** Depende da iniciativa específica. Reabrir o roadmap quando v1.1 entrar em discussão.

---

## Resumo executivo — Tabela de Etapas

| Fase | Etapa | Complexidade | Modelo | Bloqueia? |
|---|---|---|---|---|
| 0 | Pré-desenvolvimento (conteúdo) | N/A | Haiku/Sonnet (apoio) | Sim — sem isso não há site real |
| 1 | Setup do projeto | Baixa | **Haiku 4.5** | Não |
| 2 | Design System base | Média | **Sonnet 4.6** | Sim |
| 3 | Layout global (Header/Footer) | Média | **Sonnet 4.6** | Sim |
| 4 | Página Home | Média | **Sonnet 4.6** (+ Opus revisão) | Não |
| 5 | Portfólio + páginas dinâmicas | Alta | **Sonnet 4.6** (Galeria com **Opus 4.7**) | Não |
| 6 | Contato + formulário | Média | **Sonnet 4.6** | Não |
| 7 | SEO + Sitemap | Média | **Sonnet 4.6** | Não |
| 8 | Performance e otimização | Alta | **Opus 4.7** | Sim (para go-live) |
| 9 | Acessibilidade e QA | Alta | **Opus 4.7** | Sim (para go-live) |
| 10 | Deploy + go-live | Baixa-Média | **Sonnet 4.6** | — |
| 11 | Pós-go-live (v1.1) | Variável | Variável | — |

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

Fases 4, 5 e 6 podem rodar em paralelo (são páginas independentes) desde que Fases 1-3 estejam fechadas.

---

*RoadMap derivado do SDD v1.0. Atualizar conforme decisões mudam ou prioridades se reorganizam.*
