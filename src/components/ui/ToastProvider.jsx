import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import {
  CheckCircle,
  WarningCircle,
  Warning,
  Info,
  X,
} from '@phosphor-icons/react';

const ToastContext = createContext(null);

const VARIANT_STYLES = {
  success: {
    container: 'bg-emerald-50 border-emerald-300 text-emerald-950',
    accent: 'bg-emerald-600',
    iconWrap: 'text-emerald-700',
    text: 'text-emerald-900',
    closeBtn: 'text-emerald-700 hover:text-emerald-950 hover:bg-emerald-100',
    Icon: CheckCircle,
  },
  error: {
    container: 'bg-red-50 border-red-300 text-red-950',
    accent: 'bg-red-600',
    iconWrap: 'text-red-700',
    text: 'text-red-900',
    closeBtn: 'text-red-700 hover:text-red-950 hover:bg-red-100',
    Icon: WarningCircle,
  },
  warning: {
    container: 'bg-amber-50 border-amber-300 text-amber-950',
    accent: 'bg-amber-500',
    iconWrap: 'text-amber-700',
    text: 'text-amber-900',
    closeBtn: 'text-amber-700 hover:text-amber-950 hover:bg-amber-100',
    Icon: Warning,
  },
  info: {
    container: 'bg-sky-50 border-sky-300 text-sky-950',
    accent: 'bg-sky-600',
    iconWrap: 'text-sky-700',
    text: 'text-sky-900',
    closeBtn: 'text-sky-700 hover:text-sky-950 hover:bg-sky-100',
    Icon: Info,
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const dismiss = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    ({ type = 'info', title, message, duration = 4500, action }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const entry = { id, type, title, message, action };

      setToasts((prev) => [...prev.slice(-2), entry]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss],
  );

  const toast = useMemo(
    () => ({
      show,
      dismiss,
      success: (message, opts = {}) => show({ ...opts, type: 'success', message }),
      error: (message, opts = {}) => show({ ...opts, type: 'error', message, duration: opts.duration ?? 6000 }),
      warning: (message, opts = {}) => show({ ...opts, type: 'warning', message, duration: opts.duration ?? 5500 }),
      info: (message, opts = {}) => show({ ...opts, type: 'info', message }),
    }),
    [show, dismiss],
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}

      {/* Top-center viewport */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[150] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-md pointer-events-none"
      >
        {toasts.map((item) => {
          const style = VARIANT_STYLES[item.type] || VARIANT_STYLES.info;
          const IconComponent = style.Icon;
          const role = item.type === 'error' || item.type === 'warning' ? 'alert' : 'status';

          return (
            <div
              key={item.id}
              role={role}
              className={`pointer-events-auto relative overflow-hidden rounded-xl border shadow-md transition-all duration-200 motion-reduce:transition-none ${style.container}`}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${style.accent}`} aria-hidden="true" />
              <div className="flex items-start gap-3 pl-4 pr-3 py-3">
                <IconComponent className={`w-5 h-5 shrink-0 mt-0.5 ${style.iconWrap}`} weight="fill" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  {item.title && (
                    <div className="text-xs font-bold mb-0.5">{item.title}</div>
                  )}
                  <p className={`text-sm font-medium leading-snug break-words ${style.text}`}>{item.message}</p>
                  {item.action && (
                    <button
                      type="button"
                      onClick={() => {
                        item.action.onClick?.();
                        dismiss(item.id);
                      }}
                      className="mt-2 text-xs font-bold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded"
                    >
                      {item.action.label}
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  aria-label="Dismiss notification"
                  className={`p-1 rounded-md shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${style.closeBtn}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
