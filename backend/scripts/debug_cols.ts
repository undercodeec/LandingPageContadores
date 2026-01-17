
import { Client, Databases } from 'node-appwrite';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT!)
    .setProject(process.env.APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const databases = new Databases(client);
const DATABASE_ID = 'landing-pages';

async function listCols() {
    try {
        console.log('--- START COLLECTIONS ---');
        const cols = await databases.listCollections(DATABASE_ID);
        cols.collections.forEach(c => {
            console.log(`ID: ${c.$id} | Name: ${c.name}`);
        });
        console.log('--- END COLLECTIONS ---');
        
        console.log('--- START TEMPLATES MSG ---');
        try {
            const temps = await databases.listDocuments(DATABASE_ID, 'templates');
            console.log(`Templates count: ${temps.total}`);
        } catch(e: any) {
            console.log(`Templates error: ${e.message}`);
        }
        console.log('--- END TEMPLATES MSG ---');

    } catch (error: any) {
        console.error('Error:', error.message);
    }
}
listCols();
