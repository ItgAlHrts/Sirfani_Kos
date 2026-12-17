import { requireSupabase } from "@/services/supabaseClient";

export type UserRole = "owner" | "tenant";

export type ProfileRecord = {
  id: string;
  full_name: string;
  phone: string | null;
  role: UserRole;
  created_at: string;
};

/** Authentication and user profile queries backed by Supabase Auth. */
export const authService = {
  async signIn(email: string, password: string) {
    const client = requireSupabase();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  async signUp(payload: { email: string; password: string; fullName: string; phone: string }) {
    const client = requireSupabase();
    const { data, error } = await client.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          full_name: payload.fullName,
          phone: payload.phone,
        },
      },
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const client = requireSupabase();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  },

  async getCurrentProfile(userId: string): Promise<ProfileRecord | null> {
    const client = requireSupabase();
    const { data, error } = await client
      .from("profiles")
      .select("id, full_name, phone, role, created_at")
      .eq("id", userId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },
};
