export interface Video {
    _id: number,
    name: string,
    url: string
}

export type VideoEditorMode = 'closed' | 'create' | 'edit'