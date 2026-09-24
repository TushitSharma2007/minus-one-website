import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { STATIONS, Station } from "./constants";

export interface Booking {
  id?: string;
  stationId: string;
  stationLabel: string;
  customerName: string;
  customerPhone: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  durationHours: number;
  totalAmount: number;
  createdAt?: Timestamp;
  paymentId?: string;
}

export async function getBookingsForDate(date: string): Promise<Booking[]> {
  const q = query(collection(db, "bookings"), where("date", "==", date));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Booking));
}

export function isSlotConflicting(
  existing: Booking[],
  stationId: string,
  timeSlot: string,
  durationHours: number
): boolean {
  const slots = generateSlotRange(timeSlot, durationHours);
  return existing.some((b) => {
    if (b.stationId !== stationId) return false;
    const bookedSlots = generateSlotRange(b.timeSlot, b.durationHours);
    return slots.some((s) => bookedSlots.includes(s));
  });
}

function generateSlotRange(startSlot: string, durationHours: number): string[] {
  const TIME_SLOTS = [
    "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM",
    "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM",
    "08:00 PM", "09:00 PM", "10:00 PM",
  ];
  const startIdx = TIME_SLOTS.indexOf(startSlot);
  if (startIdx === -1) return [startSlot];
  const slotsNeeded = Math.ceil(durationHours);
  return TIME_SLOTS.slice(startIdx, startIdx + slotsNeeded);
}

export async function createBooking(booking: Omit<Booking, "id" | "createdAt">): Promise<string> {
  // Re-fetch latest bookings right before saving to catch race conditions
  const latestBookings = await getBookingsForDate(booking.date);
  const conflict = isSlotConflicting(latestBookings, booking.stationId, booking.timeSlot, booking.durationHours);
  if (conflict) {
    throw new Error("SLOT_TAKEN");
  }

  const docRef = await addDoc(collection(db, "bookings"), {
    ...booking,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function sendTelegramNotification(booking: Booking): Promise<void> {
  const botToken = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN;
  const chatId = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return;

  const station = STATIONS.find((s) => s.id === booking.stationId);
  const message = `
🎮 *NEW BOOKING — MINUS ONE*

📌 *Station:* ${booking.stationLabel}
👤 *Name:* ${booking.customerName}
📞 *Phone:* ${booking.customerPhone}
📅 *Date:* ${booking.date}
⏰ *Time:* ${booking.timeSlot}
⏱️ *Duration:* ${booking.durationHours} hour(s)
💰 *Amount:* ₹${booking.totalAmount}

Booked via website ✅
`.trim();

  await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: "Markdown",
    }),
  });
}
