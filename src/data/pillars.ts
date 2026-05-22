// CONTEÚDO PROVISÓRIO — substituir pelos textos reais do cliente (Fase 0)
export const pillars = [
  {
    icon: 'clock',
    titulo: 'Agilidade sem atalhos',
    descricao:
      'Cumprimos prazos porque planejamos com rigor desde a aprovação. Cada etapa é controlada para que a obra avance sem retrabalho.',
  },
  {
    icon: 'shield',
    titulo: 'Honestidade técnica',
    descricao:
      'Apresentamos o projeto como ele é: custos reais, desafios reais e soluções reais. Sem promessas que o canteiro não pode cumprir.',
  },
  {
    icon: 'layers',
    titulo: 'Domínio multifamiliar',
    descricao:
      'Mais de uma década projetando edificações residenciais de médio e grande porte em João Pessoa. Conhecemos as exigências da norma e do mercado local.',
  },
  {
    icon: 'users',
    titulo: 'Parceria com o incorporador',
    descricao:
      'Trabalhamos próximos ao cliente durante todo o processo — do estudo de viabilidade à entrega — para que cada decisão esteja alinhada ao negócio.',
  },
] as const;

export type Pillar = (typeof pillars)[number];
