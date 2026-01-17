/**
 * SHARED TYPES - Unified Rendering System
 * 
 * These types are used by both the frontend editor and backend renderer
 * to ensure pixel-perfect consistency between preview and build.
 */

// ============================================
// CORE CONTENT TYPES
// ============================================

export interface TextContent {
  [key: string]: string;
}

export interface ImageContent {
  [key: string]: {
    url: string;
    file?: File; // Only present in frontend, stripped before sending to backend
  };
}

export interface ImageSize {
  width: number;
  height: number;
}

export interface ColorContent {
  [key: string]: string;
}

export interface TextStyle {
  fontSize?: string;
  color?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
}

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
// SOCIAL & CONTACT
// ============================================

export interface SocialNetwork {
  id: string;
  type: string;
  url: string;
}

export interface ContactInfo {
  id: string;
  type: string;
  label: string;
  content: string;
  color?: string;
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
// WIDGETS & SECTIONS
// ============================================

export interface Widget {
  id: string;
  type: 'text' | 'image' | 'video' | 'button';
  content: string;
  insertAfter: string;
  url?: string;
  buttonColor?: string;
  buttonAction?: ButtonAction;
}

export interface SectionWidget {
  id: string;
  type: 'text' | 'image' | 'video';
  content: string;
}

export interface SectionColumn {
  id: string;
  width: string;
  widgets: SectionWidget[];
}

export type ColumnLayout = '1' | '2' | '3' | '1-2' | '2-1';

export interface CustomSection {
  id: string;
  layout: ColumnLayout;
  position: number;
  columns?: SectionColumn[];
}

// ============================================
// FORM FIELDS
// ============================================

export interface SelectOption {
  value: string;
  label: string;
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'number';
  label: string;
  placeholder: string;
  required: boolean;
  name: string;
}

export interface DynamicListItem {
  id: string;
  content: string;
  icon?: string;
}

// ============================================
// MAIN PAGE DATA (SINGLE SOURCE OF TRUTH)
// ============================================

/**
 * This is the complete data structure that represents a page.
 * Both the editor and the build generator use this exact same structure.
 */
export interface PageData {
  // Template identification
  templateType: string;
  templateName: string;
  
  // Core content
  texts: TextContent;
  images: ImageContent;
  imageSizes: Record<string, ImageSize>;
  videos: Record<string, { url: string }>;
  colors: ColorContent;
  textStyles: Record<string, TextStyle>;
  borderRadius: Record<string, string>;
  
  // Button configurations
  buttonActions: Record<string, ButtonAction>;
  
  // Layout & ordering
  sectionOrder: string[];
  servicesOrder: string[];
  layoutSwaps: Record<string, boolean>;
  deletedSections: string[];
  deletedElements: string[];
  
  // Custom content
  widgets: Widget[];
  sections: CustomSection[];
  customServices: CustomService[];
  serviceImages: Record<string, { url: string }>;
  serviceImageSizes: Record<string, ImageSize>;
  socialNetworks: SocialNetwork[];
  contactInfo: ContactInfo[];
  
  // Dynamic elements
  dynamicListItems: Record<string, DynamicListItem[]>;
  iconChanges: Record<string, string>;
  selectOptions: Record<string, SelectOption[]>;
  replacedForms: Record<string, boolean>;
  formFields: Record<string, FormField[]>;
}

// ============================================
// SECTION PROPS (for shared components)
// ============================================

/**
 * Props passed to each section component.
 * In editor mode, these are wrapped with editable handlers.
 * In build mode, they render static content.
 */
export interface SectionProps {
  data: PageData;
  isEditing?: boolean;
}

/**
 * Props for the main page renderer.
 */
export interface PageRendererProps {
  data: PageData;
  isEditing?: boolean;
}

// ============================================
// HELPER TYPE GUARDS
// ============================================

export function isValidPageData(obj: unknown): obj is PageData {
  if (!obj || typeof obj !== 'object') return false;
  const data = obj as Record<string, unknown>;
  return (
    typeof data.templateType === 'string' &&
    typeof data.texts === 'object' &&
    typeof data.images === 'object'
  );
}

// ============================================
// DEFAULT VALUES
// ============================================

export const DEFAULT_PAGE_DATA: PageData = {
  templateType: 'professional-classic',
  templateName: 'Professional Classic',
  texts: {},
  images: {},
  imageSizes: {},
  videos: {},
  colors: {},
  textStyles: {},
  borderRadius: {},
  buttonActions: {},
  sectionOrder: ['hero', 'quicklinks', 'services', 'about', 'taxlaws', 'contact'],
  servicesOrder: [],
  layoutSwaps: {},
  deletedSections: [],
  deletedElements: [],
  widgets: [],
  sections: [],
  customServices: [],
  serviceImages: {},
  serviceImageSizes: {},
  socialNetworks: [],
  contactInfo: [],
  dynamicListItems: {},
  iconChanges: {},
  selectOptions: {},
  replacedForms: {},
  formFields: {},
};
