import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AlertContext = createContext(null);

export function useAlerts() {
    const ctx = useContext(AlertContext);
    if (!ctx) throw new Error("useAlerts must be used within AlertProvider");
    return ctx;
}

export function AlertProvider({ children }) {
    const [alerts, setAlerts] = useState([]);

    const addAlert = useCallback(({ type = "info", message, duration = 4000 }) => {
        const id = String(Date.now()) + Math.random().toString(36).slice(2, 9);
        const alert = { id, type, message, duration };
        setAlerts((s) => [alert, ...s]); // newest on top
        return id;
    }, []);

    const removeAlert = useCallback((id) => {
        setAlerts((s) => s.filter((a) => a.id !== id));
    }, []);

    // auto remove by duration
    useEffect(() => {
        const timers = alerts.map((a) => {
            if (!a.duration) return null;
            const t = setTimeout(() => removeAlert(a.id), a.duration);
            return t;
        }).filter(Boolean);

        return () => timers.forEach((t) => clearTimeout(t));
    }, [alerts, removeAlert]);

    return (
        <AlertContext.Provider value={{ addAlert, removeAlert, alerts }}>
            {children}
            <AlertContainer alerts={alerts} removeAlert={removeAlert} />
        </AlertContext.Provider>
    );
}

function AlertContainer({ alerts, removeAlert }) {
    return (
        // container fixed top-right
        <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end gap-3 pointer-events-none">
            <AnimatePresence initial={false}>
                {alerts.map((alert) => (
                    <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="pointer-events-auto"
                    >
                        <AlertCard alert={alert} onClose={() => removeAlert(alert.id)} />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}

function AlertCard({ alert, onClose }) {
    const base = "w-80 max-w-[90vw] rounded-xl shadow-lg p-3 border flex items-start gap-3";
    const types = {
        success: "bg-emerald-50 border-emerald-200",
        error: "bg-red-50 border-red-200",
        warning: "bg-amber-50 border-amber-200",
        info: "bg-sky-50 border-sky-200",
    };

    const icon = {
        success: (
            <svg className="w-5 h-5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414-1.414L7 12.172 4.707 9.879a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l9-9z" clipRule="evenodd" /></svg>
        ),
        error: (
            <svg className="w-5 h-5 text-red-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-4h2v2H9v-2zm0-8h2v6H9V6z" clipRule="evenodd" /></svg>
        ),
        warning: (
            <svg className="w-5 h-5 text-amber-600" viewBox="0 0 20 20" fill="currentColor"><path d="M8.257 3.099c.765-1.36 2.72-1.36 3.485 0l5.516 9.82c.75 1.335-.213 2.981-1.742 2.981H4.483c-1.529 0-2.492-1.646-1.742-2.98l5.516-9.821zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-4a1 1 0 01-1-1V6a1 1 0 112 0v2a1 1 0 01-1 1z" /></svg>
        ),
        info: (
            <svg className="w-5 h-5 text-sky-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zM9 9a1 1 0 102 0v4a1 1 0 11-2 0V9zm1-3a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" /></svg>
        ),
    };

    const typeLabels = {
        success: "Thành công",
        error: "Lỗi",
        warning: "Cảnh báo",
        info: "Thông báo",
    };

    return (
        <div className={`${base} ${types[alert.type] || types.info}`}>
            <div className="flex-shrink-0 mt-0.5">{icon[alert.type]}</div>
            <div className="flex-1 text-sm text-slate-800">
                <div className="font-semibold truncate">
                    {typeLabels[alert.type] || "Thông báo"}
                </div>
                <div className="mt-1 text-xs text-slate-700 break-words">{alert.message}</div>
            </div>
            <div className="ml-3 flex items-start">
                <button
                    onClick={onClose}
                    aria-label="Close alert"
                    className="p-1 rounded hover:bg-black/5"
                >
                    <svg className="w-4 h-4 text-slate-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 011.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </button>
            </div>
        </div>
    );
}

function capitalize(s) {
    if (!s) return "";
    return s.charAt(0).toUpperCase() + s.slice(1);
}