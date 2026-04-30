import t1 from "@/assets/trainer-1.jpg";
import t2 from "@/assets/trainer-2.jpg";
import t3 from "@/assets/trainer-3.jpg";
import t4 from "@/assets/trainer-4.jpg";

export type BookingStatus = "PENDING" | "ACTIVE" | "COMPLETED" | "CANCELLED" | "DISPUTED";

export interface TrainerService {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  priceUsdc: number;
  category: string;
}

export interface TrainerProfile {
  id: string;
  displayName: string;
  headline: string;
  bio: string;
  avatarUrl: string;
  location: string;
  rating: number;
  reviewCount: number;
  sessionsCompleted: number;
  certifications: string[];
  specialties: string[];
  walletAddress: string;
  payoutAta: string;
  services: TrainerService[];
}

export interface Booking {
  id: string;
  trainer: Pick<TrainerProfile, "id" | "displayName" | "avatarUrl">;
  client: { id: string; displayName: string; avatarUrl?: string };
  service: TrainerService;
  status: BookingStatus;
  scheduledAt: string;
  amountUsdc: number;
  depositTxSig?: string;
}

export const trainers: TrainerProfile[] = [
  {
    id: "t_001",
    displayName: "Maya Carter",
    headline: "Strength & Conditioning Coach",
    bio: "Former D1 athlete turned coach. I help clients build sustainable strength with programming rooted in science — not hype.",
    avatarUrl: t1,
    location: "Austin, TX",
    rating: 4.95,
    reviewCount: 187,
    sessionsCompleted: 1240,
    certifications: ["NSCA CSCS", "Precision Nutrition L1", "FMS L2"],
    specialties: ["Strength", "Hypertrophy", "Nutrition"],
    walletAddress: "7nF3...aQ2r",
    payoutAta: "9kLm...pZ4t",
    services: [
      { id: "s1", title: "1:1 Strength Session", description: "60-min personalized strength session with form review.", durationMinutes: 60, priceUsdc: 85, category: "Training" },
      { id: "s2", title: "4-Week Program", description: "Custom programming + weekly check-ins via chat.", durationMinutes: 0, priceUsdc: 240, category: "Program" },
      { id: "s3", title: "Nutrition Audit", description: "Full macro & habit audit with action plan.", durationMinutes: 45, priceUsdc: 120, category: "Nutrition" },
    ],
  },
  {
    id: "t_002",
    displayName: "Diego Alvarez",
    headline: "Boxing & HIIT Specialist",
    bio: "Pro-level boxing technique and conditioning. Whether you're stepping into the ring or just want to punch stress in the face.",
    avatarUrl: t2,
    location: "Miami, FL",
    rating: 4.88,
    reviewCount: 142,
    sessionsCompleted: 980,
    certifications: ["USA Boxing Coach", "NASM CPT"],
    specialties: ["Boxing", "HIIT", "Fat Loss"],
    walletAddress: "4xG2...bR9k",
    payoutAta: "2pQr...nT8w",
    services: [
      { id: "s4", title: "Boxing Fundamentals", description: "45-min technical session covering stance, footwork, combos.", durationMinutes: 45, priceUsdc: 70, category: "Training" },
      { id: "s5", title: "HIIT Conditioning", description: "Intense 30-min circuit tailored to your fitness.", durationMinutes: 30, priceUsdc: 55, category: "Training" },
    ],
  },
  {
    id: "t_003",
    displayName: "Sana Ito",
    headline: "Mobility & Yoga Coach",
    bio: "Mobility-first approach for athletes and desk warriors alike. Breathe better. Move better.",
    avatarUrl: t3,
    location: "Los Angeles, CA",
    rating: 4.97,
    reviewCount: 256,
    sessionsCompleted: 1680,
    certifications: ["E-RYT 500", "FRC Mobility Specialist"],
    specialties: ["Yoga", "Mobility", "Recovery"],
    walletAddress: "8bV1...cW7p",
    payoutAta: "3sKm...xD2e",
    services: [
      { id: "s6", title: "Vinyasa Flow", description: "60-min private flow tuned to your body.", durationMinutes: 60, priceUsdc: 75, category: "Yoga" },
      { id: "s7", title: "Mobility Assessment", description: "Joint-by-joint screen + corrective plan.", durationMinutes: 50, priceUsdc: 95, category: "Assessment" },
    ],
  },
  {
    id: "t_004",
    displayName: "Marcus Bell",
    headline: "CrossFit & Olympic Lifting",
    bio: "RX-level CrossFit athlete and barbell nerd. I'll get your snatch as clean as your form.",
    avatarUrl: t4,
    location: "Denver, CO",
    rating: 4.82,
    reviewCount: 98,
    sessionsCompleted: 640,
    certifications: ["CF-L3", "USAW L2"],
    specialties: ["CrossFit", "Olympic Lifting", "Conditioning"],
    walletAddress: "6dH9...eY3m",
    payoutAta: "1aNp...vB6q",
    services: [
      { id: "s8", title: "Barbell Technique", description: "60-min snatch & clean&jerk breakdown with video review.", durationMinutes: 60, priceUsdc: 90, category: "Training" },
      { id: "s9", title: "CrossFit Coaching", description: "Weekly WOD programming and check-ins.", durationMinutes: 0, priceUsdc: 180, category: "Program" },
    ],
  },
];

export const myBookings: Booking[] = [
  {
    id: "b_001",
    trainer: { id: "t_001", displayName: "Maya Carter", avatarUrl: t1 },
    client: { id: "c_me", displayName: "You" },
    service: trainers[0].services[0],
    status: "ACTIVE",
    scheduledAt: "2026-05-04T18:00:00Z",
    amountUsdc: 85,
    depositTxSig: "5kTx...9aB",
  },
  {
    id: "b_002",
    trainer: { id: "t_003", displayName: "Sana Ito", avatarUrl: t3 },
    client: { id: "c_me", displayName: "You" },
    service: trainers[2].services[0],
    status: "PENDING",
    scheduledAt: "2026-05-08T14:30:00Z",
    amountUsdc: 75,
  },
  {
    id: "b_003",
    trainer: { id: "t_002", displayName: "Diego Alvarez", avatarUrl: t2 },
    client: { id: "c_me", displayName: "You" },
    service: trainers[1].services[0],
    status: "COMPLETED",
    scheduledAt: "2026-04-20T17:00:00Z",
    amountUsdc: 70,
    depositTxSig: "3mNp...7cD",
  },
  {
    id: "b_004",
    trainer: { id: "t_004", displayName: "Marcus Bell", avatarUrl: t4 },
    client: { id: "c_me", displayName: "You" },
    service: trainers[3].services[0],
    status: "CANCELLED",
    scheduledAt: "2026-04-12T16:00:00Z",
    amountUsdc: 90,
  },
  {
    id: "b_005",
    trainer: { id: "t_001", displayName: "Maya Carter", avatarUrl: t1 },
    client: { id: "c_me", displayName: "You" },
    service: trainers[0].services[2],
    status: "DISPUTED",
    scheduledAt: "2026-04-05T19:00:00Z",
    amountUsdc: 120,
    depositTxSig: "8xVq...2fG",
  },
];

export const incomingBookings: Booking[] = [
  {
    id: "ib_001",
    trainer: { id: "t_me", displayName: "You", avatarUrl: t1 },
    client: { id: "c_101", displayName: "Jordan R." },
    service: trainers[0].services[0],
    status: "ACTIVE",
    scheduledAt: "2026-05-03T15:00:00Z",
    amountUsdc: 85,
    depositTxSig: "2aBx...4pQ",
  },
  {
    id: "ib_002",
    trainer: { id: "t_me", displayName: "You", avatarUrl: t1 },
    client: { id: "c_102", displayName: "Priya S." },
    service: trainers[0].services[1],
    status: "PENDING",
    scheduledAt: "2026-05-06T12:00:00Z",
    amountUsdc: 240,
  },
  {
    id: "ib_003",
    trainer: { id: "t_me", displayName: "You", avatarUrl: t1 },
    client: { id: "c_103", displayName: "Alex T." },
    service: trainers[0].services[2],
    status: "COMPLETED",
    scheduledAt: "2026-04-22T17:00:00Z",
    amountUsdc: 120,
    depositTxSig: "7mCx...9jH",
  },
];

export const statusMeta: Record<BookingStatus, { label: string; tone: string }> = {
  PENDING: { label: "Pending", tone: "bg-warning/15 text-warning border-warning/30" },
  ACTIVE: { label: "Active", tone: "bg-primary-glow/15 text-primary-glow border-primary-glow/30" },
  COMPLETED: { label: "Completed", tone: "bg-success/15 text-success border-success/30" },
  CANCELLED: { label: "Cancelled", tone: "bg-muted text-muted-foreground border-border" },
  DISPUTED: { label: "Disputed", tone: "bg-destructive/15 text-destructive border-destructive/30" },
};
