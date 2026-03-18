import { useState } from "react";
import { Todo } from "../../types/todo";
import {
  Trash2,
  Calendar,
  CheckCircle,
  Circle,
  AlertTriangle,
} from "lucide-react";
import Modal from "../ui/Modal";

interface SingleTodoProps {
  todo: Todo;
  handleDelete: (id: string) => void;
  toggleComplete: (id: string) => void;
  isDarkMode: boolean;
}

const SingleTodo = ({
  todo,
  handleDelete,
  toggleComplete,
  isDarkMode,
}: SingleTodoProps) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const confirmDelete = () => {
    handleDelete(todo.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <div
        className={`group flex items-center gap-3 md:gap-4 p-4 md:p-5 rounded-2xl border transition-all duration-300 transform hover:-translate-y-1 ${
          isDarkMode
            ? "bg-slate-900/40 border-slate-700/50 hover:border-pink-500/30 hover:shadow-md hover:shadow-pink-500/10 backdrop-blur-md"
            : "bg-white/70 border-white hover:border-pink-200 shadow-sm hover:shadow-md hover:shadow-pink-500/10 backdrop-blur-md"
        }`}
      >
        <button
          onClick={() => toggleComplete(todo.id)}
          className={`transition-all duration-300 hover:scale-110 ${
            todo.completed
              ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
              : "text-slate-400 hover:text-pink-500"
          }`}
        >
          {todo.completed ? <CheckCircle size={26} className="fill-emerald-500/10" /> : <Circle size={26} />}
        </button>

        <div className="flex-grow min-w-0">
          <h3
            className={`font-semibold text-base md:text-lg truncate transition-all duration-300 ${
              todo.completed
                ? "text-slate-500 line-through decoration-slate-500/50 decoration-2"
                : isDarkMode
                  ? "text-slate-100"
                  : "text-slate-800"
            }`}
          >
            {todo.text}
          </h3>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-pink-500 mt-1">
            <Calendar size={13} />
            <span>
              {new Date(todo.date).toLocaleDateString(undefined, {
                dateStyle: "medium",
              })}
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsDeleteModalOpen(true)}
          className={`p-2.5 rounded-xl opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:scale-105 ${
            isDarkMode
              ? "text-slate-500 hover:text-red-400 hover:bg-red-400/10"
              : "text-slate-400 hover:text-red-500 hover:bg-red-50"
          }`}
          aria-label="Delete task"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        isDarkMode={isDarkMode}
      >
        <div className="text-center p-2">
          <div
            className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${isDarkMode ? "bg-red-500/10" : "bg-red-100"} shadow-[0_0_30px_rgba(239,68,68,0.2)]`}
          >
            <AlertTriangle size={36} className="text-red-500" />
          </div>
          <h3
            className={`text-2xl font-bold tracking-tight ${isDarkMode ? "text-slate-100" : "text-slate-900"}`}
          >
            Delete Task
          </h3>
          <p className="mt-3 text-slate-500 font-medium leading-relaxed">
            Are you sure you want to delete this task? This action cannot be
            undone.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className={`px-6 py-3 font-bold rounded-xl transition-all duration-300 ${isDarkMode ? "bg-slate-800 hover:bg-slate-700 text-slate-100" : "bg-slate-100 hover:bg-slate-200 text-slate-800"}`}
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition-all duration-300 shadow-md shadow-red-500/20 active:scale-95"
            >
              Delete Duty
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default SingleTodo;
