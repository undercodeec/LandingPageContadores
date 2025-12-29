import { z } from 'zod';

// Schema para guardar contenido del sitio
export const SaveContentSchema = z.object({
    // userId ya no es necesario en el body porque viene del token, pero lo dejamos opcional por si acaso el front lo envía
    userId: z.string().optional(),
    siteId: z.string().uuid().optional(),
    templateId: z.string(),
    name: z.string().min(1, "El nombre del sitio es requerido"),
    content: z.record(z.string(), z.any()).refine(val => Object.keys(val).length > 0, {
        message: "El contenido no puede estar vacío"
    }),
});

// Schema para publicar sitio
export const PublishSiteSchema = z.object({
    userId: z.string().optional(),
    templateVersionId: z.string().uuid().optional(),
    domainType: z.enum(['subdomain', 'custom']).default('subdomain'),
    domain: z.string().min(3, "El dominio debe tener al menos 3 caracteres")
        .regex(/^[a-z0-9-]+$/, "El dominio solo puede contener letras minúsculas, números y guiones"),
    customDomain: z.string().optional().nullable(),
    businessName: z.string().min(1, "El nombre del negocio es requerido"),
    emails: z.array(z.string().email("Email inválido")).optional(),
});

// Schema para guardar versión de plantilla
export const SaveTemplateVersionSchema = z.object({
    userId: z.string().optional(),
    landingPageId: z.string().uuid().optional().nullable(),
    changes: z.record(z.string(), z.any()),
    versionName: z.string().optional(),
});
