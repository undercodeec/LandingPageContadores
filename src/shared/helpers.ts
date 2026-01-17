/**
 * SHARED HELPERS - Utility functions for the unified rendering system
 * 
 * These functions work identically in frontend and backend.
 */

import type { PageData, ButtonAction, TextStyle, ImageSize } from './types';

// ============================================
// TEXT HELPERS
// ============================================

/**
 * Get text content with fallback to default value.
 * Supports prefixed IDs (pc-*, mm-*, etc.)
 */
export function getText(data: PageData, id: string, defaultValue: string): string {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.texts[id] || data.texts[prefixedId] || data.texts[unprefixedId] || defaultValue;
}

/**
 * Get text style for an element.
 */
export function getTextStyle(data: PageData, id: string): TextStyle | undefined {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.textStyles[id] || data.textStyles[prefixedId] || data.textStyles[unprefixedId];
}

// ============================================
// IMAGE HELPERS
// ============================================

/**
 * Get image URL with fallback to default value.
 */
export function getImageUrl(data: PageData, id: string, defaultUrl: string): string {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  const img = data.images[id] || data.images[prefixedId] || data.images[unprefixedId];
  if (!img) return defaultUrl;
  
  return typeof img === 'string' ? img : img.url || defaultUrl;
}

/**
 * Get image size.
 */
export function getImageSize(data: PageData, id: string): ImageSize | undefined {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.imageSizes[id] || data.imageSizes[prefixedId] || data.imageSizes[unprefixedId];
}

// ============================================
// COLOR HELPERS
// ============================================

/**
 * Get color value with fallback to default.
 */
export function getColor(data: PageData, id: string, defaultColor: string): string {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.colors[id] || data.colors[prefixedId] || data.colors[unprefixedId] || defaultColor;
}

// ============================================
// BUTTON HELPERS
// ============================================

/**
 * Get button action configuration.
 */
export function getButtonAction(data: PageData, id: string): ButtonAction | undefined {
  const prefixedId = id.startsWith('pc-') ? id : `pc-${id}`;
  const unprefixedId = id.startsWith('pc-') ? id.replace('pc-', '') : id;
  
  return data.buttonActions[id] || data.buttonActions[prefixedId] || data.buttonActions[unprefixedId];
}

/**
 * Get border radius for a button.
 */
export function getBorderRadius(data: PageData, id: string, defaultRadius: string): string {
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

// ============================================
// LAYOUT HELPERS
// ============================================

/**
 * Check if a section is deleted.
 */
export function isSectionDeleted(data: PageData, sectionId: string): boolean {
  return data.deletedSections.includes(sectionId);
}

/**
 * Check if an element is deleted.
 */
export function isElementDeleted(data: PageData, elementId: string): boolean {
  return data.deletedElements.includes(elementId);
}

/**
 * Get layout swap state for a section.
 */
export function getLayoutSwap(data: PageData, sectionId: string): boolean {
  return data.layoutSwaps[sectionId] || false;
}

/**
 * Get the section order.
 */
export function getSectionOrder(data: PageData, defaultOrder: string[]): string[] {
  return data.sectionOrder.length > 0 ? data.sectionOrder : defaultOrder;
}

// ============================================
// HTML ESCAPE (for SSR safety)
// ============================================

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

// ============================================
// CONVERSION HELPERS
// ============================================

/**
 * Convert TemplateChanges from the editor context to PageData format.
 * This ensures the same data format is used throughout the system.
 */
export function templateChangesToPageData(
  changes: Record<string, any>,
  templateType: string,
  templateName: string
): PageData {
  return {
    templateType,
    templateName,
    texts: changes.texts || {},
    images: changes.images || {},
    imageSizes: changes.imageSizes || {},
    videos: changes.videos || {},
    colors: changes.colors || {},
    textStyles: changes.textStyles || {},
    borderRadius: changes.borderRadius || {},
    buttonActions: changes.buttonActions || {},
    sectionOrder: changes.sectionOrder || [],
    servicesOrder: changes.servicesOrder || [],
    layoutSwaps: changes.layoutSwaps || {},
    deletedSections: changes.deletedSections || [],
    deletedElements: changes.deletedElements || [],
    widgets: changes.widgets || [],
    sections: changes.sections || [],
    customServices: changes.customServices || [],
    serviceImages: changes.serviceImages || {},
    serviceImageSizes: changes.serviceImageSizes || {},
    socialNetworks: changes.socialNetworks || [],
    contactInfo: changes.contactInfo || [],
    dynamicListItems: changes.dynamicListItems || {},
    iconChanges: changes.iconChanges || {},
    selectOptions: changes.selectOptions || {},
    replacedForms: changes.replacedForms || {},
    formFields: changes.formFields || {},
  };
}
