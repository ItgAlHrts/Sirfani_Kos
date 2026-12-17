import { requireSupabase } from "@/services/supabaseClient";
import type { DbRoomStatus } from "@/utils/status";

export type RoomRecord = {
  id: string;
  property_id: string;
  room_number: string;
  price: number;
  deposit: number | null;
  description: string | null;
  status: DbRoomStatus;
};

/** Room catalog and owner room management queries against the `rooms` table. */
export const roomService = {
  async listByProperty(propertyId: string): Promise<RoomRecord[]> {
    const client = requireSupabase();
    const { data, error } = await client
      .from("rooms")
      .select("id, property_id, room_number, price, deposit, description, status")
      .eq("property_id", propertyId)
      .order("room_number", { ascending: true });
    if (error) throw error;
    return data ?? [];
  },

  async getById(roomId: string): Promise<RoomRecord | null> {
    const client = requireSupabase();
    const { data, error } = await client
      .from("rooms")
      .select("id, property_id, room_number, price, deposit, description, status")
      .eq("id", roomId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },
};
