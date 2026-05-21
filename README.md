# MB Arquitetura — Site Institucional

Site institucional estático para a MB Arquitetura, escritório especializado em projetos de edificações multifamiliares. Site de posicionamento e portfólio, com objetivo de converter visitantes em leads via formulário de contato ou WhatsApp.

## Stack

- **Framework:** [Astro 4+](https://astro.build) (output estático)
- **Linguagem:** TypeScript (strict)
- **Conteúdo:** Astro Content Collections em Markdown com schema Zod
- **Estilização:** CSS escopado por componente + CSS Variables (design tokens)
- **Fontes:** `@fontsource/playfair-display` + `@fontsource/inter` (self-hosted)
- **Imagens:** `<Image />` nativo do Astro (sharp em build → WebP/AVIF + srcset)
- **Formulário:** [Web3Forms](https://web3forms.com)
- **Analytics:** [Plausible Cloud](https://plausible.io) (LGPD-friendly, sem banner)
- **Hospedagem:** [Vercel](https://vercel.com) (adapter `@astrojs/vercel/static`)
- **CI:** GitHub Actions com Lighthouse CI + Playwright smoke test
- **Domínio:** _a contratar_

## Documentação

| Documento | Propósito |
|---|---|
| [PRD](./docs/PRD_MB_Arquitetura.md) | Product Requirements Document — visão, escopo, conteúdo |
| [SDD](./SDD.md) | Spec-Driven Development — decisões técnicas e arquitetura |
| [RoadMap](./RoadMap.md) | Etapas de execução, complexidade e modelo recomendado por fase |

Comece sempre pelo PRD, depois SDD, depois RoadMap.

## Estrutura do projeto (pós-setup)

```
src/
├── content/         # 5 projetos em Markdown + schema Zod
├── assets/          # imagens dos projetos (otimizadas em build)
├── pages/           # rotas (index, portfolio, [slug], contato, 404)
├── layouts/         # BaseLayout, ProjectLayout
├── components/      # UI: layout/, home/, portfolio/, contato/, ui/
├── data/            # constantes globais (site, pillars)
├── lib/             # helpers (seo, form)
└── styles/          # tokens + reset + global
```

Ver [SDD §2](./SDD.md#2-estrutura-de-diretórios) para detalhes.

## Setup local

> ⚠️ O projeto Astro ainda não foi inicializado. Comandos abaixo serão válidos a partir da Fase 1 do RoadMap.

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build estático de produção
npm run build

# Preview do build localmente
npm run preview
```

Acesse `http://localhost:4321`.

## Variáveis de ambiente

Copiar `.env.example` para `.env`:

```
PUBLIC_WEB3FORMS_KEY=                              # access key Web3Forms
PUBLIC_SITE_URL=https://mbarquitetura.com.br
PUBLIC_PLAUSIBLE_DOMAIN=mbarquitetura.com.br
```

Variáveis prefixadas com `PUBLIC_` são expostas ao client em Astro. Nenhuma delas é segredo — `PUBLIC_WEB3FORMS_KEY` é validada por origem no dashboard da Web3Forms.

## Conteúdo dos projetos

Os 5 projetos vivem em `src/content/projects/*.md`. Cada arquivo tem frontmatter validado pelo schema Zod em `src/content/config.ts`:

```yaml
---
nome: Residencial Aurora
localizacao: João Pessoa, PB
areaTotalM2: 4200
status: concluido
capa: ../../assets/projects/residencial-aurora/capa.jpg
capaAlt: Fachada noturna do Residencial Aurora vista da praça
galeria:
  - src: ../../assets/projects/residencial-aurora/galeria-01.jpg
    alt: Vista frontal do edifício ao entardecer
  # ...
destaque: true
ordem: 1
---

Descrição opcional do projeto em Markdown.
```

Para adicionar um projeto: criar o `.md`, colocar imagens em `src/assets/projects/<slug>/`, commitar. O build valida tudo e a rota é gerada automaticamente.

## Convenções

### Branches

- `main` — protegida, deploy automático para produção via Vercel
- `feat/<nome-curto>` — nova feature
- `fix/<nome-curto>` — correção de bug
- `chore/<nome-curto>` — infraestrutura, deps, refatorações

### Commits

Mensagens em português, imperativo, primeira linha ≤ 72 chars.

```
feat: adiciona galeria de imagens na página de projeto
fix: corrige CLS do hero ao carregar fonte display
chore: atualiza astro para 4.16
```

### Pull Requests

Toda mudança entra por PR. Cada PR contém:
- O que muda e por quê
- Como testar (passos manuais ou comandos)
- Checklist dos critérios de aceite tocados (SDD §4)
- Link do preview deploy da Vercel

Merge via **squash** para histórico linear.

## Testes e qualidade

Como é um site institucional estático, não usamos suíte de unit tests pesada. Em vez disso, 3 camadas:

1. **Por feature:** validar critérios de aceite do SDD §4 antes de abrir o PR.
2. **CI automático em todo PR** (configurado a partir da Fase 3):
   - `astro check` (TypeScript)
   - `astro build` sem warnings
   - **Lighthouse CI** contra preview deploy (Perf ≥ 95, A11y ≥ 95, SEO ≥ 95, Best Practices ≥ 90)
   - **Playwright smoke test** do formulário de contato
3. **QA pré-go-live (Fase 9):** axe DevTools manual, teste de teclado puro, leitor de tela (NVDA/VoiceOver), cross-browser desktop + mobile.

Bugs viram issues com passos de reprodução antes de virar fix.

Ver [RoadMap Fase 9](./RoadMap.md#fase-9--acessibilidade-e-qa-cross-browser) para checklist completo.

## Arquivos pesados (fora do Git)

Os arquivos **originais** das renderizações (PSDs, PNGs alta-resolução, arquivos 3D) **não vão para o repo**. Git fica lento com binários grandes. Convenção:

- **No repo:** apenas JPGs otimizados (≤ 500kb cada) em `src/assets/projects/<slug>/`
- **Fora do repo:** originais ficam em Google Drive compartilhado com o cliente

Link do Drive: _a configurar com o cliente_.

## Status

🚧 **Em planejamento** — Fase 0 do RoadMap (conteúdo pendente do cliente). Desenvolvimento começa na Fase 1 após desbloqueio dos placeholders do [PRD §10](./docs/PRD_MB_Arquitetura.md#10-placebeholders-abertos--checklist).

## Licença

Projeto privado. Todos os direitos reservados à MB Arquitetura.
