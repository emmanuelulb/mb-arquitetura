# PRD — Site Institucional MB Arquitetura
**Versão:** 1.0  
**Data:** Maio 2026  
**Status:** Rascunho para aprovação

---

## 1. Visão Geral

Site institucional estático de posicionamento e portfólio para a MB Arquitetura, escritório especializado em projetos de edificações multifamiliares. O objetivo principal é converter visitantes (incorporadoras, proprietários, investidores e construtoras) em leads qualificados via formulário de contato ou WhatsApp.

Não haverá sistema de login, painel administrativo, e-commerce ou qualquer funcionalidade que exija back-end dinâmico além do envio do formulário de contato.

---

## 2. Objetivos de Negócio

| Objetivo | Métrica de Sucesso |
|---|---|
| Gerar leads qualificados | Envios do formulário de contato |
| Demonstrar credibilidade e portfólio | Tempo médio na página de cada projeto |
| Posicionamento de marca | Consistência visual com a identidade a ser criada |

---

## 3. Público-Alvo

- **Incorporadoras** — buscam parceiro técnico confiável e ágil
- **Proprietários de terrenos** — querem entender viabilidade de empreendimento
- **Investidores** — avaliam capacidade do escritório e histórico de projetos
- **Construtoras** — procuram escritório para projetos de execução

**Proposta de valor comunicada:** trabalho honesto, que resolve problemas reais, com rapidez de entrega.

---

## 4. Estrutura de Páginas

### 4.1 Mapa do Site

```
Home (/)
├── Portfólio (/portfolio)
│   ├── Projeto 1 (/portfolio/projeto-1)
│   ├── Projeto 2 (/portfolio/projeto-2)
│   ├── Projeto 3 (/portfolio/projeto-3)
│   ├── Projeto 4 (/portfolio/projeto-4)
│   └── Projeto 5 (/portfolio/projeto-5)
└── Fale Conosco (/contato)
```

### 4.2 Navegação Global

Header fixo com: logo MB Arquitetura (esquerda) + links de navegação (direita): Home, Portfólio, Fale Conosco.

CTA primário visível no header em desktop: botão **"Solicitar Orçamento"** que ancora para o formulário de contato.

> ⚠️ **PLACEHOLDER:** Confirmar nomenclatura final do CTA com o cliente.

---

## 5. Detalhamento por Página

### 5.1 Home (`/`)

**Objetivo:** Posicionar o escritório e direcionar o visitante para portfólio ou contato.

**Seções:**

| Seção | Conteúdo | Observações |
|---|---|---|
| Hero | Headline de posicionamento + subheadline + CTA primário | Fundo com imagem renderizada do portfólio (destaque) |
| Sobre | Quem somos, proposta de valor, diferencial | Texto + foto da equipe ou escritório |
| Portfólio Preview | Grid com 3 projetos em destaque + link "Ver todos" | Cards com imagem, nome do projeto, localização |
| Por que a MB? | 3-4 pilares: honestidade, agilidade, especialização em multifamiliar | Ícones + texto curto |
| CTA Final | Chamada para contato | Botão para página Fale Conosco |

> ⚠️ **PLACEHOLDER:** Headline e subheadline precisam ser fornecidos ou aprovados pelo cliente.  
> ⚠️ **PLACEHOLDER:** Foto de equipe/escritório — usar imagem placeholder até disponibilidade.

---

### 5.2 Portfólio (`/portfolio`)

**Objetivo:** Exibir os 5 projetos em grid para seleção pelo visitante.

**Layout:** Grid de cards responsivo (2 colunas em desktop, 1 em mobile).

**Card de Projeto — Campos:**

| Campo | Tipo | Obrigatório |
|---|---|---|
| Imagem de capa (renderização) | JPG/PNG | Sim |
| Nome genérico do projeto | Texto | Sim |
| Localização (cidade/estado) | Texto | Sim |
| Área total (m²) | Número | Sim |
| Link para página individual | Âncora | Sim |

> ⚠️ **PLACEHOLDER:** Os 5 projetos precisam de nomes genéricos definidos (ex: "Residencial Aurora", "Edifício Praça Central"). Sugestão: definir junto com o cliente.

---

### 5.3 Página Individual de Projeto (`/portfolio/projeto-X`)

**Objetivo:** Apresentar o projeto com riqueza visual e informações relevantes para o tomador de decisão.

**Layout:** Galeria de imagens + ficha técnica lateral ou abaixo.

**Campos da Ficha Técnica:**

| Campo | Exemplo | Obrigatório |
|---|---|---|
| Nome do projeto | Residencial Aurora | Sim |
| Localização | João Pessoa, PB | Sim |
| Área total construída | 4.200 m² | Sim |
| Tipo | Edificação Multifamiliar Residencial | Sim |
| Status | Concluído / Em andamento | Sim |
| Galeria de renderizações | 3–8 imagens por projeto | Sim |

> ⚠️ **PLACEHOLDER:** Dados reais de cada projeto devem ser fornecidos pelo cliente antes do desenvolvimento.  
> ⚠️ **PLACEHOLDER:** Confirmar se "número de unidades" e "ano" serão incluídos na ficha.

---

### 5.4 Fale Conosco (`/contato`)

**Objetivo:** Converter visitante em lead.

**Formulário — Campos:**

| Campo | Tipo | Validação |
|---|---|---|
| Nome | Texto | Obrigatório |
| E-mail | E-mail | Obrigatório, formato válido |
| Telefone | Texto | Opcional |
| Mensagem | Textarea | Obrigatório, mín. 20 caracteres |

**Comportamento ao enviar:**
- Envio via serviço de formulário estático (ex: Formspree, Web3Forms ou equivalente)
- Destino: e-mail institucional da MB Arquitetura
- Mensagem de confirmação inline após envio bem-sucedido

**Informações de contato exibidas na página:**
- Número WhatsApp: ⚠️ **PLACEHOLDER** — `(XX) XXXXX-XXXX`
- E-mail institucional: ⚠️ **PLACEHOLDER** — `contato@mbArquitetura.com.br`

> ⚠️ **PLACEHOLDER:** Endereço físico — incluir se houver.

---

## 6. Identidade Visual

### 6.1 Paleta de Cores

| Uso | Cor | Hex (sugerido) |
|---|---|---|
| Primária — Azul | Títulos, CTAs, destaques | `#1B3A5C` |
| Secundária — Cinza médio | Textos, bordas | `#6B7280` |
| Cinza claro | Backgrounds de seção | `#F3F4F6` |
| Branco | Background principal | `#FFFFFF` |
| Accent — Azul mais claro | Hover states, links | `#2D6EAA` |

> ⚠️ Paleta sujeita a refinamento. Recomenda-se criar variantes e validar com o cliente.

### 6.2 Tipografia

| Uso | Fonte sugerida | Peso |
|---|---|---|
| Títulos (H1, H2) | Playfair Display ou Cormorant | 600–700 |
| Corpo e UI | Inter ou DM Sans | 400–500 |

> Ambas disponíveis gratuitamente no Google Fonts.

### 6.3 Logo

- A criar. Nome provisório: **MB Arquitetura**
- Estilo: tipográfico, sem ícone complexo, linhas limpas
- Formato de entrega: SVG + PNG (fundo transparente, versão clara e escura)

> ⚠️ **PLACEHOLDER:** Logo precisa ser desenvolvida antes da implementação do header.

### 6.4 Linguagem Visual

- Fotografia: apenas renders arquitetônicos (sem estoque genérico)
- Ícones: linha fina, estilo minimalista
- Espaçamento generoso entre seções
- Containers com max-width (~1200px) centralizados, flexbox para responsividade

---

## 7. Requisitos Técnicos

### 7.1 Stack

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Frontend | HTML + CSS + JS (vanilla) ou Next.js estático | Site simples, sem back-end necessário |
| Formulário | Formspree / Web3Forms | Evita back-end próprio para envio de e-mail |
| Hospedagem | Vercel / Netlify / GitHub Pages | Gratuito, CI/CD simples, HTTPS nativo |
| Domínio | A contratar | ⚠️ **PLACEHOLDER** |

### 7.2 Responsividade

- **Desktop-first** com ajuste fluido via flexbox/grid
- Breakpoints mínimos: 375px (mobile), 768px (tablet), 1200px (desktop)
- Imagens responsivas com `srcset` ou lazy loading

### 7.3 Performance

- Imagens otimizadas (WebP ou compressão JPG ≤ 150kb por imagem de card)
- Sem frameworks pesados desnecessários
- Meta tags básicas de SEO: title, description, Open Graph

### 7.4 Acessibilidade

- Contraste mínimo AA (WCAG 2.1)
- Alt text em todas as imagens
- Navegação via teclado funcional

---

## 8. Conteúdo — Responsabilidades

| Item | Responsável | Status |
|---|---|---|
| Textos institucionais (Sobre, Hero) | MB Arquitetura | ⚠️ Pendente |
| Imagens renderizadas dos projetos | MB Arquitetura | ✅ Disponível |
| Dados de cada projeto (área, localização) | MB Arquitetura | ⚠️ Pendente |
| Logo e identidade visual | A definir (designer ou Claude) | ⚠️ Pendente |
| E-mail institucional e nº WhatsApp | MB Arquitetura | ⚠️ Pendente |
| Domínio e hospedagem | MB Arquitetura | ⚠️ Pendente |

---

## 9. Fora do Escopo (v1)

- Painel administrativo para gerenciar projetos
- Blog ou publicação de conteúdo
- Animações complexas ou 3D
- Integração com CRM
- Login de qualquer tipo
- Versão multilíngue

---

## 10. Placebeholders Abertos — Checklist

Todos os itens abaixo bloqueiam o desenvolvimento se não resolvidos antes:

- [ ] Nome definitivo da empresa
- [ ] Logo criada (SVG)
- [ ] E-mail institucional
- [ ] Número de WhatsApp
- [ ] Nomes genéricos dos 5 projetos
- [ ] Dados técnicos de cada projeto (área, localização, status)
- [ ] Textos da seção "Sobre" e Hero
- [ ] Domínio contratado
- [ ] Confirmação do CTA principal ("Solicitar Orçamento"?)

---

*PRD gerado com base nas definições do briefing — revisão e aprovação do cliente necessária antes do início do desenvolvimento.*
