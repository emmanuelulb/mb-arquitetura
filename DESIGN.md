# Design System — MB Arquitetura

Captured from `src/styles/tokens.css` and current components. Document the **current state** before redesign; redesign-specific changes are tracked in PRs.

## Theme

Light. Surface branca pura como tela; navy é gesto de assinatura, não fundo.

Cena: incorporadora avaliando o portfólio no escritório, monitor 27" sob luz fluorescente, ou em mobile entre reuniões com sol forte. Branco maximiza contraste em ambos os cenários, e remove a "atmosfera" — projetos arquitetônicos respondem por si.

## Color

Strategy: **restrained**. Tinted neutrals + navy como único acento.

Tokens atuais (CSS hex; ainda não migrados para OKLCH):

| Token | Hex | Função |
|---|---|---|
| `--color-primary` | `#1B3A5C` | Navy escuro. Acento de marca: CTAs, indicador de página ativa, badges "em andamento", links de destaque |
| `--color-primary-hover` | `#2D6EAA` | Estado hover do primário |
| `--color-text` | `#1F2937` | Texto principal e headings (off-black tintado para azul) |
| `--color-text-muted` | `#5f6472` | Texto secundário, metadados. Calibrado para 4.5:1 sobre branco (WCAG AA) |
| `--color-surface` | `#FFFFFF` | Fundo principal |
| `--color-surface-alt` | `#F3F4F6` | Fundo de seção alternada, áreas suaves |
| `--color-border` | `#E5E7EB` | Bordas, separadores |

**Acentos status (em uso em ProjectCard e slug.astro):**
- "Concluído": preto translúcido `rgba(0,0,0,0.55)` sobre imagem; fundo cinza `#F3F4F6` em chips
- "Em andamento": navy primário como fundo da chip

## Typography

Combinação editorial clássica:

- **Display**: `Playfair Display` (serifa transitional, alto contraste) — headings h1-h3, eyebrows, número grande do 404
- **Body**: `Inter` (sans neogrotesque, neutra) — corpo, botões, metadados, formulário

**Pesos carregados** (subset `latin` apenas, pt-BR):
- Playfair: 400, 700, 700-italic
- Inter: 400, 500, 600

**Escala (major third ×1.25)**:

| Token | Tamanho | Uso típico |
|---|---|---|
| `--fs-xs` | 0.8rem (12.8px) | Eyebrows, labels, metadados |
| `--fs-sm` | 0.875rem (14px) | Botões, footer, labels de form |
| `--fs-base` | 1rem (16px) | Corpo |
| `--fs-lg` | 1.25rem (20px) | Hero subhead, lead paragraphs |
| `--fs-xl` | 1.563rem (25px) | h3, nome do projeto em cards |
| `--fs-2xl` | 1.953rem (31px) | Título de seção, h2 médio |
| `--fs-3xl` | 2.441rem (39px) | h1 padrão, título de projeto |
| `--fs-4xl` | 3.052rem (49px) | h1 do hero da home (clamp) |

## Spacing

Escala 4px:

```
--space-1: 4px    --space-2: 8px    --space-3: 12px   --space-4: 16px
--space-6: 24px   --space-8: 32px   --space-12: 48px  --space-16: 64px
--space-24: 96px
```

Container: `max-width: 1200px` centralizado, paddings horizontais via variável `--container-max`.

## Components atuais

- **Button** (variants: primary, secondary, ghost): retângulo arredondado pequeno (`--radius-sm: 4px`), uppercase letter-spacing 0.04em, padding interno generoso.
- **ProjectCard**: imagem 4:3 com badge de status canto sup-direito, body com nome (display), localização + área (muted).
- **Header**: fixed top, fundo transparente no topo + branco no scroll, drawer mobile via `inert` toggle.
- **Footer**: fundo navy escurão (`var(--color-text) = #1F2937`), 3 colunas em desktop, marca + nav + contato.
- **Hero**: gradient escuro (navy + variações), título Playfair com `<em>` italic, eyebrow + subhead, dois CTAs.
- **ProjectGallery**: thumbnails grid + lightbox via `inert` toggle, navegação por setas/Esc.
- **ContactForm**: campos com bordas 1.5px, focus ring com box-shadow azul a 15%.

## Radii

- `--radius-sm: 4px` (botões)
- `--radius-md: 8px` (cards, inputs, imagens)
- `999px` (chips de status, ícones circulares de contato)

## Motion

Curves e durations atuais:

- `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` — ease-out-quint
- `--duration-fast: 150ms` — color/border transitions
- `--duration-base: 300ms` — transforms, opacity, transições maiores

Animações respeitam `prefers-reduced-motion: reduce` (zeram a duração).

## Elevation

Mínima. Sombras só em hover (project-card: `0 8px 32px rgba(0,0,0,0.12)`). Sem elevation tokens — uso pontual.

## Gaps / oportunidades de redesign

Itens identificados durante o levantamento, candidatos a melhoria editorial-monumental:

1. **Hero atual** usa gradient navy plano com pattern de blueprint sutil. Funcional, mas não monumental. Sem foto.
2. **Project cards** são uniformes (grid 3 colunas iguais, todos 4:3) — formato safe, perde a chance de hierarquia editorial (um projeto em destaque grande, outros menores).
3. **Tipografia do Hero** usa `clamp(--fs-3xl, 5vw, --fs-4xl)` = no máximo 49px. Para uma vibe monumental, headlines podem ir bem maior (80–120px em desktop).
4. **Espaçamento entre seções** segue `--space-16` (64px) ou `--space-24` (96px). Editorial luxury costuma usar 120-200px entre seções para criar respiro real.
5. **Eyebrows** estão em uso (good), mas hierarquia visual entre eyebrow → headline → subhead → body poderia ser mais extrema (contraste de tamanho ≥3x, hoje é ~2x).
6. **Project detail header** ("Hero do projeto") é factual mas chato — meta + título encolhido + capa. Poderia ser uma "abertura" cinematográfica.
7. **Transições** são limpas mas conservadoras (300ms ease-out-quint). Editorial cinema às vezes usa 600-800ms para movimentos de reveal lentos.
