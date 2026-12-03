import { defineCollection, z } from "astro:content";

// Um JSON por idioma com a mesma estrutura; a página [curriculum].astro renderiza os dois.
const curriculum = defineCollection({
  type: "data",

  schema: z.object({
    /** Slug da rota: /curriculo (pt) e /curriculum (en). */
    id: z.string(),
    /** Código BCP 47 usado no atributo lang da página. */
    locale: z.string(),
    /** Texto do link que leva a esta versão a partir da outra. */
    lang: z.string(),
    month: z.string(),
    name: z.string(),
    title: z.string(),
    /** Meta description; não deve repetir o título, que os buscadores já mostram ao lado. */
    description: z.string(),
    location: z.string(),
    phone: z.string(),
    email: z.string(),
    about: z.array(z.string()),
    experienceName: z.string(),
    experienceNote: z.string().optional(),
    experiences: z.array(
      z.object({
        title: z.string(),
        start: z.string(),
        end: z.string(),
        about: z.array(z.string()),
        highlights: z.array(z.string()).default([]),
      })
    ),
    skillsName: z.string(),
    skills: z.array(z.string()),
    educationName: z.string(),
    education: z.array(
      z.object({
        date: z.string(),
        title: z.string(),
        institution: z.string(),
      })
    ),
    labels: z.object({
      actions: z.string(),
      download: z.string(),
      home: z.string(),
      contact: z.string(),
      summary: z.string(),
    }),
  }),
});

export const collections = { curriculum };
