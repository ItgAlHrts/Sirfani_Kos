import { createContext, ReactNode, useContext, useState } from "react";
import type {
  Announcement,
  Bill,
  Booking,
  Complaint,
  DemoData,
  PropertyProfile,
  Review,
  Room,
  RoomStatus,
  Stay,
  TenantProfileData,
  UpdateData,
} from "@/types";
import { billDate, dateLabel, periodLabel } from "@/utils/format";

export const sharedFacilities = [
  "WiFi cepat",
  "Dapur bersama",
  "CCTV",
  "Laundry",
  "Parkir motor",
  "Area jemur",
];

const rooms: Room[] = Array.from({ length: 20 }, (_, index) => {
  const statuses: RoomStatus[] = [
    "Tersedia",
    "Tersedia",
    "Terisi",
    "Dipesan",
    "Tersedia",
    "Terisi",
    "Tersedia",
    "Perbaikan",
    "Terisi",
    "Tersedia",
  ];
  return {
    id: 101 + index,
    price: index % 3 === 0 ? 1500000 : index % 3 === 1 ? 1750000 : 2000000,
    status: statuses[index % statuses.length],
    floor: index < 10 ? 1 : 2,
    facilities: index % 2 === 0 ? ["AC", "WiFi", "K. Mandi"] : ["Kipas", "WiFi", "K. Mandi"],
    variant: index % 4,
  };
});

const year = new Date().getFullYear();

export const demoLease = {
  start: dateLabel(new Date(year, 0, 1)),
  end: dateLabel(new Date(year, 11, 31)),
};

export const demoTenants = [
  { name: "Nadia Putri", room: 101 },
  { name: "Bagas Adi", room: 106 },
  { name: "Salsa Kirana", room: 113 },
  { name: "Dewi Lestari", room: 109 },
  { name: "Rizky Ananda", room: 116 },
];

const initialStays: Stay[] = demoTenants.map((item, idx) => ({
  id: `STAY-10${idx + 1}`,
  tenantName: item.name,
  room: item.room,
  start: demoLease.start,
  end: demoLease.end,
  status: "Aktif",
}));

const bookings: Booking[] = [
  {
    id: "BK-0182",
    name: "Rafi Pratama",
    room: 105,
    date: dateLabel(billDate(0, -2)),
    start: dateLabel(billDate(0, 6)),
    status: "Menunggu",
    duration: "6",
    phone: "0812 7788 9900",
    email: "rafi@email.com",
  },
  {
    id: "BK-0181",
    name: "Dinda Ayu",
    room: 111,
    date: dateLabel(billDate(0, -3)),
    start: dateLabel(billDate(0, 4)),
    status: "Disetujui",
    duration: "12",
    phone: "0813 4455 6677",
    email: "dinda@email.com",
  },
  {
    id: "BK-0179",
    name: "Farhan Akbar",
    room: 102,
    date: dateLabel(billDate(0, -5)),
    start: dateLabel(billDate(0, 7)),
    status: "Ditolak",
    duration: "3",
  },
];

const bills: Bill[] = [
  {
    id: "INV-101-A",
    tenant: "Nadia Putri",
    room: 101,
    period: periodLabel(billDate(0, 0)),
    amount: rooms[0].price,
    due: dateLabel(billDate(0, 7)),
    status: "Belum dibayar",
    payment: "",
  },
  {
    id: "INV-101-B",
    tenant: "Nadia Putri",
    room: 101,
    period: periodLabel(billDate(-1, 0)),
    amount: rooms[0].price,
    due: dateLabel(billDate(-1, 7)),
    status: "Lunas",
    payment: "Transfer bank · 5 hari lalu",
  },
  {
    id: "INV-106",
    tenant: "Bagas Adi",
    room: 106,
    period: periodLabel(billDate(0, 0)),
    amount: rooms[5].price,
    due: dateLabel(billDate(0, 8)),
    status: "Belum dibayar",
    payment: "",
  },
  {
    id: "INV-113",
    tenant: "Salsa Kirana",
    room: 113,
    period: periodLabel(billDate(-1, 0)),
    amount: rooms[12].price,
    due: dateLabel(billDate(0, -4)),
    status: "Terlambat",
    payment: "",
  },
];

const initialProfile: PropertyProfile = {
  name: "Sirfani Kos",
  phone: "0812 3456 7890",
  address: "Jl. Banjarsari Selatan, Tembalang, Semarang 50275",
  description:
    "Hunian nyaman, aman, dan terasa seperti rumah di kawasan Tembalang, dekat kampus UNDIP.",
  photo: "/assets/sirfani-kos.png",
  facilities: sharedFacilities,
};

const initialTenant: TenantProfileData = {
  name: "Nadia Putri",
  phone: "0812 9876 5432",
  email: "nadia@email.com",
  emergency: "Budi Putra · 0813 1111 2222",
};

const announcements: Announcement[] = [
  {
    id: "wifi",
    title: "Pemeliharaan jaringan WiFi",
    date: "25 Agu 2025",
    body: "Jaringan WiFi akan menjalani pemeliharaan pada Rabu pukul 01.00–03.00 WIB.",
    archived: false,
    response: "",
  },
  {
    id: "kerja",
    title: "Jadwal kerja bakti bulanan",
    date: "20 Agu 2025",
    body: "Kerja bakti area bersama akan dilaksanakan hari Minggu pukul 08.00 WIB.",
    archived: false,
    response: "",
  },
  {
    id: "sewa",
    title: "Pengingat pembayaran sewa",
    date: "5 Agu 2025",
    body: "Mohon melakukan pembayaran sewa sesuai tanggal jatuh tempo di dasbor masing-masing.",
    archived: false,
    response: "",
  },
];

const initialComplaints: Complaint[] = [
  {
    id: "air",
    room: 106,
    date: "25 Agu 2025",
    title: "Air kamar mandi kurang deras",
    status: "Diproses",
    description: "Aliran air lebih kecil dari biasanya.",
    response: "Teknisi akan memeriksa pompa air.",
  },
  {
    id: "lampu",
    room: 113,
    date: "24 Agu 2025",
    title: "Lampu koridor lantai 2 mati",
    status: "Dikirim",
    description: "Lampu di dekat tangga lantai dua tidak menyala.",
    response: "",
  },
  {
    id: "ac",
    room: 101,
    date: "18 Agu 2025",
    title: "AC kurang dingin",
    status: "Selesai",
    description: "AC tidak mendinginkan kamar.",
    response: "AC sudah dibersihkan dan kembali dingin.",
  },
];

const initialReviews: Review[] = [
  {
    id: "rev-1",
    author: "Nadia Putri",
    roleLabel: "Penghuni Kamar 101 · Mahasiswi UNDIP",
    rating: 5,
    comment:
      "Kamar bersih, WiFi lancar buat nugas, dan jaraknya dekat banget ke kampus UNDIP Tembalang. Pengelolanya juga cepat tanggap.",
    date: "12 Des 2025",
  },
  {
    id: "rev-2",
    author: "Bagas Adi",
    roleLabel: "Penghuni Kamar 106 · Karyawan",
    rating: 5,
    comment:
      "Lingkungan tenang dan aman dengan CCTV aktif. Parkiran motor tertutup serta dapur bersamanya selalu terjaga bersih.",
    date: "28 Nov 2025",
  },
  {
    id: "rev-3",
    author: "Salsa Kirana",
    roleLabel: "Penghuni Kamar 113 · Mahasiswi",
    rating: 4,
    comment:
      "Sirkulasi udara kamar enak dan akses sekitar kos banyak warung makan sama minimarket, sangat praktis untuk sehari-hari.",
    date: "15 Nov 2025",
  },
];

const initialData: DemoData = {
  rooms: rooms.map((r) => ({
    ...r,
    status: (demoTenants.some((t) => t.room === r.id)
      ? "Terisi"
      : r.id === 111
        ? "Dipesan"
        : r.status === "Terisi"
          ? "Tersedia"
          : r.status) as RoomStatus,
  })),
  bookings,
  stays: initialStays,
  bills,
  announcements,
  complaints: initialComplaints,
  reviews: initialReviews,
  profile: initialProfile,
  tenant: initialTenant,
};

const DemoContext = createContext<{ data: DemoData; update: UpdateData }>({
  data: initialData,
  update: () => {},
});

/** Provides interactive session demo data until Supabase services are wired. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData>(initialData);

  const update: UpdateData = (key, apply) =>
    setData((current) => ({ ...current, [key]: apply(current[key]) }));

  return <DemoContext.Provider value={{ data, update }}>{children}</DemoContext.Provider>;
}

export const useDemo = () => useContext(DemoContext);

export const tenantName = (data: DemoData, room: number) => {
  if (room === 101) return data.tenant.name;
  const activeStay = data.stays.find((s) => s.room === room && s.status === "Aktif");
  if (activeStay) return activeStay.tenantName;
  return data.bills.find((b) => b.room === room)?.tenant ?? "Penghuni";
};
