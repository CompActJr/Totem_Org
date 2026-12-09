// src/modules/units/units.schemas.ts
import { z } from "zod";
import { teacherSchema } from "./teacher.schemas.js";
import { activitySchema } from "./activity.schemas.js";
import { testimonialSchema } from "./testimonial.schema.js";
import { panoramaSchema } from "./panorama.schemas.js";

export const courseSchema = z.object({
  _id: z.number().int(),
  titulo: z.string(),
  inicio: z.string(),
  fim: z.string(),
  imagem: z.string(),
  descricao: z.string(),
  horario: z.string(),
  desconto: z.string(),
  caracteristicas: z.array(z.string()),
  material: z.string(),
  kit: z.array(z.string()),
  documentos: z.string(),
});

export const faqSchema = z.object({
  _id: z.number().int(),
  question: z.string(),
  answer: z.string(),
});

export const unitResponseSchema = z.object({
  _id: z.number().int(),
  "@type": z.enum(["colegios", "vestibulares"]),
  city: z.string(),
  slug: z.string(),
  image: z.string(),
  cep: z.string(),
  address: z.string(),
  phone: z.string(),
  whatsapp: z.string(),
  email: z.string(),
  facebook: z.string(),
  instagram: z.string(),
  maps: z.string(),
  levels: z.array(z.string()),
  banners: z.array(z.string()),
  panoramas: z.array(panoramaSchema),
  diferenciais: z.array(z.string()),
  depoimentos: z.array(testimonialSchema),
  infraestrutura: z.array(z.string()),
  professores: z.array(teacherSchema),
  atividades: z.array(activitySchema),
  cursos: z.array(courseSchema),
  faqs: z.array(faqSchema),
});

export const updateUnitInput = z.object({
    whatsapp: z.string(),
    email: z.string(),
    facebook: z.string(),
    instagram: z.string(),
    maps: z.string(),
  })
  .partial();

export type UnitResponse = z.infer<typeof unitResponseSchema>;
export type UpdateUnitInput = z.infer<typeof updateUnitInput>;

