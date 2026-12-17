import { requireSupabase } from "@/services/supabaseClient";

export type PropertyRecord = {
  id: string;
  owner_id: string;
  name: string;
  address: string;
  description: string | null;
  published: boolean;
  created_at: string;
};

/** Public and owner property queries against the `properties` table. */
export const propertyService = {
  async listPublished(): Promise<PropertyRecord[]> {
    const client = requireSupabase();
    const { data, error } = await client
      .from("properties")
      .select("id, owner_id, name, address, description, published, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async getById(propertyId: string): Promise<PropertyRecord | null> {
    const client = requireSupabase();
    const { data, error } = await client
      .from("properties")
      .select("id, owner_id, name, address, description, published, created_at")
      .eq("id", propertyId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },
};
