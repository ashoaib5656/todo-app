import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export type SortOption = 'date-desc' | 'date-asc' | 'completed';

interface SortDropdownProps {
  isDarkMode: boolean;
  selectedSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const sortOptions: { id: SortOption; label: string }[] = [
  { id: 'date-desc', label: 'Newest First' },
  { id: 'date-asc', label: 'Oldest First' },
  { id: 'completed', label: 'By Status' },
];

const SortDropdown = ({ isDarkMode, selectedSort, onSortChange }: SortDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedLabel = sortOptions.find(opt => opt.id === selectedSort)?.label;

  return (
    <div className="relative w-full sm:w-48 z-40" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between w-full px-4 py-2.5 sm:px-5 sm:py-3 text-sm font-semibold rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md ${
          isDarkMode 
            ? 'bg-slate-800/80 border-slate-700/50 hover:bg-slate-800 text-slate-200 backdrop-blur-md hover:border-pink-500/50' 
            : 'bg-white/90 border-slate-200/50 hover:bg-white text-slate-700 backdrop-blur-md hover:border-pink-400'
        }`}>
        <span>{selectedLabel}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown size={18} className="text-pink-500" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`absolute right-0 w-full mt-3 rounded-2xl shadow-md border overflow-hidden backdrop-blur-xl ${
              isDarkMode 
                ? 'bg-slate-800/95 border-slate-700/50 shadow-md' 
                : 'bg-white/95 border-slate-200/50 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)]'
            }`}>
            <ul className="py-2">
              {sortOptions.map(option => (
                <li key={option.id}>
                  <button
                    onClick={() => {
                      onSortChange(option.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-4 py-2.5 sm:px-5 sm:py-3 text-left text-sm font-medium transition-colors duration-200 ${
                      isDarkMode 
                        ? 'hover:bg-slate-700/50 hover:text-pink-400' 
                        : 'hover:bg-slate-50 hover:text-pink-600'
                    } ${selectedSort === option.id ? (isDarkMode ? 'text-pink-400 bg-pink-500/10' : 'text-pink-600 bg-pink-50') : (isDarkMode ? 'text-slate-300' : 'text-slate-700')}`}>
                    <span>{option.label}</span>
                    {selectedSort === option.id && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <Check size={18} className="text-pink-500 stroke-[3]" />
                      </motion.div>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SortDropdown;
