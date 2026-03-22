"use client";

import { Task, TASK_COLORS } from "@/lib/types";
import { getRecurrenceLabel } from "@/lib/helpers";

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  const getColorClasses = (colorValue: string) => {
    return TASK_COLORS.find((c) => c.value === colorValue) || TASK_COLORS[0];
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="text-4xl mb-3">📋</div>
        <p className="text-gray-400 text-sm">Aucune tâche créée</p>
        <p className="text-gray-300 text-xs mt-1">
          Cliquez sur &quot;+ Nouvelle tâche&quot; pour commencer
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-800">
          Mes tâches{" "}
          <span className="text-sm font-normal text-gray-400">({tasks.length})</span>
        </h2>
      </div>
      <div className="divide-y divide-gray-50 max-h-[calc(100vh-280px)] overflow-y-auto">
        {tasks.map((task) => {
          const colorCls = getColorClasses(task.color);
          return (
            <div
              key={task.id}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50/50 transition-colors group"
            >
              {/* Color dot */}
              <div className={`w-3 h-3 rounded-full ${colorCls.bg} shrink-0`} />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-800 truncate">{task.name}</div>
                <div className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                  <span>{task.startTime} - {task.endTime}</span>
                  <span>·</span>
                  <span>{getRecurrenceLabel(task)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onEdit(task)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-lavender/10 text-gray-400 hover:text-lavender transition-all"
                  title="Modifier"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-coral/10 text-gray-400 hover:text-coral transition-all"
                  title="Supprimer"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
