import { supabase } from './supabase.js';

export async function loadProfile() {
    const { data, error } = await supabase
        .from('site_profile')
        .select('*')
        .eq('id', 1)
        .abortSignal(AbortSignal.timeout(6000))
        .single();

    if (error) throw error;

    return data;
}