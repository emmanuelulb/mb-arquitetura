import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';
import { glob } from 'astro/loaders';

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    nome: z.string(),
    localizacao: z.string(),
    areaTotalM2: z.number().positive(),
    tipo: z.string().default('Edificação Multifamiliar Residencial'),
    status: z.enum(['concluido', 'em-andamento']),
    capa: z.string(),
    capaAlt: z.string().min(10),
    galeria: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string().min(10),
        })
      )
      .min(3)
      .max(8),
    unidades: z.number().int().positive().optional(),
    ano: z.number().int().min(2000).max(2030).optional(),
    destaque: z.boolean().default(false),
    ordem: z.number().int().default(99),
  }),
});

export const collections = {
  projects: projectsCollection,
};
