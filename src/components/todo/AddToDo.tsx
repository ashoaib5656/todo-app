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

  const inputClasses = `w-full px-4 py-2.5 md:px-4 md:py-3 text-sm md:text-base rounded-xl border outline-none font-medium transition-all duration-300 ${
    isDarkMode
      ? "bg-slate-800/60 border-slate-700/50 text-slate-100 focus:bg-slate-800/80 focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 placeholder:text-slate-500"
      : "bg-white/80 border-slate-200/50 text-slate-900 focus:bg-white focus:border-pink-400 focus:ring-2 focus:ring-pink-500/20 shadow-sm placeholder:text-slate-400"
  }`;

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 relative z-10"
      variants={shakeVariants}
      animate={isInvalid ? "shake" : "initial"}
    >
      <div className="flex flex-col sm:flex-row gap-3">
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
          <div className={`absolute inset-0 -z-10 rounded-2xl transition-opacity duration-300 blur-md ${isFocused ? (isDarkMode ? 'opacity-100 bg-pink-500/10' : 'opacity-100 bg-pink-500/20') : 'opacity-0'}`}></div>
        </div>
        <div className="sm:w-56 relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-500 dark:text-pink-400 pointer-events-none">
            <Calendar size={18} />
          </div>
          <input
            ref={dateRef}
            type="date"
            className={`${inputClasses} !pl-10`}
            required
          />
        </div>
      </div>
      <div className="flex sm:justify-end">
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-2.5 md:py-3 text-sm md:text-base bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-400 hover:to-fuchsia-500 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm shadow-pink-500/20 hover:shadow-pink-500/40 active:scale-95 whitespace-nowrap"
        >
          <Plus size={18} className="stroke-[2.5]" />
          <span>Add Task</span>
        </button>
      </div>
    </motion.form>
  );
};

export default AddToDo;
