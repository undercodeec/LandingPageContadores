import { useState, useEffect } from 'react';
import { supabase } from './client';
import type { Site, Template, Subscription, Analytics } from './types';
import {
  getUserSites,
  getSite,
  getAllTemplates,
  getUserSubscription,
  getSiteAnalytics,
} from './database';

// Hook para obtener sitios del usuario
export function useUserSites(userId: string | undefined) {
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(false); // Cambiar a false para evitar loading innecesario
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setSites([]);
      setLoading(false);
      return;
    }

    async function fetchSites() {
      setLoading(true);
      setError(null);
      
      const result = await getUserSites(userId);
      
      if (result.success) {
        setSites(result.data as Site[]);
        setError(null);
      } else {
        setError(result.error);
        setSites([]); // Limpiar sitios en caso de error
      }
      
      setLoading(false);
    }

    fetchSites();

    // Suscribirse a cambios en tiempo real
    const subscription = supabase
      .channel('sites_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sites',
          filter: `user_id=eq.${userId}`,
        },
        () => {
          fetchSites();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  return { sites, loading, error, refetch: () => userId && getUserSites(userId) };
}

// Hook para obtener un sitio específico
export function useSite(siteId: string | undefined) {
  const [site, setSite] = useState<Site | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!siteId) {
      setSite(null);
      setLoading(false);
      return;
    }

    async function fetchSite() {
      setLoading(true);
      const result = await getSite(siteId);
      
      if (result.success) {
        setSite(result.data as Site);
        setError(null);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
    }

    fetchSite();

    // Suscribirse a cambios en tiempo real
    const subscription = supabase
      .channel('site_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sites',
          filter: `id=eq.${siteId}`,
        },
        () => {
          fetchSite();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [siteId]);

  return { site, loading, error, refetch: () => siteId && getSite(siteId) };
}

// Hook para obtener todas las plantillas
export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTemplates() {
      setLoading(true);
      const result = await getAllTemplates();
      
      if (result.success) {
        setTemplates(result.data as Template[]);
        setError(null);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
    }

    fetchTemplates();
  }, []);

  return { templates, loading, error, refetch: getAllTemplates };
}

// Hook para obtener suscripción del usuario
export function useSubscription(userId: string | undefined) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setSubscription(null);
      setLoading(false);
      return;
    }

    async function fetchSubscription() {
      setLoading(true);
      const result = await getUserSubscription(userId);
      
      if (result.success) {
        setSubscription(result.data as Subscription | null);
        setError(null);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
    }

    fetchSubscription();

    // Suscribirse a cambios en tiempo real
    const channelSubscription = supabase
      .channel('subscription_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'subscriptions',
          filter: `user_id=eq.${userId}`,
        },
        () => {
          fetchSubscription();
        }
      )
      .subscribe();

    return () => {
      channelSubscription.unsubscribe();
    };
  }, [userId]);

  return { subscription, loading, error, refetch: () => userId && getUserSubscription(userId) };
}

// Hook para obtener analíticas de un sitio
export function useSiteAnalytics(siteId: string | undefined, days: number = 30) {
  const [analytics, setAnalytics] = useState<Analytics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!siteId) {
      setAnalytics([]);
      setLoading(false);
      return;
    }

    async function fetchAnalytics() {
      setLoading(true);
      const result = await getSiteAnalytics(siteId, days);
      
      if (result.success) {
        setAnalytics(result.data as Analytics[]);
        setError(null);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
    }

    fetchAnalytics();
  }, [siteId, days]);

  return { analytics, loading, error, refetch: () => siteId && getSiteAnalytics(siteId, days) };
}

// Hook para autenticación en tiempo real
export function useAuthListener(callback: (event: string, session: any) => void) {
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(callback);
    
    return () => {
      data.subscription.unsubscribe();
    };
  }, [callback]);
}