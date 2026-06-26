# Product

## Register

brand

## Users

Incorporadoras, proprietários de terrenos, investidores imobiliários e construtoras que avaliam um escritório de arquitetura para projetos de edificações multifamiliares residenciais. Vêm ao site para decidir se contratam: precisam ver o portfólio, sentir credibilidade técnica, e ter um caminho frictionless para iniciar a conversa (WhatsApp ou formulário).

Sessão típica é de avaliação rápida em desktop (durante o expediente) ou mobile (entre reuniões). Decisão de contato acontece em minutos, não horas.

## Product Purpose

Site institucional + portfólio da MB Arquitetura, escritório especializado em edificações multifamiliares residenciais em João Pessoa, PB. Converter visitantes qualificados em leads via formulário ou WhatsApp. Comunicar três valores não-negociáveis do escritório: rigor técnico, prazos reais, transparência.

Sucesso = lead chegando pelo formulário/WhatsApp com contexto suficiente do projeto (e não uma cotação genérica de "quanto custa um projeto").

## Brand Personality

Monumental editorial com luxo discreto. Confiança silenciosa, não vendedora. Projetos falam mais alto do que slogans. Tipografia carrega autoridade; espaço em branco carrega sofisticação.

Três palavras: **silente, monumental, honesto**.

Tom de voz factual e direto. Sem superlativos ("incrível", "revolucionário"), sem CTAs em caixa-alta, sem promessas vagas ("transformamos sonhos em realidade"). O escritório responde no prazo, entrega o que prometeu, e o site reflete isso — é um portfólio sério que respeita a inteligência do cliente.

## Anti-references

- **Construtora popular vende-lote-barato**: verde-amarelo, fotos de família apertando mão, CTAs gigantes ("FAÇA SEU ORÇAMENTO HOJE!!!"), contadores de "projetos entregues", depoimentos em carrossel.
- **WordPress-template-genérico**: hero com gradiente azul-roxo, quatro ícones em colunas iguais ("Qualidade • Compromisso • Excelência • Inovação"), seção "Por que nos escolher?", blog com "Últimas notícias" sem conteúdo.
- **Tech-startup-SaaS**: ilustrações 3D, badges "AI-powered", "reinventando a forma como você constrói", roxo neon, gradients em texto.

## Design Principles

1. **Show the work, not the marketing.** Projetos arquitetônicos são o protagonista. Toda página deve eventualmente apontar para o portfólio. Texto é suporte; imagem decide.
2. **Silence is luxury.** Espaço em branco generoso não é desperdício — é statement. Densidade vem da hierarquia tipográfica, não de encher área.
3. **Type carries authority.** Playfair Display monumental nos títulos, sem decoração extra. A escolha tipográfica já comunica seriedade; não somar layers visuais.
4. **No selling, no slogans.** Comunicar via factual e via portfolio. Cópia direta, factual ("Edificações multifamiliares em João Pessoa"), não promessa ("Realizando seus sonhos").
5. **Honestidade material.** Mostrar o que é. Status do projeto ("Concluído" vs "Em andamento"), área real em m², ano. Métricas honestas constroem credibilidade.

## Accessibility & Inclusion

WCAG 2.1 AA. Já validado via axe-core/playwright em 4 páginas × 5 ambientes (Chrome, Firefox, Safari, mobile-chrome, mobile-safari) e Lighthouse a11y em 100/100.

Específicos: `prefers-reduced-motion` zera transições; foco visível em todos os elementos interativos; skip-link para `#main-content`; ordem de tab lógica no formulário; `inert` (não `aria-hidden`) em modais (drawer mobile, gallery lightbox) para evitar `aria-hidden-focus`.

Decisões a manter no redesign: qualquer mudança visual respeita reduced-motion e mantém contraste AA (`--color-text-muted: #5f6472` foi calibrado para passar 4.5:1 em fundo branco; não rebaixar).
