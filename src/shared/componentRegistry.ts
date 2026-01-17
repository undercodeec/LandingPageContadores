/**
 * COMPONENT REGISTRY - Maps section types to Pure components
 * 
 * This registry is the single source of truth for which components
 * render which sections. Used by both frontend preview and backend SSR.
 */

import React from 'react';
import type { PageData } from './types';

// Import pure section components
import { HeroSectionPure } from './sections/HeroSectionPure';
import { QuickLinksSectionPure } from './sections/QuickLinksSectionPure';
import { ServicesSectionPure } from './sections/ServicesSectionPure';
import { AboutSectionPure } from './sections/AboutSectionPure';
import { TaxLawsSectionPure } from './sections/TaxLawsSectionPure';
import { ContactSectionPure } from './sections/ContactSectionPure';
import { FooterSectionPure } from './sections/FooterSectionPure';

// Type for section components
type SectionComponent = React.ComponentType<{ data: PageData }>;

/**
 * Registry mapping section IDs to their components
 */
export const ComponentRegistry: Record<string, SectionComponent> = {
  'hero': HeroSectionPure,
  'quicklinks': QuickLinksSectionPure,
  'services': ServicesSectionPure,
  'about': AboutSectionPure,
  'taxlaws': TaxLawsSectionPure,
  'contact': ContactSectionPure,
  'footer': FooterSectionPure,
};

/**
 * Default section order for Professional Classic template
 */
export const DEFAULT_SECTION_ORDER = [
  'hero',
  'quicklinks',
  'services',
  'about',
  'taxlaws',
  'contact',
];

/**
 * Get the component for a section ID
 */
export function getComponentForSection(sectionId: string): SectionComponent | undefined {
  return ComponentRegistry[sectionId];
}

/**
 * Check if a section ID is valid
 */
export function isValidSectionId(sectionId: string): boolean {
  return sectionId in ComponentRegistry;
}

export default ComponentRegistry;
