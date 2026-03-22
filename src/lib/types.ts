export type TaskColor =
  | "red"
  | "orange"
  | "yellow"
  | "emerald"
  | "blue"
  | "violet"
  | "rose";

export type RecurrenceType = "once" | "daily" | "custom";

export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0=Dimanche, 1=Lundi...6=Samedi

export interface Task {
  id: string;
  name: string;
  color: TaskColor;
  startTime: string; // "HH:MM"
  endTime: string;   // "HH:MM"
  recurrence: RecurrenceType;
  date?: string;         // "YYYY-MM-DD" for once
  days?: DayOfWeek[];    // for custom recurrence
}

export const TASK_COLORS: { value: TaskColor; label: string; bg: string; text: string; border: string }[] = [
  { value: "red",       label: "Corail",    bg: "bg-red-400",       text: "text-white",      border: "border-red-400" },
  { value: "orange",    label: "Océan",     bg: "bg-orange-300",    text: "text-white",      border: "border-orange-300" },
  { value: "yellow",    label: "Soleil",    bg: "bg-yellow-300",    text: "text-gray-800",   border: "border-yellow-300" },
  { value: "emerald",   label: "Lavande",   bg: "bg-emerald-300",   text: "text-white",      border: "border-emerald-300" },
  { value: "blue",      label: "Flamant",   bg: "bg-blue-300",      text: "text-white",      border: "border-blue-300" },
  { value: "violet",    label: "Ciel",      bg: "bg-violet-400",    text: "text-white",      border: "border-violet-400" },
  { value: "rose",      label: "Menthe",    bg: "bg-rose-300",      text: "text-white",      border: "border-rose-300" },
];

export const DAYS_OF_WEEK_LABELS: Record<DayOfWeek, string> = {
  0: "Dim",
  1: "Lun",
  2: "Mar",
  3: "Mer",
  4: "Jeu",
  5: "Ven",
  6: "Sam",
};

export const DAYS_OF_WEEK_FULL: Record<DayOfWeek, string> = {
  0: "Dimanche",
  1: "Lundi",
  2: "Mardi",
  3: "Mercredi",
  4: "Jeudi",
  5: "Vendredi",
  6: "Samedi",
};
