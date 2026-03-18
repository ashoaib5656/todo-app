import { useRef, FormEvent, useState } from "react";
import { Plus, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

interface AddToDoProps {
  onNewItem: (text: string, date: string) => void;
  isDarkMode: boolean;
}

const AddToDo = ({ onNewItem, isDarkMode }: AddToDoProps) => {
  const textRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const [isInvalid, setIsInvalid] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = textRef.current?.value.trim();
    const date = dateRef.current?.value;

    if (text && date) {
      onNewItem(text, date);
      if (textRef.current) textRef.current.value = "";
      if (dateRef.current) dateRef.current.value = "";
    } else {
      setIsInvalid(true);
      setTimeout(() => setIsInvalid(false), 500);
      toast.error("Please fill out both fields.");
    }
  };

  const shakeVariants = {
    shake: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.5 },
    },
    initial: {
      x: 0,
    },
  };

  const inputClasses = `w-full px-5 py-3.5 rounded-2xl border outline-none font-medium transition-all duration-300 ${
    isDarkMode
      ? "bg-slate-800/60 border-slate-700/50 text-slate-100 focus:bg-slate-800/80 focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/20 placeholder:text-slate-500"
      : "bg-white/80 border-slate-200/50 text-slate-900 focus:bg-white focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20 shadow-sm placeholder:text-slate-400"
  }`;

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-4 relative z-10"
      variants={shakeVariants}
      animate={isInvalid ? "shake" : "initial"}
    >
      <div className="flex-grow relative group w-full">
        <input
          ref={textRef}
          type="text"
          placeholder="What's your next move?"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={inputClasses}
          required
        />
        <div className={`absolute inset-0 -z-10 rounded-2xl transition-opacity duration-300 blur-md ${isFocused ? (isDarkMode ? 'opacity-100 bg-rose-500/10' : 'opacity-100 bg-rose-500/20') : 'opacity-0'}`}></div>
      </div>
      <div className="md:w-56 relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500 dark:text-rose-400 pointer-events-none">
          <Calendar size={18} />
        </div>
        <input
          ref={dateRef}
          type="date"
          className={`${inputClasses} pl-12`}
          required
        />
      </div>
      <button
        type="submit"
        className="px-8 py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 active:scale-95 whitespace-nowrap"
      >
        <Plus size={22} className="stroke-[2.5]" />
        <span>Add Task</span>
      </button>
    </motion.form>
  );
};

export default AddToDo;
