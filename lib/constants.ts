export type StationType = "pool" | "snooker" | "ps5" | "ps4" | "private";

export interface Station {
  id: string;
  type: StationType;
  label: string;
  shortLabel: string;
  ratePerHour: number;
  rateUnit: string;
  rateNote?: string;
  icon: string;
  color: string;
}

export const STATIONS: Station[] = [
  { id: "pool-1", type: "pool", label: "8 Ball Pool Table 1", shortLabel: "Pool Table 1", ratePerHour: 150, rateUnit: "per game", rateNote: "Approx 30 min/game", icon: "🎱", color: "emerald" },
  { id: "pool-2", type: "pool", label: "8 Ball Pool Table 2", shortLabel: "Pool Table 2", ratePerHour: 150, rateUnit: "per game", rateNote: "Approx 30 min/game", icon: "🎱", color: "emerald" },
  { id: "pool-3", type: "pool", label: "8 Ball Pool Table 3", shortLabel: "Pool Table 3", ratePerHour: 150, rateUnit: "per game", rateNote: "Approx 30 min/game", icon: "🎱", color: "emerald" },
  { id: "snooker-1", type: "snooker", label: "Snooker Table", shortLabel: "Snooker Table", ratePerHour: 250, rateUnit: "per hour", icon: "🟢", color: "green" },
  { id: "ps5-1", type: "ps5", label: "PS5 Station 1", shortLabel: "PS5 #1", ratePerHour: 180, rateUnit: "per hour", icon: "🎮", color: "blue" },
  { id: "ps5-2", type: "ps5", label: "PS5 Station 2", shortLabel: "PS5 #2", ratePerHour: 180, rateUnit: "per hour", icon: "🎮", color: "blue" },
  { id: "ps4-1", type: "ps4", label: "PS4 Station", shortLabel: "PS4", ratePerHour: 150, rateUnit: "per hour", icon: "🕹️", color: "purple" },
  { id: "private-1", type: "private", label: "Private Room (PS5)", shortLabel: "Private Room", ratePerHour: 300, rateUnit: "per hour", rateNote: "Includes private lounge", icon: "🔒", color: "amber" },
];

export const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM",
  "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM",
  "08:00 PM", "09:00 PM", "10:00 PM",
];

export const DURATIONS = [
  { label: "30 min", value: 0.5 },
  { label: "1 hour", value: 1 },
  { label: "1.5 hours", value: 1.5 },
  { label: "2 hours", value: 2 },
  { label: "3 hours", value: 3 },
];

export interface GameItem {
  title: string;
  genre?: string;
}

export const PS5_GAMES: GameItem[] = [
  { title: "EA FC 25", genre: "Sports" },
  { title: "God of War Ragnarök", genre: "Action" },
  { title: "Spider-Man 2", genre: "Action" },
  { title: "Gran Turismo 7", genre: "Racing" },
  { title: "Mortal Kombat 1", genre: "Fighting" },
  { title: "Call of Duty: Modern Warfare III", genre: "FPS" },
  { title: "NBA 2K25", genre: "Sports" },
  { title: "Tekken 8", genre: "Fighting" },
  { title: "Hogwarts Legacy", genre: "RPG" },
  { title: "GTA V", genre: "Open World" },
  { title: "Resident Evil 4 Remake", genre: "Horror" },
  { title: "Astro Bot", genre: "Platformer" },
];

export const PS4_GAMES: GameItem[] = [
  { title: "EA FC 24", genre: "Sports" },
  { title: "God of War", genre: "Action" },
  { title: "GTA V", genre: "Open World" },
  { title: "Mortal Kombat 11", genre: "Fighting" },
  { title: "Spider-Man", genre: "Action" },
  { title: "The Last of Us Part I", genre: "Adventure" },
  { title: "WWE 2K24", genre: "Sports" },
  { title: "Call of Duty: Warzone", genre: "FPS" },
];

export const PRIVATE_GAMES: GameItem[] = [
  { title: "EA FC 25", genre: "Sports" },
  { title: "God of War Ragnarök", genre: "Action" },
  { title: "Spider-Man 2", genre: "Action" },
  { title: "Mortal Kombat 1", genre: "Fighting" },
  { title: "Gran Turismo 7", genre: "Racing" },
  { title: "Tekken 8", genre: "Fighting" },
  { title: "It Takes Two", genre: "Co-op" },
  { title: "Astro Bot", genre: "Platformer" },
];

export const CAFE_INFO = {
  name: "Minus One",
  tagline: "Gaming Zone & Cafe",
  address: "MP Nagar Zone 2, Bhopal, Madhya Pradesh",
  phone: "+91 91489 49126",
  instagram: "https://www.instagram.com/minus.one.bhopal/",
  hours: "10:00 AM – 11:00 PM",
  daysOpen: "Monday – Sunday",
};
