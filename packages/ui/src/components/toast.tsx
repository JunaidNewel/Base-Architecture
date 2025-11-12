import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useCallback,
  ReactNode,
} from "react";
import {
  X,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
  Loader2,
} from "lucide-react";

type VariantKey = "default" | "success" | "error" | "warning" | "info" | "loading";

export interface ToastItem {
  id: number;
  variant?: VariantKey;
  title?: string;
  description?: string;
  duration?: number | typeof Infinity;
  closable?: boolean;
  progress?: boolean;
  clickable?: boolean;
  onClick?: () => void;
  action?: {
    label: string;
    onClick?: () => void;
  };
}

interface ToastProps {
  toast: ToastItem;
  onRemove: (id: number) => void;
}

interface ToastContainerProps {
  position?: keyof typeof TOAST_POSITIONS;
  toasts: ToastItem[];
  onRemove: (id: number) => void;
}

type AddToastFn = (toastOptions: Partial<ToastItem>) => number;

interface ToastPromiseMessages {
  loading?: string;
  success?: Partial<ToastItem>;
  error?: Partial<ToastItem>;
}

interface ToastApi {
  (message: string | Partial<ToastItem>, options?: Partial<ToastItem>): number;
  success: (message: string | Partial<ToastItem>, options?: Partial<ToastItem>) => number;
  error: (message: string | Partial<ToastItem>, options?: Partial<ToastItem>) => number;
  warning: (message: string | Partial<ToastItem>, options?: Partial<ToastItem>) => number;
  info: (message: string | Partial<ToastItem>, options?: Partial<ToastItem>) => number;
  loading: (message: string | Partial<ToastItem>, options?: Partial<ToastItem>) => number;
  promise: (promise: Promise<any>, messages: ToastPromiseMessages) => Promise<any>;
}

interface ToastContextValue {
  toast: ToastApi;
  addToast: AddToastFn;
  removeToast: (id: number) => void;
  removeAllToasts: () => void;
  updateToast: (id: number, updates: Partial<ToastItem>) => void;
  toasts: ToastItem[];
}

const TOAST_VARIANTS: Record<
  VariantKey,
  {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>> | null;
    className: string;
    iconClassName: string;
  }
> = {
  default: {
    icon: null,
    className: "bg-white border-gray-200 text-gray-900 shadow-lg",
    iconClassName: "text-gray-500",
  },
  success: {
    icon: CheckCircle,
    className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    iconClassName: "text-emerald-500",
  },
  error: {
    icon: AlertCircle,
    className: "bg-red-50 border-red-200 text-red-900",
    iconClassName: "text-red-500",
  },
  warning: {
    icon: AlertTriangle,
    className: "bg-amber-50 border-amber-200 text-amber-900",
    iconClassName: "text-amber-500",
  },
  info: {
    icon: Info,
    className: "bg-blue-50 border-blue-200 text-blue-900",
    iconClassName: "text-blue-500",
  },
  loading: {
    icon: Loader2,
    className: "bg-gray-50 border-gray-200 text-gray-900",
    iconClassName: "text-gray-500 animate-spin",
  },
};

const TOAST_POSITIONS = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
} as const;

const ToastContext = createContext<ToastContextValue | null>(null);

const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const variantKey = (toast.variant || "default") as VariantKey;
  const variant = TOAST_VARIANTS[variantKey] ?? TOAST_VARIANTS.default;
  const Icon = variant.icon;

  useEffect(() => {
    setIsVisible(true);

    if (toast.duration !== Infinity) {
      const timer = window.setTimeout(() => {
        handleRemove();
      }, typeof toast.duration === "number" ? toast.duration : 4000);

      return () => clearTimeout(timer);
    }
  }, [toast.duration]);

  const handleRemove = () => {
    setIsRemoving(true);
    window.setTimeout(() => {
      onRemove(toast.id);
    }, 300);
  };

  const handleAction = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (toast.action?.onClick) {
      toast.action.onClick();
    }
    handleRemove();
  };

  const handleClick = () => {
    if (toast.clickable && toast.onClick) {
      toast.onClick();
      handleRemove();
    }
  };

  return (
    <div
      className={`
        relative flex items-start gap-3 p-4 mb-3 rounded-lg border transition-all duration-300 ease-in-out
        ${variant.className}
        ${isVisible && !isRemoving ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-full scale-95"}
        ${toast.clickable ? "cursor-pointer hover:shadow-md" : ""}
        min-w-[320px] max-w-[500px]
      `}
      onClick={toast.clickable ? handleClick : undefined}
      role="alert"
      aria-live="polite"
    >
      {Icon && (
        <div className={`flex-shrink-0 ${variant.iconClassName}`}>
          <Icon width={20} height={20} />
        </div>
      )}

      <div className="flex-1 min-w-0">
        {toast.title && <div className="font-semibold text-sm mb-1 leading-5">{toast.title}</div>}

        {toast.description && <div className="text-sm opacity-90 leading-5">{toast.description}</div>}

        {toast.action && (
          <button
            onClick={handleAction}
            className={`
              mt-2 px-3 py-1 text-xs font-medium rounded-md transition-colors
              ${toast.variant === "error" ? "bg-red-100 hover:bg-red-200 text-red-700" :
                toast.variant === "success" ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-700" :
                toast.variant === "warning" ? "bg-amber-100 hover:bg-amber-200 text-amber-700" :
                toast.variant === "info" ? "bg-blue-100 hover:bg-blue-200 text-blue-700" :
                "bg-gray-100 hover:bg-gray-200 text-gray-700"}
            `}
          >
            {toast.action.label}
          </button>
        )}
      </div>

      {toast.closable !== false && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleRemove();
          }}
          className="flex-shrink-0 p-1 rounded-md hover:bg-black/5 transition-colors"
          aria-label="Close notification"
        >
          <X size={16} className="opacity-60 hover:opacity-100" />
        </button>
      )}

      {toast.duration !== Infinity && toast.progress !== false && (
        <div className="absolute bottom-0 left-0 h-1 bg-current opacity-20 rounded-b-lg overflow-hidden w-full">
          <div
            className="h-full bg-current opacity-60"
            style={
              {
                ["--duration" as any]: `${typeof toast.duration === "number" ? toast.duration : 4000}ms`,
                animation: `shrink var(--duration) linear forwards`,
              } as React.CSSProperties
            }
          />
        </div>
      )}
    </div>
  );
};

const ToastContainer: React.FC<ToastContainerProps> = ({ position = "top-right", toasts, onRemove }) => {
  return (
    <div
      className={`
        fixed z-50 pointer-events-none
        ${TOAST_POSITIONS[position]}
      `}
    >
      <div className="pointer-events-auto">
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} onRemove={onRemove} />
        ))}
      </div>
    </div>
  );
};

export const ToastProvider: React.FC<{ children: ReactNode; position?: keyof typeof TOAST_POSITIONS; maxToasts?: number; }> = ({
  children,
  position = "top-right",
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback<AddToastFn>((toastOptions) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const toast: ToastItem = {
      id,
      variant: "default",
      duration: 4000,
      closable: true,
      progress: true,
      clickable: false,
      ...toastOptions,
    };

    setToasts((prev) => {
      const newToasts = [toast, ...prev];
      return newToasts.slice(0, maxToasts);
    });

    return id;
  }, [maxToasts]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const removeAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const updateToast = useCallback((id: number, updates: Partial<ToastItem>) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, []);

  const baseToast = useCallback(((message: string | Partial<ToastItem>, options: Partial<ToastItem> = {}) => {
    if (typeof message === "string") {
      return addToast({ description: message, ...options });
    }
    return addToast({ ...message, ...options });
  }) as ToastApi, [addToast]);

  baseToast.success = (message: string | Partial<ToastItem>, options: Partial<ToastItem> = {}) =>
    baseToast(message, { variant: "success", ...options });

  baseToast.error = (message: string | Partial<ToastItem>, options: Partial<ToastItem> = {}) =>
    baseToast(message, { variant: "error", ...options });

  baseToast.warning = (message: string | Partial<ToastItem>, options: Partial<ToastItem> = {}) =>
    baseToast(message, { variant: "warning", ...options });

  baseToast.info = (message: string | Partial<ToastItem>, options: Partial<ToastItem> = {}) =>
    baseToast(message, { variant: "info", ...options });

  baseToast.loading = (message: string | Partial<ToastItem>, options: Partial<ToastItem> = {}) =>
    baseToast(message, { variant: "loading", duration: Infinity, closable: false, ...options });

  baseToast.promise = (promise: Promise<any>, messages: ToastPromiseMessages) => {
    const id = baseToast(messages.loading || "Loading...", { closable: false });
    return promise
      .then((result) => {
        updateToast(id, {
          variant: "success",
          title: messages.success?.title,
          description: messages.success?.description ?? "Success!",
          duration: 4000,
          closable: true,
        });
        return result;
      })
      .catch((error) => {
        updateToast(id, {
          variant: "error",
          title: messages.error?.title,
          description: messages.error?.description ?? "Something went wrong",
          duration: 4000,
          closable: true,
        });
        throw error;
      });
  };

  const value: ToastContextValue = {
    toast: baseToast,
    addToast,
    removeToast,
    removeAllToasts,
    updateToast,
    toasts,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer position={position} toasts={toasts} onRemove={removeToast} />
      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue["toast"] & {
  addToast: AddToastFn;
  removeToast: (id: number) => void;
  removeAllToasts: () => void;
  updateToast: (id: number, updates: Partial<ToastItem>) => void;
  toasts: ToastItem[];
} => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  const { toast, addToast, removeToast, removeAllToasts, updateToast, toasts } = context;
  return Object.assign(toast as ToastApi, { addToast, removeToast, removeAllToasts, updateToast, toasts });
};

const ToastDemo: React.FC = () => {
  const toast = useToast();

  const showToasts = () => {
    toast.success("Profile updated successfully!", {
      title: "Success",
      action: {
        label: "View Profile",
        onClick: () => console.log("View profile clicked"),
      },
    });

    setTimeout(() => {
      toast.error("Failed to save changes", {
        title: "Error",
        description: "Please check your internet connection and try again.",
      });
    }, 1000);

    setTimeout(() => {
      toast.warning("Your session will expire soon", {
        title: "Warning",
        action: {
          label: "Extend",
          onClick: () => console.log("Session extended"),
        },
      });
    }, 2000);

    setTimeout(() => {
      toast.info("New features available!", {
        title: "Info",
        clickable: true,
        onClick: () => console.log("Toast clicked"),
      });
    }, 3000);
  };

  const showPromiseToast = () => {
    const mockApi = new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.5 ? resolve("Data saved") : reject(new Error("Network error"));
      }, 2000);
    });

    toast.promise(mockApi, {
      loading: "Saving data...",
      success: {
        title: "Success!",
        description: "Your data has been saved successfully.",
      },
      error: {
        title: "Error",
        description: "Failed to save data. Please try again.",
      },
    }).catch(() => {});
  };

  return (
    <div className="p-8 space-y-4 bg-gray-50 min-h-screen">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Enhanced Toast UI</h1>

        <div className="space-y-3">
          <button
            onClick={showToasts}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
          >
            Show Multiple Toasts
          </button>

          <button
            onClick={showPromiseToast}
            className="w-full px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-md transition-colors"
          >
            Show Promise Toast
          </button>

          <button
            onClick={() => toast("Simple message")}
            className="w-full px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md transition-colors"
          >
            Simple Toast
          </button>

          <button
            onClick={() => toast.loading("Processing...", { duration: 3000 })}
            className="w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors"
          >
            Loading Toast
          </button>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2">Features:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>✅ Multiple variants (success, error, warning, info, loading)</li>
            <li>✅ Custom actions and click handlers</li>
            <li>✅ Promise-based toasts</li>
            <li>✅ Progress indicators</li>
            <li>✅ Configurable positioning</li>
            <li>✅ Auto-dismiss with custom duration</li>
            <li>✅ Smooth animations</li>
            <li>✅ Accessibility support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider position="top-right" maxToasts={5}>
      <ToastDemo />
    </ToastProvider>
  );
}
