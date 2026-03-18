import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  isDarkMode: boolean;
}

const Modal = ({ isOpen, onClose, children, isDarkMode }: ModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`relative w-full max-w-md p-8 rounded-[2rem] border shadow-2xl ${isDarkMode ? "bg-slate-900/90 border-slate-700/50 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl" : "bg-white/95 border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] backdrop-blur-xl"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className={`absolute top-5 right-5 p-2 rounded-full transition-all duration-300 hover:rotate-90 ${isDarkMode ? "text-slate-400 hover:text-white hover:bg-slate-800" : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"}`}
            >
              <X size={22} className="stroke-[2.5]" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
