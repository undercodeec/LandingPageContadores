
import { Client, Databases } from 'node-appwrite';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const APPWRITE_ENDPOINT = process.env.APPWRITE_ENDPOINT || 'https://appwrite-landing-36dbcbba950901e9.bnex.cloud/v1';
const APPWRITE_PROJECT_ID = process.env.APPWRITE_PROJECT_ID || '6965ad1f002dda3bbcd2';
const APPWRITE_API_KEY = process.env.APPWRITE_API_KEY;
const DATABASE_ID = 'landing-pages';

if (!APPWRITE_API_KEY) {
    console.error('❌ Error: APPWRITE_API_KEY no encontrada');
    process.exit(1);
}

const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID)
    .setKey(APPWRITE_API_KEY);

const databases = new Databases(client);

async function checkAppwrite() {
    console.log('🔍 Checking Appwrite State...');

    try {
        // 1. Check Collections
        const collections = await databases.listCollections(DATABASE_ID);
        console.log('\n📂 Collections found:', collections.total);
        collections.collections.forEach(c => console.log(` - ${c.name} (${c.$id})`));

        // 2. Check Templates
        console.log('\n📄 Checking Templates Collection...');
        try {
            const templates = await databases.listDocuments(DATABASE_ID, 'templates');
            console.log(`Documents: ${templates.total}`);
            if (templates.total > 0) {
                console.log(' Sample Document Attributes:');
                console.log(Object.keys(templates.documents[0]));
            } else {
                console.warn('⚠️ No templates found!');
            }

            // Check Attributes
            const tAttrs = await databases.listAttributes(DATABASE_ID, 'templates');
            console.log(' Attributes defined:', tAttrs.attributes.map((a: any) => a.key).join(', '));
        } catch (e: any) {
            console.error('❌ Error checking templates:', e.message);
        }

        // 3. Check Landing Pages Attributes
        console.log('\n📑 Checking Landing Pages Schema...');
        try {
            const lpAttrs = await databases.listAttributes(DATABASE_ID, 'landing_pages');
            console.log(' Attributes defined:', lpAttrs.attributes.map((a: any) => a.key).join(', '));
        } catch (e: any) {
            console.error('❌ Error checking landing_pages:', e.message);
        }

    } catch (error: any) {
        console.error('❌ Fatal Error:', error.message);
    }
}

checkAppwrite();
