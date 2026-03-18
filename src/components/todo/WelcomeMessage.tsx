import { ClipboardList } from "lucide-react";

interface WelcomeMessageProps {
  isDarkMode: boolean;
}

const WelcomeMessage = ({ isDarkMode }: WelcomeMessageProps) => {
  return (
    <div className={`flex flex-col items-center justify-center p-16 text-center rounded-[2rem] border-2 border-dashed transition-all duration-500 hover:border-solid hover:scale-[1.02] cursor-default ${
      isDarkMode
        ? "border-slate-800/60 bg-gradient-to-br from-slate-900/40 to-slate-800/40 text-slate-400 backdrop-blur-md hover:border-rose-500/30 hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]"
        : "border-slate-300 bg-gradient-to-br from-white/60 to-slate-50/60 text-slate-500 backdrop-blur-md hover:border-rose-300 hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]"
    }`}>
      <div className={`p-5 rounded-2xl mb-6 shadow-xl transition-all duration-500 transform hover:scale-110 hover:rotate-3 ${
        isDarkMode ? "bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 text-rose-400" : "bg-gradient-to-br from-white to-slate-100 border border-slate-200 text-rose-500"
      }`}>
        <ClipboardList size={56} className="drop-shadow-md" />
      </div>
      <h2 className={`text-2xl font-bold mb-3 tracking-tight ${isDarkMode ? "text-slate-200" : "text-slate-800"}`}>
        Your list is empty
      </h2>
      <p className="max-w-[280px] text-base leading-relaxed opacity-80 font-medium">
        Time to focus on what matters. Add your first task above to get started.
      </p>
    </div>
  );
};

export default WelcomeMessage;
