import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/**
 * Shared Supabase client using only the public anon/publishable key.
 * Remains null in local demo mode until VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

/** Returns the configured Supabase client or throws a clear configuration error. */
export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      "Supabase belum dikonfigurasi. Salin .env.example ke .env.local dan isi VITE_SUPABASE_URL serta VITE_SUPABASE_ANON_KEY.",
    );
  }
  return supabase;
}
