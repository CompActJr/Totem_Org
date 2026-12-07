export interface Post {
  _id: number;
  titulo: string;
  resumo: string;
  conteudo: string;
  imagemUrl?: string;
  ativo: boolean;
  destaque: boolean;
  autor: string;
  createdAt: string;
  updatedAt: string;
  categoria: string;
  unidades: string[];
}

export type BlogUnitSlug = 'ijui' | 'cachoeira-do-sul' | 'cruz-alta' | 'santa-maria' | 'santa-rosa'

export type BlogBooleanFilter = boolean | undefined

export interface BlogFilters {
  categoria: string
  destaque: BlogBooleanFilter
  ativo: BlogBooleanFilter
  unidades: BlogUnitSlug[]
}

export type BlogEditorMode = 'closed' | 'create' | 'edit'
