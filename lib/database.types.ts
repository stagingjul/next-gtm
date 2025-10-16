export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      articles: {
        Row: {
          id: number
          created_at?: string
          updated_at?: string
          title: string
          slug: string
          featured_image_url: string
          meta_title: string
          meta_description: string
          content: string
          summary: string
        }
        Insert: {
          id?: number
          created_at?: string
          updated_at?: string
          title: string
          slug: string
          featured_image_url: string
          meta_title: string
          meta_description: string
          content: string
          summary: string
        }
        Update: {
          id?: number
          created_at?: string
          updated_at?: string
          title?: string
          slug?: string
          featured_image_url?: string
          meta_title?: string
          meta_description?: string
          content?: string
          summary?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
