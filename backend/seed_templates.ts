
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const supabaseUrl = process.env.SUPABASE_URL!;
const serviceRoleKey = process.env.SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, serviceRoleKey);

const templates = [
    {
        name: 'Professional Classic',
        category: 'accounting', // Guessing category
        description: 'A professional and classic template for accountants.',
        price_tier: 'basic',
        is_active: true,
        // We can let Supabase generate UUID, but we need to know it to map it.
        // However, the problem is the frontend sends the "slug".
        // If I insert "Professional Classic", the slug matching "professional-classic" won't happen unless I check strictly or use a slug column.
        // The previous error was "invalid input syntax for type uuid: "professional-classic"".
        // This implies the frontend is sending the slug as the ID.
        // If the frontend sends "professional-classic", I need to find the template that corresponds to it.
        // I will add a 'slug' field to the logic in my backend fix later.
        // But wait, the schema shown in Types.ts DOES NOT HAVE A SLUG.
        // It has `id`, `name`, `description`.
        // If I cannot change the schema to add `slug`, I should probably rely on `name` or `id`.
        // BUT the frontend is sending "professional-classic".
        // I will map this slug to the 'name' or I should just generate a UUID and update the frontend? No user wants flow test.

        // DECISION: I will insert them with a specific UUID if possible, OR I will insert them and then I will update my "save-content" logic to look them up by something.
        // Since I can't look up by slug (no column), I will use the `name` column to store the slug "professional-classic" for now? 
        // Or I can store "Professional Classic" as name and "professional-classic" as... description? No.

        // Best Approach: Store "professional-classic" as the NAME for now, so I can look it up.
        // Or, I can insert them and then hardcode the lookup map in the backend. 
        // Let's try to store the slug in the name for now to establish the link.
        // Actually, `ProfessionalClassicTemplateEditableV2` suggests the display name is "Professional Classic".
        // I will perform a lookup: if input is not UUID, try to find a template where `name` ILIKE input OR `description` contains input?

        // Simpler: I will insert the templates with their proper names, AND I will update `save-content` to look up by name.
        // If the frontend sends "professional-classic", I will accept that and map it.
        // Wait, if I insert "professional-classic" into `id` it clearly fails (it's UUID).

        // I'll insert them and print their IDs.
        // And I will update `buildEndpoints.ts` to map the slugs to these IDs.
    }
];

const templateData = [
    { slug: 'professional-classic', name: 'Professional Classic' },
    { slug: 'modern-minimalist', name: 'Modern Minimalist' },
    { slug: 'corporate-elite', name: 'Corporate Elite' },
    { slug: 'audit', name: 'Trust Builder' }, // Mapping 'audit' to 'Trust Builder' based on file names
    { slug: 'executive-pro', name: 'Executive Pro' }
];

async function seedTemplates() {
    console.log('Seeding templates...');

    for (const t of templateData) {
        // Check if exists by name
        const { data: existing } = await supabase
            .from('templates')
            .select('id')
            .eq('name', t.name)
            .single();

        if (!existing) {
            console.log(`Creating ${t.name}...`);
            const { data, error } = await supabase.from('templates').insert({
                name: t.name,
                description: `Template ${t.name}`,
                category: 'general',
                price_tier: 'basic',
                features: {},
                is_active: true
            }).select().single();

            if (error) {
                console.error(`Error creating ${t.name}:`, error.message);
            } else {
                console.log(`Created ${t.name} with ID: ${data.id}`);
            }
        } else {
            console.log(`Template ${t.name} already exists with ID: ${existing.id}`);
        }
    }
}

seedTemplates();
