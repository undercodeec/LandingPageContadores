// Tipos generados para Supabase
// Estos tipos deben coincidir con tu esquema de base de datos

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
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          business_name: string | null // Ahora puede ser null
          avatar_url: string | null
          phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          business_name?: string | null // Opcional en insert
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          business_name?: string | null // Opcional en update
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      sites: {
        Row: {
          id: string
          user_id: string
          name: string
          template_id: string
          domain: string | null
          custom_domain: string | null
          status: 'draft' | 'published' | 'archived'
          seo_title: string | null
          seo_description: string | null
          content: Json
          settings: Json
          created_at: string
          updated_at: string
          published_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          template_id: string
          domain?: string | null
          custom_domain?: string | null
          status?: 'draft' | 'published' | 'archived'
          seo_title?: string | null
          seo_description?: string | null
          content?: Json
          settings?: Json
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          template_id?: string
          domain?: string | null
          custom_domain?: string | null
          status?: 'draft' | 'published' | 'archived'
          seo_title?: string | null
          seo_description?: string | null
          content?: Json
          settings?: Json
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
      }
      templates: {
        Row: {
          id: string
          name: string
          description: string
          category: string
          price_tier: 'basic' | 'premium' | 'custom'
          preview_url: string | null
          thumbnail_url: string | null
          features: Json
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          category: string
          price_tier: 'basic' | 'premium' | 'custom'
          preview_url?: string | null
          thumbnail_url?: string | null
          features?: Json
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          category?: string
          price_tier?: 'basic' | 'premium' | 'custom'
          preview_url?: string | null
          thumbnail_url?: string | null
          features?: Json
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan: 'basic' | 'premium' | 'custom'
          status: 'active' | 'cancelled' | 'expired'
          stripe_subscription_id: string | null
          stripe_customer_id: string | null
          current_period_start: string
          current_period_end: string
          cancel_at_period_end: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan: 'basic' | 'premium' | 'custom'
          status?: 'active' | 'cancelled' | 'expired'
          stripe_subscription_id?: string | null
          stripe_customer_id?: string | null
          current_period_start: string
          current_period_end: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan?: 'basic' | 'premium' | 'custom'
          status?: 'active' | 'cancelled' | 'expired'
          stripe_subscription_id?: string | null
          stripe_customer_id?: string | null
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      analytics: {
        Row: {
          id: string
          site_id: string
          date: string
          page_views: number
          unique_visitors: number
          bounce_rate: number
          avg_session_duration: number
          conversions: number
          created_at: string
        }
        Insert: {
          id?: string
          site_id: string
          date: string
          page_views?: number
          unique_visitors?: number
          bounce_rate?: number
          avg_session_duration?: number
          conversions?: number
          created_at?: string
        }
        Update: {
          id?: string
          site_id?: string
          date?: string
          page_views?: number
          unique_visitors?: number
          bounce_rate?: number
          avg_session_duration?: number
          conversions?: number
          created_at?: string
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

// Tipos auxiliares para usar en la aplicación
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Site = Database['public']['Tables']['sites']['Row']
export type Template = Database['public']['Tables']['templates']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
export type Analytics = Database['public']['Tables']['analytics']['Row']

// Tipos para inserts y updates
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type SiteInsert = Database['public']['Tables']['sites']['Insert']
export type TemplateInsert = Database['public']['Tables']['templates']['Insert']
export type SubscriptionInsert = Database['public']['Tables']['subscriptions']['Insert']
export type AnalyticsInsert = Database['public']['Tables']['analytics']['Insert']

export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']
export type SiteUpdate = Database['public']['Tables']['sites']['Update']
export type TemplateUpdate = Database['public']['Tables']['templates']['Update']
export type SubscriptionUpdate = Database['public']['Tables']['subscriptions']['Update']
export type AnalyticsUpdate = Database['public']['Tables']['analytics']['Update']