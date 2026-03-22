"use client";

import { Task, TASK_COLORS } from "@/lib/types";
import { getWeekDates, isTaskOnDate, timeToMinutes, isToday } from "@/lib/helpers";

interface CalendarViewProps {
  tasks: Task[];
  currentDate: Date;
  onPrevWeek: () => void;
  onNextWeek: () => void;
  onToday: () => void;
}

const HOUR_START = 6;
const HOUR_END = 23;
const HOUR_HEIGHT = 60; // px per hour

export default function CalendarView({
  tasks,
  currentDate,
  onPrevWeek,
  onNextWeek,
  onToday,
}: CalendarViewProps) {
  const weekDates = getWeekDates(currentDate);

  const getMonthYear = () => {
    const months = new Set(weekDates.map((d) => d.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })));
    return Array.from(months).join(" - ");
  };

  const getTaskStyle = (task: Task) => {
    const startMin = timeToMinutes(task.startTime);
    const endMin = timeToMinutes(task.endTime);
    const top = ((startMin - HOUR_START * 60) / 60) * HOUR_HEIGHT;
    const height = Math.max(((endMin - startMin) / 60) * HOUR_HEIGHT, 20);
    return { top: `${top}px`, height: `${height}px` };
  };

  const getColorClasses = (colorValue: string) => {
    return TASK_COLORS.find((c) => c.value === colorValue) || TASK_COLORS[0];
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 capitalize">{getMonthYear()}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onToday}
            className="px-3 py-1.5 text-sm font-medium text-lavender bg-lavender/10 rounded-lg hover:bg-lavender/20 transition-all"
          >
            Aujourd&apos;hui
          </button>
          <button
            onClick={onPrevWeek}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-all text-gray-600"
          >
            &#8249;
          </button>
          <button
            onClick={onNextWeek}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-all text-gray-600"
          >
            &#8250;
          </button>
        </div>
      </div>

      {/* Scroll container — day headers + time grid share the same width */}
      <div className="overflow-y-auto max-h-[calc(100vh-280px)]">
        {/* Day headers — sticky so they stay visible while scrolling */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-gray-100 sticky top-0 bg-white z-10">
          <div />
          {weekDates.map((date, i) => (
            <div
              key={i}
              className={`py-3 text-center border-l border-gray-100 ${
                isToday(date) ? "bg-lavender/5" : ""
              }`}
            >
              <div className="text-xs text-gray-400 uppercase">
                {date.toLocaleDateString("fr-FR", { weekday: "short" })}
              </div>
              <div
                className={`text-lg font-bold mt-0.5 ${
                  isToday(date)
                    ? "text-white bg-lavender w-8 h-8 rounded-full flex items-center justify-center mx-auto"
                    : "text-gray-800"
                }`}
              >
                {date.getDate()}
              </div>
            </div>
          ))}
        </div>

        {/* Time grid */}
        <div
          className="grid grid-cols-[60px_repeat(7,1fr)] relative"
          style={{ height: `${(HOUR_END - HOUR_START) * HOUR_HEIGHT}px` }}
        >
          {/* Hour labels */}
          <div className="relative">
            {Array.from({ length: HOUR_END - HOUR_START }, (_, i) => (
              <div
                key={i}
                className="absolute right-2 text-xs text-gray-400 -translate-y-1/2"
                style={{ top: `${i * HOUR_HEIGHT}px` }}
              >
                {String(HOUR_START + i).padStart(2, "0")}:00
              </div>
            ))}
          </div>

          {/* Day columns */}
          {weekDates.map((date, dayIndex) => {
            const dayTasks = tasks.filter((t) => isTaskOnDate(t, date));
            return (
              <div
                key={dayIndex}
                className={`relative border-l border-gray-100 ${
                  isToday(date) ? "bg-lavender/[0.03]" : ""
                }`}
              >
                {/* Hour lines */}
                {Array.from({ length: HOUR_END - HOUR_START }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-full border-t border-gray-50"
                    style={{ top: `${i * HOUR_HEIGHT}px` }}
                  />
                ))}

                {/* Tasks */}
                {dayTasks.map((task) => {
                  const style = getTaskStyle(task);
                  const colorCls = getColorClasses(task.color);
                  return (
                    <div
                      key={task.id}
                      className={`absolute left-0.5 right-0.5 ${colorCls.bg} ${colorCls.text} rounded-lg px-2 py-1 text-xs font-medium overflow-hidden cursor-default shadow-sm hover:shadow-md transition-shadow`}
                      style={style}
                      title={`${task.name} (${task.startTime} - ${task.endTime})`}
                    >
                      <div className="truncate font-semibold">{task.name}</div>
                      <div className="opacity-80 text-[10px]">
                        {task.startTime} - {task.endTime}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
