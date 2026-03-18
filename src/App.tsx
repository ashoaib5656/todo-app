import AddToDo from "./components/todo/AddToDo";
import TodoListItems from "./components/todo/TodoListItems";
import WelcomeMessage from "./components/todo/WelcomeMessage";
import SortDropdown from "./components/todo/SortDropdown";
import { Sun, Moon, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { useTodos } from "./hooks/useTodos";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { isDarkMode, toggleTheme } = useTheme();
  const {
    todos,
    sortedTodos,
    sortOrder,
    setSortOrder,
    handleNewItem,
    handleDelete,
    toggleComplete,
  } = useTodos();

  return (
    <div
      className={`min-h-screen transition-colors duration-500 font-sans ${isDarkMode ? "bg-black text-slate-100" : "bg-slate-50 text-slate-900"}`}
    >
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-pink-600' : 'bg-pink-300'}`}></div>
        <div className={`absolute top-40 -left-20 w-72 h-72 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-pink-600' : 'bg-pink-300'}`}></div>
      </div>

      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          className: "",
          style: {
            background: isDarkMode ? "rgba(30, 41, 59, 0.8)" : "rgba(255, 255, 255, 0.8)",
            color: isDarkMode ? "#f1f5f9" : "#0f172a",
            backdropFilter: "blur(12px)",
            border: `1px solid ${isDarkMode ? "rgba(51, 65, 85, 0.5)" : "rgba(226, 232, 240, 0.5)"}`,
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
          },
        }}
      />
      <div className="max-w-2xl mx-auto px-4 py-6 md:py-12 relative z-10">
        <header className="flex justify-between items-center mb-8 md:mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="bg-gradient-to-br from-pink-500 to-fuchsia-600 p-3 rounded-2xl shadow-md shadow-pink-500/20 ring-1 ring-white/20">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-fuchsia-600">
                Task Master
              </h1>
              <p className="text-sm font-medium opacity-70 tracking-wide mt-1">
                Elevate your productivity
              </p>
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={toggleTheme}
            className={`p-3.5 rounded-2xl transition-all duration-300 border backdrop-blur-md ${
              isDarkMode
                ? "bg-slate-900/50 border-slate-700/50 text-yellow-400 hover:bg-slate-800/80 hover:shadow-md hover:shadow-slate-900/50"
                : "bg-white/80 border-slate-200/50 text-pink-600 hover:bg-white hover:shadow-md hover:shadow-slate-200/50"
            }`}
          >
            {isDarkMode ? <Sun size={22} className="drop-shadow-sm" /> : <Moon size={22} className="drop-shadow-sm" />}
          </motion.button>
        </header>

        <main className="space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 md:p-5 rounded-2xl border transition-all duration-500 ${
              isDarkMode
                ? "bg-slate-900/40 border-slate-700/50 backdrop-blur-xl shadow-lg shadow-slate-900/50"
                : "bg-white border-slate-200 shadow-md shadow-slate-200/60 backdrop-blur-xl"
            }`}
          >
            <AddToDo onNewItem={handleNewItem} isDarkMode={isDarkMode} />
          </motion.section>

          <section>
            <div className="flex sm:justify-end mb-5 md:mb-6">
              <SortDropdown
                isDarkMode={isDarkMode}
                selectedSort={sortOrder}
                onSortChange={setSortOrder}
              />
            </div>
            <AnimatePresence mode="wait">
              {todos.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <WelcomeMessage isDarkMode={isDarkMode} />
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <TodoListItems
                    handleDelete={handleDelete}
                    toggleComplete={toggleComplete}
                    todoItems={sortedTodos}
                    isDarkMode={isDarkMode}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </main>

        <footer className="mt-20 text-center opacity-60 text-sm font-medium tracking-wide">
          <p>
            © {new Date().getFullYear()} TodoOne <span className="text-pink-500 font-bold">Premium</span>. Designed for efficiency.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
