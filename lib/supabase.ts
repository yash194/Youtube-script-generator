import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zkwoxzfnuumbbxkqhoii.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inprd294emZudXVtYmJ4a3Fob2lpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg3Mzg3NzYsImV4cCI6MjA2NDMxNDc3Nn0.V5uCwusu4Fd8gmoClWkD_Pny94Vdo9pv3GfLKYvMUzE';

export const supabase = createClient(supabaseUrl, supabaseKey);
