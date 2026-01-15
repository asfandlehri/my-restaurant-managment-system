
import { createClient } from '@supabase/supabase-js';

// User provided Supabase project credentials
const supabaseUrl = 'https://pjvulrruchrwpwscwdbm.supabase.co';
const supabaseKey = 'sb_publishable_TJ9yHjmQFficZFdRJw-UDQ_m6DUFSn0';

export const supabase = createClient(supabaseUrl, supabaseKey);
