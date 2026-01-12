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
      conversations: {
        Row: {
          id: number
          user_id: string | null
          session_id: string | null
          role: string | null
          content: string | null
          created_at: string | null
        }
        Insert: {
          id?: number
          user_id?: string | null
          session_id?: string | null
          role?: string | null
          content?: string | null
          created_at?: string | null
        }
        Update: {
          id?: number
          user_id?: string | null
          session_id?: string | null
          role?: string | null
          content?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
