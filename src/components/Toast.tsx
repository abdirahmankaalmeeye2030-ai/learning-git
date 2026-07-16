import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type ToastKind = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  kind: ToastKind;
  message: string;
  leaving: boolean;
}

interface ToastContextValue {
  showToast: (message: string, kind?: ToastKind) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_LIFETIME_MS = 4200;
const TOAST_EXIT_MS = 350;

const KIND_ICONS: Record<ToastKind, string> = {
  success: '✨',
  error: '🌩️',
  info: '🪘',
};

/**
 * Custom-animated, timed toast notifications in warm obsidian-and-gold tones.
 * Native alert()/confirm() are forbidden across the app — use useToast().
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const showToast = useCallback((message: string, kind: ToastKind = 'info') => {
    const id = nextId.current++;
    setToasts((current) => [...current, { id, kind, message, leaving: false }]);

    window.setTimeout(() => {
      setToasts((current) =>
        current.map((t) => (t.id === id ? { ...t, leaving: true } : t)),
      );
      window.setTimeout(() => {
        setToasts((current) => current.filter((t) => t.id !== id));
      }, TOAST_EXIT_MS);
    }, TOAST_LIFETIME_MS);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast toast--${toast.kind}${toast.leaving ? ' toast--leaving' : ''}`}
          >
            <span className="toast__icon" aria-hidden="true">
              {KIND_ICONS[toast.kind]}
            </span>
            <span className="toast__message">{toast.message}</span>
            <span className="toast__timer" />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside a <ToastProvider>.');
  }
  return context;
}
