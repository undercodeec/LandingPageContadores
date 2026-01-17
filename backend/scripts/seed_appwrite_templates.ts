
import { Client, Databases, ID, Query } from 'node-appwrite';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Cargar variables de entorno
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const APPWRITE_ENDPOINT = process.env.APPWRITE_ENDPOINT || 'https://appwrite-landing-36dbcbba950901e9.bnex.cloud/v1';
const APPWRITE_PROJECT_ID = process.env.APPWRITE_PROJECT_ID || '6965ad1f002dda3bbcd2';
const APPWRITE_API_KEY = process.env.APPWRITE_API_KEY;
const DATABASE_ID = 'landing-pages';
const TEMPLATE_COLLECTION_ID = 'templates';

if (!APPWRITE_API_KEY) {
    console.error('❌ Error: APPWRITE_API_KEY no encontrada');
    process.exit(1);
}

const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID)
    .setKey(APPWRITE_API_KEY);

const databases = new Databases(client);

const templateData = [
    { 
        slug: 'professional-classic', 
        name: 'Professional Classic', 
        description: 'Template profesional y clásico para contadores',
        category: 'accounting',
        price_tier: 'basic',
        is_active: true,
        preview_url: 'https://placehold.co/600x400?text=Preview+Professional',
        thumbnail_url: 'https://placehold.co/300x200?text=Thumb+Professional',
        features: ['Diseño limpio', 'Sección de servicios', 'Formulario de contacto']
    },
    { 
        slug: 'modern-minimalist', 
        name: 'Modern Minimalist', 
        description: 'Diseño moderno y minimalista',
        category: 'accounting',
        price_tier: 'basic',
        is_active: true,
        preview_url: 'https://placehold.co/600x400?text=Preview+Minimalist',
        thumbnail_url: 'https://placehold.co/300x200?text=Thumb+Minimalist',
        features: ['Minimalista', 'Carga rápida', 'Responsive']
    },
    { 
        slug: 'corporate-elite', 
        name: 'Corporate Elite', 
        description: 'Diseño corporativo premium',
        category: 'accounting',
        price_tier: 'premium',
        is_active: true,
        preview_url: 'https://placehold.co/600x400?text=Preview+Corporate',
        thumbnail_url: 'https://placehold.co/300x200?text=Thumb+Corporate',
        features: ['Premium', 'Animaciones', 'Multi-página']
    },
    { 
        slug: 'trust-builder', 
        name: 'Trust Builder', 
        description: 'Enfoque en generar confianza y autoridad',
        category: 'accounting',
        price_tier: 'basic',
        is_active: true,
        preview_url: 'https://placehold.co/600x400?text=Preview+Trust',
        thumbnail_url: 'https://placehold.co/300x200?text=Thumb+Trust',
        features: ['Testimonios destacados', 'Certificaciones', 'Blog']
    },
    { 
        slug: 'executive-pro', 
        name: 'Executive Pro', 
        description: 'Para profesionales con enfoque ejecutivo',
        category: 'accounting',
        price_tier: 'premium',
        is_active: true,
        preview_url: 'https://placehold.co/600x400?text=Preview+Executive',
        thumbnail_url: 'https://placehold.co/300x200?text=Thumb+Executive',
        features: ['Elegante', 'Portafolio', 'Agenda integrada']
    }
];

async function seedTemplates() {
    console.log('🌱 Iniciando seeding de templates en Appwrite...');

    for (const t of templateData) {
        try {
            // Verificar si ya existe por slug (preferible) o nombre
            const existing = await databases.listDocuments(
                DATABASE_ID,
                TEMPLATE_COLLECTION_ID,
                [Query.equal('slug', t.slug)]
            );

            if (existing.total > 0) {
                console.log(`✅ El template "${t.name}" (${t.slug}) ya existe (ID: ${existing.documents[0].$id})`);
                continue;
            }

            console.log(`📝 Creando template: ${t.name}...`);
            const result = await databases.createDocument(
                DATABASE_ID,
                TEMPLATE_COLLECTION_ID,
                ID.unique(),
                {
                    name: t.name,
                    slug: t.slug,
                    description: t.description,
                    category: t.category,
                    price_tier: t.price_tier,
                    is_active: t.is_active,
                    preview_url: t.preview_url,
                    thumbnail_url: t.thumbnail_url,
                    features: t.features
                }
            );
            console.log(`✨ Template creado exitosamente: ${result.name} (ID: ${result.$id})`);
        } catch (error: any) {
            console.error(`❌ Error creando template "${t.name}":`, error.message);
        }
    }

    console.log('🏁 Proceso de seeding completado.');
}

seedTemplates();
