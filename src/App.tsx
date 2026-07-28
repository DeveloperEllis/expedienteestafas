import React, { useState, useEffect } from 'react';
import { getUpcomingFriday, calculateTimeLeft, formatSpanishDate } from './utils/dateUtils';
import { Share2, Check, Sun, Moon, AlertOctagon, Clock } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [targetDate] = useState<Date>(() => getUpcomingFriday());
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    const updateTimer = () => {
      setTimeLeft(calculateTimeLeft(targetDate));
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formattedDays = String(timeLeft.days).padStart(2, '0');
  const formattedHours = String(timeLeft.hours).padStart(2, '0');
  const formattedMinutes = String(timeLeft.minutes).padStart(2, '0');
  const formattedSeconds = String(timeLeft.seconds).padStart(2, '0');

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode ? 'bg-[#050505] bg-mesh text-neutral-100' : 'bg-neutral-50 text-neutral-900'
      } font-sans flex flex-col justify-between p-4 sm:p-8 md:p-12 selection:bg-rose-600 selection:text-white`}
    >
      {/* Top minimal bar */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
          <span>CONTADOR REGRESIVO</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-200/60 dark:bg-white/5 hover:bg-neutral-300 dark:hover:bg-white/10 text-neutral-800 dark:text-neutral-200 transition-all border border-neutral-300 dark:border-white/10 cursor-pointer"
            title="Copiar enlace"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copiado</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Compartir</span>
              </>
            )}
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1.5 sm:p-2 rounded-lg bg-neutral-200/60 dark:bg-white/5 hover:bg-neutral-300 dark:hover:bg-white/10 text-neutral-800 dark:text-neutral-200 transition-all border border-neutral-300 dark:border-white/10 cursor-pointer"
            title="Cambiar tema"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-700" />}
          </button>
        </div>
      </header>

      {/* Main minimal hero section */}
      <main className="max-w-3xl mx-auto w-full my-auto py-8 sm:py-12 flex flex-col items-center text-center space-y-8 sm:space-y-12">
        {/* Name Title */}
        <div className="space-y-3">
          <span className="font-mono text-rose-500 text-xs font-semibold tracking-[0.3em] uppercase">
            Publicación Programada
          </span>
          <h1 className="serif text-4xl sm:text-6xl md:text-7xl font-light italic leading-tight tracking-tight text-neutral-900 dark:text-white drop-shadow-sm">
            Ludin Imirsis Reinaldo Pelaez
          </h1>
        </div>

        {/* Big Countdown Display */}
        <div className="w-full py-4 sm:py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-2xl mx-auto">
            {/* Days */}
            <div className="timer-box p-4 sm:p-6 rounded-2xl flex flex-col items-center justify-center border-neutral-200 dark:border-white/10 shadow-xl">
              <span className="text-4xl sm:text-6xl md:text-7xl font-extralight font-mono glow-rose text-rose-500 dark:text-white">
                {formattedDays}
              </span>
              <span className="text-[10px] sm:text-xs font-mono opacity-50 mt-2 uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
                Días
              </span>
            </div>

            {/* Hours */}
            <div className="timer-box p-4 sm:p-6 rounded-2xl flex flex-col items-center justify-center border-neutral-200 dark:border-white/10 shadow-xl">
              <span className="text-4xl sm:text-6xl md:text-7xl font-extralight font-mono glow-rose text-rose-500 dark:text-white">
                {formattedHours}
              </span>
              <span className="text-[10px] sm:text-xs font-mono opacity-50 mt-2 uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
                Horas
              </span>
            </div>

            {/* Minutes */}
            <div className="timer-box p-4 sm:p-6 rounded-2xl flex flex-col items-center justify-center border-neutral-200 dark:border-white/10 shadow-xl">
              <span className="text-4xl sm:text-6xl md:text-7xl font-extralight font-mono glow-rose text-rose-500 dark:text-white">
                {formattedMinutes}
              </span>
              <span className="text-[10px] sm:text-xs font-mono opacity-50 mt-2 uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
                Minutos
              </span>
            </div>

            {/* Seconds */}
            <div className="timer-box p-4 sm:p-6 rounded-2xl flex flex-col items-center justify-center border-neutral-200 dark:border-white/10 shadow-xl">
              <span className="text-4xl sm:text-6xl md:text-7xl font-extralight font-mono glow-rose text-rose-500 dark:text-white">
                {formattedSeconds}
              </span>
              <span className="text-[10px] sm:text-xs font-mono opacity-50 mt-2 uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400">
                Segundos
              </span>
            </div>
          </div>
        </div>

        {/* Information Statement */}
        <div className="timer-box p-6 sm:p-8 rounded-2xl border-neutral-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.02] max-w-2xl w-full shadow-2xl backdrop-blur-md">
          <div className="flex items-start gap-4 text-left">
            <AlertOctagon className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
            <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed text-neutral-800 dark:text-zinc-300 font-sans italic">
              “Toda la información recaudada con pruebas será pública cuando este contador finalice.”
            </p>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full max-w-4xl mx-auto flex flex-col items-center space-y-4 pt-6 text-center text-xs font-mono text-neutral-500">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 dark:via-white/10 to-transparent" />
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 opacity-60 text-[11px] tracking-wider uppercase">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-rose-500" />
            Fecha Límite: {formatSpanishDate(targetDate)}
          </span>
        </div>
      </footer>
    </div>
  );
}


