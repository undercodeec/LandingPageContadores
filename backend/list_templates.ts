
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const supabaseUrl = process.env.SUPABASE_URL!;
const serviceRoleKey = process.env.SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function listTemplates() {
    const { data, error } = await supabase.from('templates').select('*');
    if (error) {
        console.error('Error:', error);
        return;
    }
    console.log('Templates:', JSON.stringify(data, null, 2));
}

listTemplates();
