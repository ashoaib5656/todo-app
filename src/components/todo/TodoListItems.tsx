import { Todo } from "../../types/todo";
import SingleTodo from "./SingleTodo";
import { motion, AnimatePresence } from "framer-motion";

interface TodoListItemsProps {
  todoItems: Todo[];
  handleDelete: (id: string) => void;
  toggleComplete: (id: string) => void;
  isDarkMode: boolean;
}

const TodoListItems = ({ 
  todoItems, 
  handleDelete, 
  toggleComplete,
  isDarkMode 
}: TodoListItemsProps) => {
  return (
    <div className="space-y-4">
      <AnimatePresence initial={false}>
        {todoItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ 
              type: "spring", 
              stiffness: 400, 
              damping: 30,
              delay: index * 0.05 // Stagger effect
            }}
          >
            <SingleTodo
              todo={item}
              handleDelete={handleDelete}
              toggleComplete={toggleComplete}
              isDarkMode={isDarkMode}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TodoListItems;
