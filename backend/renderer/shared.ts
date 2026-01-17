/**
 * SHARED TYPES FOR BACKEND SSR
 * 
 * These types mirror the frontend shared types for consistency.
 * They define the PageData structure used by the unified renderer.
 */

// ============================================
// BUTTON ACTIONS
// ============================================

export interface ButtonAction {
  type: 'phone' | 'whatsapp' | 'redirect';
  phoneNumber?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  redirectUrl?: string;
}

// ============================================
// CUSTOM SERVICES
// ============================================

export interface CustomService {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  items: string[];
}

// ============================================
// MAIN PAGE DATA
// ============================================

export interface PageData {
  templateType?: string;
  templateName?: string;
  texts?: Record<string, string>;
  images?: Record<string, { url: string }>;
  imageSizes?: Record<string, { width: number; height: number }>;
  videos?: Record<string, { url: string }>;
  colors?: Record<string, string>;
  textStyles?: Record<string, any>;
  borderRadius?: Record<string, string>;
  buttonActions?: Record<string, ButtonAction>;
  sectionOrder?: string[];
  servicesOrder?: string[];
  layoutSwaps?: Record<string, boolean>;
  deletedSections?: string[];
  deletedElements?: string[];
  widgets?: any[];
  sections?: any[];
  customServices?: CustomService[];
  serviceImages?: Record<string, { url: string }>;
  serviceImageSizes?: Record<string, any>;
  socialNetworks?: any[];
  contactInfo?: any[];
  dynamicListItems?: Record<string, any[]>;
  iconChanges?: Record<string, string>;
  selectOptions?: Record<string, any[]>;
  replacedForms?: Record<string, boolean>;
  formFields?: Record<string, any[]>;
  // SEO fields
  seoTitle?: string;
  seoDescription?: string;
  // Legacy fields
  [key: string]: unknown;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get text content with fallback to default value.
 */
export function getText(data: PageData, id: string, defaultValue: string): string {
  if (!data.texts) return defaultValue;
  
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.texts[id] || data.texts[prefixedId] || data.texts[unprefixedId] || defaultValue;
}

/**
 * Get image URL with fallback to default value.
 */
export function getImageUrl(data: PageData, id: string, defaultUrl: string): string {
  if (!data.images) return defaultUrl;
  
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  const img = data.images[id] || data.images[prefixedId] || data.images[unprefixedId];
  if (!img) return defaultUrl;
  
  return typeof img === 'string' ? img : img.url || defaultUrl;
}

/**
 * Get color value with fallback to default.
 */
export function getColor(data: PageData, id: string, defaultColor: string): string {
  if (!data.colors) return defaultColor;
  
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.colors[id] || data.colors[prefixedId] || data.colors[unprefixedId] || defaultColor;
}

/**
 * Get button action configuration.
 */
export function getButtonAction(data: PageData, id: string): ButtonAction | undefined {
  if (!data.buttonActions) return undefined;
  
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.buttonActions[id] || data.buttonActions[prefixedId] || data.buttonActions[unprefixedId];
}

/**
 * Get border radius for a button.
 */
export function getBorderRadius(data: PageData, id: string, defaultRadius: string): string {
  if (!data.borderRadius) return defaultRadius;
  
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.borderRadius[id] || data.borderRadius[prefixedId] || data.borderRadius[unprefixedId] || defaultRadius;
}

/**
 * Generate the href for a button based on its action.
 */
export function getButtonHref(action: ButtonAction | undefined, defaultPhone: string = ''): string {
  if (!action) return '#';
  
  switch (action.type) {
    case 'phone':
      return `tel:${action.phoneNumber || defaultPhone}`;
    case 'whatsapp':
      const num = action.whatsappNumber || defaultPhone;
      const msg = action.whatsappMessage || '';
      return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    case 'redirect':
      return action.redirectUrl || '#';
    default:
      return '#';
  }
}

/**
 * Check if a section is deleted.
 */
export function isSectionDeleted(data: PageData, sectionId: string): boolean {
  return data.deletedSections?.includes(sectionId) || false;
}

/**
 * Get layout swap state for a section.
 */
export function getLayoutSwap(data: PageData, sectionId: string): boolean {
  return data.layoutSwaps?.[sectionId] || false;
}

/**
 * Escape HTML special characters for safe rendering.
 */
export function escapeHtml(text: string | null | undefined): string {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
