import { useState, useEffect, useMemo } from "react";
import { Todo } from "../types/todo";
import { SortOption } from "../components/todo/SortDropdown";
import toast from "react-hot-toast";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [sortOrder, setSortOrder] = useState<SortOption>("date-desc");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleNewItem = (text: string, date: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      date,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
    toast.success("Task added successfully!");
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
    toast.error("Task deleted.");
  };

  const toggleComplete = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const sortedTodos = useMemo(() => {
    return [...todos].sort((a, b) => {
      switch (sortOrder) {
        case "date-asc":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "completed":
          return a.completed === b.completed ? 0 : a.completed ? 1 : -1;
        case "date-desc":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });
  }, [todos, sortOrder]);

  return {
    todos,
    sortedTodos,
    sortOrder,
    setSortOrder,
    handleNewItem,
    handleDelete,
    toggleComplete,
  };
}
