import { databases, handleAppwriteError, DATABASE_ID, COLLECTIONS } from './client';
import { ID, Query } from 'appwrite';

// ============================================
// PROFILES
// ============================================

export async function getProfile(userId: string) {
  try {
    // El perfil usa el userId como $id del documento
    const data = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.PROFILES,
      userId
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function updateProfile(userId: string, updates: Record<string, any>) {
  try {
    // El perfil usa el userId como $id del documento
    // $updatedAt es manejado automáticamente por Appwrite
    const data = await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.PROFILES,
      userId,
      updates
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

// ============================================
// LANDING PAGES (antes: SITES)
// ============================================

export async function getUserLandingPages(userId: string) {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      [
        Query.equal('user_id', userId),
        Query.orderDesc('updated_at')
      ]
    );

    return { success: true, data: response.documents || [] };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function getLandingPage(pageId: string) {
  try {
    const data = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      pageId
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function createLandingPage(pageData: Record<string, any>) {
  try {
    const data = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      ID.unique(),
      pageData
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function updateLandingPage(pageId: string, updates: Record<string, any>) {
  try {
    const data = await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      pageId,
      { ...updates, updated_at: new Date().toISOString() }
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function deleteLandingPage(pageId: string) {
  try {
    await databases.deleteDocument(
      DATABASE_ID,
      COLLECTIONS.LANDING_PAGES,
      pageId
    );

    return { success: true };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

// ============================================
// PUBLISHED SITES
// ============================================

export async function getPublishedSite(siteId: string) {
  try {
    const data = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      siteId
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function publishSite(siteData: Record<string, any>) {
  try {
    const data = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      ID.unique(),
      {
        ...siteData,
        published_at: new Date().toISOString(),
      }
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function unpublishSite(siteId: string) {
  try {
    await databases.deleteDocument(
      DATABASE_ID,
      COLLECTIONS.PUBLISHED_SITES,
      siteId
    );

    return { success: true };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

// ============================================
// TEMPLATES
// ============================================

export async function getAllTemplates() {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.TEMPLATES,
      [
        Query.equal('is_active', true),
        Query.orderAsc('price_tier')
      ]
    );

    return { success: true, data: response.documents || [] };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function getTemplatesByCategory(category: string) {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.TEMPLATES,
      [
        Query.equal('category', category),
        Query.equal('is_active', true),
        Query.orderAsc('price_tier')
      ]
    );

    return { success: true, data: response.documents || [] };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function getTemplate(templateId: string) {
  try {
    const data = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.TEMPLATES,
      templateId
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

// ============================================
// SUBSCRIPTIONS
// ============================================

export async function getUserSubscription(userId: string) {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      [
        Query.equal('user_id', userId),
        Query.equal('status', 'active')
      ]
    );

    return { success: true, data: response.documents[0] || null };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function createSubscription(subscriptionData: Record<string, any>) {
  try {
    const data = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      ID.unique(),
      subscriptionData
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function updateSubscription(subscriptionId: string, updates: Record<string, any>) {
  try {
    const data = await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      subscriptionId,
      { ...updates, updated_at: new Date().toISOString() }
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function cancelSubscription(subscriptionId: string) {
  try {
    const data = await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.SUBSCRIPTIONS,
      subscriptionId,
      {
        cancel_at_period_end: true,
        updated_at: new Date().toISOString(),
      }
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

// ============================================
// TEMPLATE VERSIONS
// ============================================

export async function getTemplateVersions(userId: string) {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.TEMPLATE_VERSIONS,
      [
        Query.equal('user_id', userId),
        Query.orderDesc('created_at')
      ]
    );

    return { success: true, data: response.documents || [] };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

export async function saveTemplateVersion(versionData: Record<string, any>) {
  try {
    const data = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.TEMPLATE_VERSIONS,
      ID.unique(),
      versionData
    );

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: handleAppwriteError(error) };
  }
}

// Aliases para compatibilidad con código existente
export const getUserSites = getUserLandingPages;
export const getSite = getLandingPage;
export const createSite = createLandingPage;
export const updateSite = updateLandingPage;
export const deleteSite = deleteLandingPage;
