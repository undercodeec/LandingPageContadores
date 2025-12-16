// ============================================
// PREGUNTAS RÁPIDAS PREDEFINIDAS
// Para implementar botones de sugerencias en el chat
// ============================================

export interface QuickPrompt {
  id: string;
  icon: string;
  text: string;
  prompt: string;
  category: 'pricing' | 'features' | 'support' | 'general';
}

/**
 * Preguntas rápidas que los usuarios pueden hacer con un clic
 */
export const QUICK_PROMPTS: QuickPrompt[] = [
  // PRICING
  {
    id: 'plans',
    icon: '💰',
    text: 'Ver planes',
    prompt: '¿Cuáles son los planes disponibles y sus precios?',
    category: 'pricing',
  },
  {
    id: 'express-plan',
    icon: '⚡',
    text: 'Plan Express',
    prompt: '¿Qué incluye el plan Express de $150?',
    category: 'pricing',
  },
  {
    id: 'premium-plan',
    icon: '⭐',
    text: 'Plan Premium',
    prompt: 'Cuéntame sobre el plan Premium',
    category: 'pricing',
  },
  {
    id: 'custom-plan',
    icon: '🚀',
    text: 'Plan Custom',
    prompt: '¿Para quién es el plan Custom?',
    category: 'pricing',
  },

  // FEATURES
  {
    id: 'how-it-works',
    icon: '🔧',
    text: '¿Cómo funciona?',
    prompt: '¿Cómo funciona el proceso de creación de landing page?',
    category: 'features',
  },
  {
    id: 'responsive',
    icon: '📱',
    text: 'Responsive',
    prompt: '¿El diseño es responsive para móviles?',
    category: 'features',
  },
  {
    id: 'seo',
    icon: '🔍',
    text: 'SEO',
    prompt: '¿Incluye optimización SEO?',
    category: 'features',
  },
  {
    id: 'customization',
    icon: '🎨',
    text: 'Personalización',
    prompt: '¿Puedo personalizar el diseño después?',
    category: 'features',
  },
  {
    id: 'domain',
    icon: '🌐',
    text: 'Dominio propio',
    prompt: '¿Puedo usar mi propio dominio?',
    category: 'features',
  },

  // SUPPORT
  {
    id: 'time',
    icon: '⏱️',
    text: 'Tiempo de entrega',
    prompt: '¿Cuánto tiempo tarda en estar lista mi landing page?',
    category: 'support',
  },
  {
    id: 'support-hours',
    icon: '💬',
    text: 'Soporte',
    prompt: '¿Qué tipo de soporte ofrecen?',
    category: 'support',
  },
  {
    id: 'changes',
    icon: '✏️',
    text: 'Cambios',
    prompt: '¿Puedo hacer cambios después de publicar?',
    category: 'support',
  },

  // GENERAL
  {
    id: 'why-us',
    icon: '✨',
    text: '¿Por qué elegirnos?',
    prompt: '¿Por qué debería elegir LandingPage.ec?',
    category: 'general',
  },
  {
    id: 'accountants',
    icon: '📊',
    text: 'Para contadores',
    prompt: '¿Por qué es especial para contadores?',
    category: 'general',
  },
  {
    id: 'get-started',
    icon: '🚀',
    text: 'Comenzar',
    prompt: 'Quiero empezar, ¿qué debo hacer?',
    category: 'general',
  },
];

/**
 * Obtener preguntas por categoría
 */
export function getPromptsByCategory(category: QuickPrompt['category']): QuickPrompt[] {
  return QUICK_PROMPTS.filter((p) => p.category === category);
}

/**
 * Obtener pregunta por ID
 */
export function getPromptById(id: string): QuickPrompt | undefined {
  return QUICK_PROMPTS.find((p) => p.id === id);
}

/**
 * Obtener preguntas aleatorias
 */
export function getRandomPrompts(count: number = 3): QuickPrompt[] {
  const shuffled = [...QUICK_PROMPTS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Preguntas iniciales sugeridas (cuando el usuario abre el chat)
 */
export const INITIAL_SUGGESTIONS: QuickPrompt[] = [
  QUICK_PROMPTS.find((p) => p.id === 'plans')!,
  QUICK_PROMPTS.find((p) => p.id === 'how-it-works')!,
  QUICK_PROMPTS.find((p) => p.id === 'get-started')!,
];

/**
 * Categorías con metadata
 */
export const PROMPT_CATEGORIES = {
  pricing: {
    label: 'Precios',
    icon: '💰',
    color: 'teal',
  },
  features: {
    label: 'Características',
    icon: '✨',
    color: 'cyan',
  },
  support: {
    label: 'Soporte',
    icon: '💬',
    color: 'blue',
  },
  general: {
    label: 'General',
    icon: '📋',
    color: 'gray',
  },
} as const;
