import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://fznbbcnsiprbzfijpmrc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6bmJiY25zaXByYnpmaWpwbXJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwNjY3MjMsImV4cCI6MjA4MjY0MjcyM30.3_x31Eba8-NmztffG8mkoSal2RGXHKI_pEvX3FEKoH0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});