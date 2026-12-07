import { z } from 'zod'

export const organizationTypeSchema = z.enum(['colegios', 'vestibulares'])
export const organizationSlugSchema = z.string().trim().min(1)
