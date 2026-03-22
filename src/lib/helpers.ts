import { Task, DayOfWeek } from "./types";

export function getWeekDates(baseDate: Date): Date[] {
  const dates: Date[] = [];
  const day = baseDate.getDay(); // 0=Sun
  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() - ((day + 6) % 7)); // go to Monday

  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d);
  }
  return dates;
}

export function isTaskOnDate(task: Task, date: Date): boolean {
  const dayOfWeek = date.getDay() as DayOfWeek;
  const dateStr = formatDate(date);

  if (task.recurrence === "once") {
    return task.date === dateStr;
  }
  if (task.recurrence === "daily") {
    return true;
  }
  if (task.recurrence === "custom" && task.days) {
    return task.days.includes(dayOfWeek);
  }
  return false;
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function isToday(date: Date): boolean {
  const now = new Date();
  return (
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}

export function formatDateFr(date: Date): string {
  return date.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function getRecurrenceLabel(task: Task): string {
  if (task.recurrence === "once" && task.date) {
    const d = new Date(task.date + "T00:00:00");
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }
  if (task.recurrence === "daily") return "Tous les jours";
  if (task.recurrence === "custom" && task.days) {
    const dayLabels: Record<DayOfWeek, string> = {
      0: "Dim", 1: "Lun", 2: "Mar", 3: "Mer", 4: "Jeu", 5: "Ven", 6: "Sam",
    };
    return task.days.map((d) => dayLabels[d]).join(", ");
  }
  return "";
}
