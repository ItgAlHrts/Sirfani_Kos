import type { BadgeStatus, RoomStatus } from "@/types";

/** Canonical room status values used in the database schema (Charter 10.4). */
export type DbRoomStatus = "available" | "reserved" | "occupied" | "maintenance";
export type DbBookingStatus = "pending" | "approved" | "rejected" | "cancelled";
export type DbPaymentStatus = "unpaid" | "paid" | "overdue";
export type DbComplaintStatus = "submitted" | "in_progress" | "resolved";

export const ROOM_STATUSES: RoomStatus[] = ["Tersedia", "Dipesan", "Terisi", "Perbaikan"];

export const ROOM_STATUS_TO_UI: Record<DbRoomStatus, RoomStatus> = {
  available: "Tersedia",
  reserved: "Dipesan",
  occupied: "Terisi",
  maintenance: "Perbaikan",
};

export const ROOM_STATUS_TO_DB: Record<RoomStatus, DbRoomStatus> = {
  Tersedia: "available",
  Dipesan: "reserved",
  Terisi: "occupied",
  Perbaikan: "maintenance",
};

export const BOOKING_STATUS_TO_UI: Record<DbBookingStatus, BadgeStatus> = {
  pending: "Menunggu",
  approved: "Disetujui",
  rejected: "Ditolak",
  cancelled: "Diarsipkan",
};

export const PAYMENT_STATUS_TO_UI: Record<DbPaymentStatus, BadgeStatus> = {
  unpaid: "Belum dibayar",
  paid: "Lunas",
  overdue: "Terlambat",
};

export const COMPLAINT_STATUS_TO_UI: Record<DbComplaintStatus, BadgeStatus> = {
  submitted: "Dikirim",
  in_progress: "Diproses",
  resolved: "Selesai",
};
