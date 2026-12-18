export type View = "home" | "rooms" | "detail" | "login" | "register" | "booking" | "owner" | "tenant";

export type RoomStatus = "Tersedia" | "Dipesan" | "Terisi" | "Perbaikan";

export type BadgeStatus =
  | RoomStatus
  | "Menunggu persetujuan"
  | "Menunggu"
  | "Disetujui"
  | "Ditolak"
  | "Lunas"
  | "Belum dibayar"
  | "Terlambat"
  | "Dikirim"
  | "Diproses"
  | "Selesai"
  | "Aktif"
  | "Diarsipkan";

export type DataState = "normal" | "loading" | "empty" | "error";

export type Room = {
  id: number;
  price: number;
  status: RoomStatus;
  floor: number;
  facilities: string[];
  variant: number;
  archived?: boolean;
};

export type Booking = {
  id: string;
  name: string;
  room: number;
  date: string;
  start: string;
  status: string;
  phone?: string;
  email?: string;
  note?: string;
  duration?: string;
  checkedIn?: boolean;
};

export type Stay = {
  id: string;
  tenantName: string;
  room: number;
  start: string;
  end: string;
  status: "Aktif" | "Selesai";
};

export type Bill = {
  id: string;
  tenant: string;
  room: number;
  period: string;
  amount: number;
  due: string;
  status: string;
  payment: string;
};

export type Announcement = {
  id: string;
  title: string;
  date: string;
  body: string;
  archived: boolean;
  response: string;
};

export type Complaint = {
  id: string;
  room: number;
  date: string;
  title: string;
  status: string;
  description: string;
  response: string;
};

export type Review = {
  id: string;
  author: string;
  roleLabel: string;
  rating: number;
  comment: string;
  date: string;
};

export type PropertyProfile = {
  name: string;
  phone: string;
  address: string;
  description: string;
  photo: string;
  facilities: string[];
};

export type TenantProfileData = {
  name: string;
  phone: string;
  email: string;
  emergency: string;
};

export type DemoData = {
  rooms: Room[];
  bookings: Booking[];
  stays: Stay[];
  bills: Bill[];
  announcements: Announcement[];
  complaints: Complaint[];
  reviews: Review[];
  profile: PropertyProfile;
  tenant: TenantProfileData;
};

export type UpdateData = <K extends keyof DemoData>(
  key: K,
  update: (current: DemoData[K]) => DemoData[K],
) => void;
