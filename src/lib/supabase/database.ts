import { supabase, handleSupabaseError } from './client';
import type {
  Profile,
  ProfileUpdate,
  Site,
  SiteInsert,
  SiteUpdate,
  Template,
  Subscription,
  Analytics,
  AnalyticsInsert,
} from './types';

// ============================================
// PROFILES
// ============================================

export async function getProfile(userId: string) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function updateProfile(userId: string, updates: ProfileUpdate) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

// ============================================
// SITES
// ============================================

export async function getUserSites(userId: string) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .select(`
        *,
        templates (
          id,
          name,
          category,
          price_tier
        )
      `)
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function getSite(siteId: string) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .select(`
        *,
        templates (
          id,
          name,
          description,
          category,
          price_tier,
          features
        )
      `)
      .eq('id', siteId)
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function createSite(siteData: SiteInsert) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .insert(siteData)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function updateSite(siteId: string, updates: SiteUpdate) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', siteId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function deleteSite(siteId: string) {
  try {
    const { error } = await supabase
      .from('sites')
      .delete()
      .eq('id', siteId);

    if (error) throw error;

    return { success: true };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function publishSite(siteId: string) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .update({
        status: 'published',
        published_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', siteId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function unpublishSite(siteId: string) {
  try {
    const { data, error } = await supabase
      .from('sites')
      .update({
        status: 'draft',
        updated_at: new Date().toISOString(),
      })
      .eq('id', siteId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

// ============================================
// TEMPLATES
// ============================================

export async function getAllTemplates() {
  try {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('is_active', true)
      .order('price_tier', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function getTemplatesByCategory(category: string) {
  try {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('category', category)
      .eq('is_active', true)
      .order('price_tier', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function getTemplate(templateId: string) {
  try {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('id', templateId)
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

// ============================================
// SUBSCRIPTIONS
// ============================================

export async function getUserSubscription(userId: string) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows returned

    return { success: true, data: data || null };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function createSubscription(subscriptionData: any) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .insert(subscriptionData)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function updateSubscription(subscriptionId: string, updates: any) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', subscriptionId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function cancelSubscription(subscriptionId: string) {
  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .update({
        cancel_at_period_end: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', subscriptionId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

// ============================================
// ANALYTICS
// ============================================

export async function getSiteAnalytics(siteId: string, days: number = 30) {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await supabase
      .from('analytics')
      .select('*')
      .eq('site_id', siteId)
      .gte('date', startDate.toISOString().split('T')[0])
      .order('date', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function createAnalyticsEntry(analyticsData: AnalyticsInsert) {
  try {
    const { data, error } = await supabase
      .from('analytics')
      .insert(analyticsData)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}

export async function getTotalAnalytics(siteId: string) {
  try {
    const { data, error } = await supabase
      .from('analytics')
      .select('page_views, unique_visitors, conversions')
      .eq('site_id', siteId);

    if (error) throw error;

    // Sumar totales
    const totals = (data || []).reduce(
      (acc, curr) => ({
        totalViews: acc.totalViews + (curr.page_views || 0),
        totalVisitors: acc.totalVisitors + (curr.unique_visitors || 0),
        totalConversions: acc.totalConversions + (curr.conversions || 0),
      }),
      { totalViews: 0, totalVisitors: 0, totalConversions: 0 }
    );

    return { success: true, data: totals };
  } catch (error: any) {
    return { success: false, error: handleSupabaseError(error) };
  }
}
