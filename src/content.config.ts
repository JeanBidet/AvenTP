import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categoryIds } from "./data/site";

/**
 * Collection « realisations » : un fichier Markdown par chantier,
 * dans src/content/realisations/. Le schéma Zod valide chaque fiche au build :
 * une catégorie mal orthographiée ou une photo manquante fait échouer la
 * compilation avec un message clair, plutôt qu'un bug silencieux en ligne.
 */
const realisations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/realisations" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(categoryIds),
      /** Une phrase sous le titre : ce qui a été fait, en quelques mots */
      description: z.string(),
      image: image(),
      alt: z.string(),
      /**
       * Photo « avant » facultative. Si elle est présente, la carte porte
       * l'étiquette « Avant / Après » et la visionneuse permet de passer de l'une
       * à l'autre. « image » reste la photo « après », celle de la carte.
       */
      avant: z.object({ image: image(), alt: z.string() }).optional(),
      /** Affiché dans le diaporama de l'accueil */
      featured: z.boolean().default(false),
      /** Tri : plus petit = affiché en premier */
      order: z.number().default(100),
    }),
});

export const collections = { realisations };
