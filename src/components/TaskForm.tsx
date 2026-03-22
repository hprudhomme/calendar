"use client";

import { useState, useEffect } from "react";
import { Task, TaskColor, RecurrenceType, DayOfWeek, TASK_COLORS, DAYS_OF_WEEK_LABELS } from "@/lib/types";
import { generateId } from "@/lib/store";

interface TaskFormProps {
  onSave: (task: Task) => void;
  onCancel: () => void;
  editTask?: Task | null;
}

export default function TaskForm({ onSave, onCancel, editTask }: TaskFormProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState<TaskColor>("violet");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");
  const [recurrence, setRecurrence] = useState<RecurrenceType>("once");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [days, setDays] = useState<DayOfWeek[]>([]);

  useEffect(() => {
    if (editTask) {
      setName(editTask.name);
      setColor(editTask.color);
      setStartTime(editTask.startTime);
      setEndTime(editTask.endTime);
      setRecurrence(editTask.recurrence);
      if (editTask.date) setDate(editTask.date);
      if (editTask.days) setDays(editTask.days);
    }
  }, [editTask]);

  const selectedBg = TASK_COLORS.find((c) => c.value === color)?.bg ?? "bg-lavender";

  const toggleDay = (day: DayOfWeek) => {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const task: Task = {
      id: editTask?.id || generateId(),
      name: name.trim(),
      color,
      startTime,
      endTime,
      recurrence,
      ...(recurrence === "once" ? { date } : {}),
      ...(recurrence === "custom" ? { days } : {}),
    };

    onSave(task);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            {editTask ? "Modifier la tâche" : "Nouvelle tâche"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nom */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom de la tâche
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Football, Réunion..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-lavender focus:ring-2 focus:ring-lavender/20 outline-none transition-all text-gray-800"
                autoFocus
              />
            </div>

            {/* Couleur */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Couleur
              </label>
              <div className="flex flex-wrap gap-2">
                {TASK_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setColor(c.value)}
                    className={`w-9 h-9 rounded-full ${c.bg} transition-all ${
                      color === c.value
                        ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                        : "hover:scale-105"
                    }`}
                    title={c.label}
                  />
                ))}
              </div>
            </div>

            {/* Horaires */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Début
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-lavender focus:ring-2 focus:ring-lavender/20 outline-none transition-all text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fin
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-lavender focus:ring-2 focus:ring-lavender/20 outline-none transition-all text-gray-800"
                />
              </div>
            </div>

            {/* Récurrence */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Récurrence
              </label>
              <div className="flex gap-2">
                {[
                  { value: "once" as RecurrenceType, label: "Une fois" },
                  { value: "daily" as RecurrenceType, label: "Tous les jours" },
                  { value: "custom" as RecurrenceType, label: "Personnalisé" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRecurrence(opt.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      recurrence === opt.value
                        ? `${selectedBg} text-white shadow-md`
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Date (si une fois) */}
            {recurrence === "once" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-lavender focus:ring-2 focus:ring-lavender/20 outline-none transition-all text-gray-800"
                />
              </div>
            )}

            {/* Jours (si personnalisé) */}
            {recurrence === "custom" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jours de la semaine
                </label>
                <div className="flex gap-1.5">
                  {([1, 2, 3, 4, 5, 6, 0] as DayOfWeek[]).map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                        days.includes(day)
                          ? `${selectedBg} text-white shadow-md`
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {DAYS_OF_WEEK_LABELS[day]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Boutons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                className={`flex-1 px-4 py-2.5 rounded-xl ${selectedBg} text-white font-medium hover:opacity-90 shadow-md hover:shadow-lg transition-all`}
              >
                {editTask ? "Modifier" : "Créer"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
