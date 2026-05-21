# MB Arquitetura — Site Institucional

Site institucional estático para a MB Arquitetura, escritório especializado em projetos de edificações multifamiliares. Site de posicionamento e portfólio, com objetivo de converter visitantes em leads via formulário de contato ou WhatsApp.

## Stack

- **Framework:** Next.js 14+ (App Router) com `output: 'export'` (SSG)
- **Linguagem:** TypeScript
- **Estilização:** CSS Modules + CSS Variables (design tokens)
- **Fontes:** `next/font` (Playfair Display + Inter)
- **Formulário:** Web3Forms
- **Hospedagem:** Vercel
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
├── app/           # rotas (Home, Portfólio, [slug], Contato)
├── components/    # UI: layout/, home/, portfolio/, contato/, ui/
├── data/          # fonte da verdade (projetos, pilares, constantes)
├── lib/           # helpers (seo, form)
├── styles/        # tokens + reset
└── types/         # contratos TypeScript
```

Ver [SDD §2](./SDD.md#2-estrutura-de-diretórios) para detalhes.

## Setup local

> ⚠️ O projeto Next.js ainda não foi inicializado. Comandos abaixo serão válidos a partir da Fase 1 do RoadMap.

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build estático de produção
npm run build

# Preview do build
npm run start
```

Acesse `http://localhost:3000`.

## Variáveis de ambiente

Copiar `.env.example` para `.env.local`:

```
NEXT_PUBLIC_WEB3FORMS_KEY=     # access key da conta Web3Forms
NEXT_PUBLIC_SITE_URL=https://mbarquitetura.com.br
```

A chave do Web3Forms é pública (validada por domínio no dashboard) — não é um segredo.

## Convenções

### Branches

- `main` — branch protegida, deploy automático para produção via Vercel
- `feat/<nome-curto>` — nova feature
- `fix/<nome-curto>` — correção de bug
- `chore/<nome-curto>` — infraestrutura, deps, refatorações sem mudança de comportamento

### Commits

Mensagens em português, imperativo, primeira linha ≤ 72 chars.

```
feat: adiciona galeria de imagens na página de projeto
fix: corrige CLS do hero ao carregar fonte display
chore: atualiza next para 14.2
```

### Pull Requests

Toda mudança entra por PR. PR deve conter:
- O que muda e por quê
- Como testar (passos manuais ou comandos)
- Checklist dos critérios de aceite tocados (do SDD §4)
- Link do preview deploy da Vercel

Merge via **squash** para manter histórico linear.

## Testes e qualidade

Como é um site institucional estático, não usamos suíte de unit tests pesada. Em vez disso:

1. **Por feature:** validar critérios de aceite do SDD §4 antes do PR.
2. **Pré-merge automático:** `tsc --noEmit`, `next build` sem warnings, Lighthouse no preview deploy (Performance ≥ 90, A11y ≥ 95, SEO ≥ 95).
3. **QA pré-go-live (Fase 9):** axe DevTools, teste de teclado puro, leitor de tela (NVDA/VoiceOver), cross-browser desktop + mobile.

Ver [RoadMap Fase 9](./RoadMap.md#fase-9--acessibilidade-e-qa) para o checklist completo.

## Status

🚧 **Em planejamento** — Fase 0 do RoadMap (conteúdo pendente do cliente). Desenvolvimento começa na Fase 1 após desbloqueio dos placeholders do [PRD §10](./docs/PRD_MB_Arquitetura.md#10-placebeholders-abertos--checklist).

## Licença

Projeto privado. Todos os direitos reservados à MB Arquitetura.
