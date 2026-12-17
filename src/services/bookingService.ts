import { requireSupabase } from "@/services/supabaseClient";
import type { DbBookingStatus } from "@/utils/status";

export type BookingRecord = {
  id: string;
  room_id: string;
  tenant_id: string;
  status: DbBookingStatus;
  booking_date: string;
  requested_start_date: string;
  note: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
};

/**
 * Booking service skeleton.
 * Critical mutations (submit & approve/reject) must call atomic PostgreSQL RPC functions
 * agreed with the backend engineer to prevent double booking (Charter Section 11.2).
 */
export const bookingService = {
  async submitBooking(payload: {
    roomId: string;
    requestedStartDate: string;
    note?: string;
  }) {
    const client = requireSupabase();
    const { data, error } = await client.rpc("submit_booking", {
      p_room_id: payload.roomId,
      p_requested_start_date: payload.requestedStartDate,
      p_note: payload.note ?? null,
    });
    if (error) throw error;
    return data;
  },

  async reviewBooking(payload: { bookingId: string; decision: "approved" | "rejected" }) {
    const client = requireSupabase();
    const { data, error } = await client.rpc("review_booking", {
      p_booking_id: payload.bookingId,
      p_decision: payload.decision,
    });
    if (error) throw error;
    return data;
  },

  async listMine(): Promise<BookingRecord[]> {
    const client = requireSupabase();
    const { data, error } = await client
      .from("bookings")
      .select(
        "id, room_id, tenant_id, status, booking_date, requested_start_date, note, reviewed_by, reviewed_at",
      )
      .order("booking_date", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },
};
