"use client";

import { useState, useEffect, useCallback } from "react";
import { Task } from "@/lib/types";
import { getTasks, addTask, updateTask, deleteTask } from "@/lib/store";
import CalendarView from "@/components/CalendarView";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

type ViewMode = "calendar" | "tasks";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<ViewMode>("calendar");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTasks(getTasks());
  }, []);

  const handleSave = useCallback((task: Task) => {
    if (editingTask) {
      setTasks(updateTask(task));
    } else {
      setTasks(addTask(task));
    }
    setShowForm(false);
    setEditingTask(null);
  }, [editingTask]);

  const handleDelete = useCallback((id: string) => {
    setTasks(deleteTask(id));
  }, []);

  const handleEdit = useCallback((task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  }, []);

  const handleCancel = useCallback(() => {
    setShowForm(false);
    setEditingTask(null);
  }, []);

  const goToPrevWeek = () => {
    setCurrentDate((d) => {
      const newDate = new Date(d);
      newDate.setDate(d.getDate() - 7);
      return newDate;
    });
  };

  const goToNextWeek = () => {
    setCurrentDate((d) => {
      const newDate = new Date(d);
      newDate.setDate(d.getDate() + 7);
      return newDate;
    });
  };

  const goToToday = () => setCurrentDate(new Date());

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-lavender border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6 max-w-7xl mx-auto">
      {/* Top bar */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            <span className="text-lavender">Mon</span> Agenda
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {new Date().toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setView("calendar")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                view === "calendar"
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Calendrier
            </button>
            <button
              onClick={() => setView("tasks")}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                view === "tasks"
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Mes tâches
            </button>
          </div>

          {/* New task button */}
          <button
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
            className="px-4 py-2 bg-lavender text-white rounded-xl font-medium text-sm hover:opacity-90 shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <span className="text-lg leading-none">+</span>
            Nouvelle tâche
          </button>
        </div>
      </header>

      {/* Main content */}
      {view === "calendar" ? (
        <CalendarView
          tasks={tasks}
          currentDate={currentDate}
          onPrevWeek={goToPrevWeek}
          onNextWeek={goToNextWeek}
          onToday={goToToday}
        />
      ) : (
        <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {/* Modal */}
      {showForm && (
        <TaskForm
          onSave={handleSave}
          onCancel={handleCancel}
          editTask={editingTask}
        />
      )}
    </div>
  );
}
