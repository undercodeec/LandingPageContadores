/**
 * SHARED MODULE - Public API
 * 
 * Export all shared types, helpers, and components
 */

// Types
export * from './types';

// Helpers
export * from './helpers';

// Component Registry
export { ComponentRegistry, DEFAULT_SECTION_ORDER, getComponentForSection, isValidSectionId } from './componentRegistry';

// Main Renderer
export { PageRenderer } from './PageRenderer';

// Pure Section Components
export { HeroSectionPure } from './sections/HeroSectionPure';
export { QuickLinksSectionPure } from './sections/QuickLinksSectionPure';
export { ServicesSectionPure } from './sections/ServicesSectionPure';
export { AboutSectionPure } from './sections/AboutSectionPure';
export { TaxLawsSectionPure } from './sections/TaxLawsSectionPure';
export { ContactSectionPure } from './sections/ContactSectionPure';
export { FooterSectionPure } from './sections/FooterSectionPure';
